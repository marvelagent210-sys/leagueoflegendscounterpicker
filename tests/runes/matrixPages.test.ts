import { beforeAll, describe, expect, it } from "vitest";
import { createWorld, step } from "../../engine/sim/simulate";
import { matchupSpecs } from "../../items/equip";
import { estimateSide } from "../../items/estimate";
import { equipBuild, equipOptions, loadItemCatalog } from "../../pipeline/itemData";
import type { ItemCatalog } from "../../pipeline/items/records";
import { archetypeFor, candidatesFor, searchMatchup, searchSide, names } from "../../pipeline/items/search";
import { loadFighter } from "../../pipeline/kitData";
import { ADAPTIVE_UNSUPPORTED_ITEMS } from "../../pipeline/runes/itemEligibility";
import { type MatrixPages, type MatrixSide, STERAKS, excludedFor, loadMatrixPages, pagedPairing } from "../../pipeline/runes/matrixPages";
import { pageNeedsReview } from "../../pipeline/runes/storedPages";
import { findChampion, loadSimData } from "../../pipeline/simData";
import { assertRunePage } from "../../runes/pages";
import { idle } from "../sim/helpers";

let catalog: ItemCatalog;
let pages: MatrixPages;
let data: Awaited<ReturnType<typeof loadSimData>>;
beforeAll(async () => {
  data = await loadSimData("16.23");
  catalog = await loadItemCatalog("16.23");
  pages = (await loadMatrixPages("16.23", catalog))!;
});

const side = async (name: string): Promise<MatrixSide> => {
  const champion = findChampion(data.champions, name);
  return { id: champion.id, spec: (await loadFighter("16.23", champion)).spec, adaptiveType: champion.adaptiveType };
};

describe("the stored rune pages in the build matrices", () => {
  it("leave the adaptive review's unsupported items (none now but Sterak's Gage on forms with different base AD) out of a side whose page compares purchased AD with AP", async () => {
    const reviewed = Object.keys(pages.pages).find((id) => pageNeedsReview(pages.pages[id]!))!;
    const plain = Object.keys(pages.pages).find((id) => !pageNeedsReview(pages.pages[id]!))!;
    const a = await side(reviewed), b = await side(plain);
    expect(excludedFor(a.spec, pages.pages[a.id])).toEqual(expect.arrayContaining([...ADAPTIVE_UNSUPPORTED_ITEMS]));
    expect(excludedFor(b.spec, pages.pages[b.id])).toEqual([]);
    expect(excludedFor(a.spec, undefined)).toEqual([]);
    // Forms that differ in base AD can't take the adaptive shard with Sterak's Gage.
    const forms = { ...a.spec, forms: { one: { ...a.spec, base: { ...a.spec.base, ad: 50 } }, two: { ...a.spec, base: { ...a.spec.base, ad: 80 } } } };
    expect(excludedFor(forms as typeof a.spec, pages.pages[a.id])).toContain(STERAKS);
    expect(excludedFor(a.spec, pages.pages[a.id])).not.toContain(STERAKS);
  });

  it("equip a page holding Jack of All Trades and Magical Footwear, which take the champion's adaptive type and read the build when the fight starts", async () => {
    // Such a page threw before (Jack's adaptive force had no adaptive type), so the page search could never take one.
    const darius = await side("Darius"), ahri = await side("Ahri");
    const page = assertRunePage(pages.runes, { primaryPathId: 8000, secondaryPathId: 8300, primary: [8010, 9111, 9104, 8299], secondary: [8304, 8316], shards: pages.pages[darius.id]!.shards });
    const pairing = pagedPairing(darius, ahri, { ...pages, pages: { ...pages.pages, [darius.id]: page } });
    const [you, enemy] = matchupSpecs(equipBuild(pairing.specs[0], ["Infinity Edge", "Thornmail", "Plated Steelcaps"], catalog), equipBuild(pairing.specs[1], [], catalog));
    const w = createWorld({ fighters: [you, enemy], distance: 1000, modes: ["idle", "idle"] });
    step(w, [idle, idle]);
    const value = (memo: string) => w.units[0]!.statuses.filter((s) => s.kind === "stat" && s.memoKey === memo).reduce((sum, s) => sum + s.value, 0);
    // Infinity Edge, Thornmail and the boots: five stat types or more, so haste and the first adaptive force.
    expect(value("rune:jack:haste")).toBeGreaterThanOrEqual(5);
    expect(w.units[0]!.statuses.find((s) => s.memoKey === "rune:jack:adaptive")?.key).toBe("AD");
    expect(value("rune:magical-footwear")).toBe(10);
  });

  it("equip both sides' pages, each holding the other's effects, and the search keeps to the allowed items", async () => {
    const darius = await side("Darius"), ahri = await side("Ahri");
    const pairing = pagedPairing(darius, ahri, pages);
    expect(pairing.specs[0]).not.toBe(darius.spec);
    expect(pairing.specs[1]).not.toBe(ahri.spec);
    const found = searchMatchup(...pairing.specs, catalog, equipOptions(catalog), data.prices, { format: "fiveItemsWithBoots", excluded: pairing.excluded, calibrate: false, rounds: 1, routes: 1 });
    for (const s of [0, 1] as const) for (const item of names(found.builds[s])) expect(pairing.excluded[s]).not.toContain(item);
    expect(Number.isFinite(found.score)).toBe(true);
    // Each side's archetype route, crit for Darius and ability power for Ahri, is among its routes.
    // A side that took it was answered: the other side's best answer to it by the estimate is
    // among the other's routes, so neither side ends on an archetype route left unanswered.
    const key = (items: string[]) => [...items].sort().join("|");
    for (const s of [0, 1] as const) {
      const archetype = archetypeFor(pairing.specs[s])!;
      const route = found.routes[s][found.archetypes[s]]!;
      expect(route.items.filter(archetype.counts).length).toBeGreaterThanOrEqual(3);
      for (const item of names(route)) expect(pairing.excluded[s]).not.toContain(item);
      const o = (1 - s) as 0 | 1;
      if (found.archetypes[s] > 0 && key(names(found.builds[s])) === key(names(route))) expect(found.answers[o]).toBeGreaterThanOrEqual(0);
      if (found.answers[o] < 0) continue;
      const candidates = candidatesFor(pairing.specs[o], catalog, equipOptions(catalog), data.prices, "fiveItemsWithBoots").filter((item) => !pairing.excluded[o].includes(item.record.name));
      const answer = searchSide(pairing.specs[o], candidates, estimateSide(pairing.specs[s], route.items.map((item) => item.parts), 1), { format: "fiveItemsWithBoots" })[0]!;
      expect(key(names(found.routes[o][found.answers[o]]!))).toBe(key(names(answer)));
    }
  }, 300_000);
});

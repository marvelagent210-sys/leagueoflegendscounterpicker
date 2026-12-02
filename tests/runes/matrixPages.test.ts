import { beforeAll, describe, expect, it } from "vitest";
import { equipOptions, loadItemCatalog } from "../../pipeline/itemData";
import type { ItemCatalog } from "../../pipeline/items/records";
import { searchMatchup, names } from "../../pipeline/items/search";
import { loadFighter } from "../../pipeline/kitData";
import { ADAPTIVE_UNSUPPORTED_ITEMS } from "../../pipeline/runes/itemEligibility";
import { type MatrixPages, type MatrixSide, STERAKS, excludedFor, loadMatrixPages, pagedPairing } from "../../pipeline/runes/matrixPages";
import { pageNeedsReview } from "../../pipeline/runes/storedPages";
import { findChampion, loadSimData } from "../../pipeline/simData";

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

  it("equip both sides' pages, each holding the other's effects, and the search keeps to the allowed items", async () => {
    const darius = await side("Darius"), ahri = await side("Ahri");
    const pairing = pagedPairing(darius, ahri, pages);
    expect(pairing.specs[0]).not.toBe(darius.spec);
    expect(pairing.specs[1]).not.toBe(ahri.spec);
    const found = searchMatchup(...pairing.specs, catalog, equipOptions(catalog), data.prices, { format: "fiveItemsWithBoots", excluded: pairing.excluded, calibrate: false, rounds: 1, routes: 1 });
    for (const s of [0, 1] as const) for (const item of names(found.builds[s])) expect(pairing.excluded[s]).not.toContain(item);
    expect(Number.isFinite(found.score)).toBe(true);
  }, 300_000);
});

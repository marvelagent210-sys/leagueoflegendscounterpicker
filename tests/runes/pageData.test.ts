import { beforeAll, describe, expect, it } from "vitest";
import { loadFighter } from "../../pipeline/kitData";
import { type PlainPages, loadPlainPages } from "../../pipeline/runes/pageBundle";
import { findChampion, loadSimData } from "../../pipeline/simData";
import { equipPlainPage, pageRuneIds, pagedVariants, validateRunePageData } from "../../runes/pageData";
import { DEFAULT_APP_SETTINGS, fightKey, sanitize } from "../../web/src/settings";

let pages: PlainPages;
let data: Awaited<ReturnType<typeof loadSimData>>;
beforeAll(async () => {
  data = await loadSimData("16.21");
  pages = (await loadPlainPages("16.21"))!;
});
const fighter = async (name: string) => {
  const champion = findChampion(data.champions, name);
  return { champion: { id: champion.id, adaptiveType: champion.adaptiveType }, spec: (await loadFighter("16.21", champion)).spec };
};

describe("the stored rune pages in plain-stat duels", () => {
  it("publish a checked bundle: every page legal, for its dataset", () => {
    expect(validateRunePageData(pages.data, "16.21", pages.data.patch)).toBe(pages.data);
    expect(() => validateRunePageData({ ...pages.data, dataset: "16.20" }, "16.21")).toThrow(/dataset/);
    const darius = pages.data.pages.Darius!;
    expect(() => validateRunePageData({ ...pages.data, pages: { Darius: { ...darius, primary: [8010, 8010, 8010, 8010] } } }, "16.21")).toThrow(/Darius's page is not legal/);
    expect(() => validateRunePageData({ ...pages.data, simulationFingerprint: "a" }, "16.21", undefined, "b")).toThrow(/revision/);
  });

  it("equip a champion's runes with its page's shards, or a selection in their place", async () => {
    const { champion, spec } = await fighter("Darius");
    const page = pages.data.pages.Darius!;
    const equipped = equipPlainPage(spec, champion, pages.data, pages.shards);
    expect(equipped.selection).toEqual([...pageRuneIds(page)].sort((a, b) => a - b));
    expect(equipped.spec).not.toBe(spec);
    // Another selection of shards gives another fighter, with the same runes.
    const other = equipPlainPage(spec, champion, pages.data, pages.shards, [5005, 5010, 5013]);
    expect(other.selection).toEqual(equipped.selection);
    // A champion without a page takes only the selected shards.
    const none = equipPlainPage(spec, champion, { ...pages.data, pages: {} }, pages.shards);
    expect(none.spec).toBe(spec);
    expect(equipPlainPage(spec, champion, { ...pages.data, pages: {} }, pages.shards, [5005, 5010, 5013]).spec).not.toBe(spec);
  });

  it("pair both sides' kit variants, each holding the other side's effects", async () => {
    const a = await fighter("Udyr"), b = await fighter("Garen");
    const variants: Array<{ spec: typeof a.spec; options?: Record<string, number> }> = [{ spec: a.spec, options: { x: 1 } }, { spec: a.spec, options: { x: 2 } }];
    const calls: number[] = [];
    const [mine, theirs] = pagedVariants(variants, [{ spec: b.spec }], (spec, side) => {
      calls.push(side);
      return equipPlainPage(spec, side === 0 ? a.champion : b.champion, pages.data, pages.shards);
    });
    expect(mine.map((v) => v.options)).toEqual([{ x: 1 }, { x: 2 }]);
    expect(theirs).toHaveLength(1);
    expect(calls).toEqual([0, 0, 1]);
  });

  it("are played by default in the browser, and turning them off is another fight", () => {
    expect(DEFAULT_APP_SETTINGS.runePages).toBe(true);
    expect(sanitize({}).runePages).toBe(true);
    expect(sanitize({ runePages: false }).runePages).toBe(false);
    expect(fightKey(sanitize({}))).toBe(fightKey(DEFAULT_APP_SETTINGS));
    expect(fightKey({ ...DEFAULT_APP_SETTINGS, runePages: false })).not.toBe(fightKey(DEFAULT_APP_SETTINGS));
  });
});

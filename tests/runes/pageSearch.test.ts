import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { KITS } from "../../kits/champions/index";
import { datasetDir } from "../../pipeline/config";
import { loadItemCatalog, loadSpellCatalog } from "../../pipeline/itemData";
import { loadFighter } from "../../pipeline/kitData";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { reviewAdaptiveItemBuild } from "../../pipeline/runes/itemEligibility";
import {
  loadStoredPages, type PageCatalogs, type PageFighter, SAMPLE_SIZE, equipPage, hasDuelEffect, pageCandidate, pageNeedsReview, pageRunes, pageSample, pagedFighters, searchPage,
  startingPair, startingRunes,
} from "../../pipeline/runes/pageSearch";
import { loadShardRules } from "../../pipeline/runes/shardRules";
import { findChampion, loadSimData } from "../../pipeline/simData";
import { validateRunePage, type RunePage } from "../../runes/pages";
import { STORED_MATCH_SECONDS, storedRuneState } from "../../runes/pageState";

let catalogs: PageCatalogs;
let data: Awaited<ReturnType<typeof loadSimData>>;
beforeAll(async () => {
  data = await loadSimData("16.23");
  const runes = await loadRuneCatalog(path.join(datasetDir("16.23"), "rune-sources"));
  catalogs = {
    runes, combat: await loadCombatRuneRules("16.23", runes), shards: await loadShardRules("16.23", runes),
    items: await loadItemCatalog("16.23"), spells: await loadSpellCatalog("16.23"),
  };
});

const fighterFor = async (name: string, build: string[], spells = ["Flash", "Ignite"]): Promise<PageFighter> => {
  const champion = findChampion(data.champions, name);
  return {
    spec: (await loadFighter("16.23", champion)).spec, adaptiveType: champion.adaptiveType, build, spells,
    eligibility: await reviewAdaptiveItemBuild(catalogs.items, build).catch(() => undefined),
  };
};

// Hail of Blades; Taste of Blood, Sixth Sense, Treasure Hunter; Legend: Bloodline, Cut Down; adaptive, adaptive, health.
const DOMINATION: RunePage = { primaryPathId: 8100, secondaryPathId: 8000, primary: [9923, 8139, 8137, 8135], secondary: [9103, 8017], shards: [5008, 5008, 5011] };
// Conqueror's page, which compares purchased AD with AP.
const CONQUEROR: RunePage = { primaryPathId: 8000, secondaryPathId: 8400, primary: [8010, 9111, 9104, 8299], secondary: [8444, 8451], shards: [5005, 5010, 5011] };

describe("the stored game state for runes with history", () => {
  it("gives each rune only its own mid-to-late values", () => {
    const rules = catalogs.combat;
    expect(storedRuneState(rules, [9103], "Mana")).toEqual({ legendPoints: 1500 });
    expect(storedRuneState(rules, [9104], "Mana")).toEqual({ legendPoints: 1000 });
    expect(storedRuneState(rules, [8021], "Mana")).toEqual({ energizedCharges: 100 });
    expect(storedRuneState(rules, [8451], "Mana")).toEqual({ overgrowthDeaths: 120 });
    expect(storedRuneState(rules, [8236], "Mana")).toEqual({ matchSeconds: STORED_MATCH_SECONDS });
    expect(storedRuneState(rules, [8226], "Mana")).toEqual({ manaflowHistory: { stacks: 10, timerSeconds: 0 } });
    // Axiom Arcanist replaces Manaflow Band without mana, and takes no history.
    expect(storedRuneState(rules, [8226], "Energy")).toEqual({});
    expect(storedRuneState(rules, [8128], "Mana")).toEqual({ darkHarvestSouls: 10 });
    expect(storedRuneState(rules, [8106], "Mana")).toEqual({ ultimateHunter: { bounties: 5, opponentClaimed: true } });
    expect(storedRuneState(rules, [8345], "Mana")).toEqual({ matchSeconds: STORED_MATCH_SECONDS, biscuits: { used: 3, consumeAt: [] } });
    expect(storedRuneState(rules, [8105], "Mana")).toEqual({ bountyHunterStacks: 5 });
    expect(storedRuneState(rules, [8014, 8017], "Mana")).toEqual({});
  });
});

describe("the per-champion page search", () => {
  it("screens every champion against the same spread of opponents, never itself", () => {
    const ids = Object.keys(KITS);
    for (const id of ["Aatrox", "Darius", "Zyra"]) {
      const sample = pageSample(ids, id);
      expect(sample).toHaveLength(SAMPLE_SIZE);
      expect(new Set(sample).size).toBe(SAMPLE_SIZE);
      expect(sample).not.toContain(id);
    }
    expect(pageSample(ids, "Aatrox")).toEqual(pageSample(ids, "Darius").map((id, i) => (id === "Aatrox" ? pageSample(ids, "Aatrox")[i]! : id)));
  });

  it("chooses among implemented and no-effect runes: Guardian, which needs allies, and the build-reading runes, which read the build equipped after the page", () => {
    expect(pageCandidate(8010)).toBe(true);
    expect(pageCandidate(8137)).toBe(true);
    expect(pageCandidate(8465)).toBe(true);
    expect(pageCandidate(8313)).toBe(false);
    expect(pageCandidate(8304)).toBe(true);
    expect(pageCandidate(8316)).toBe(true);
  });

  it("starts every path with runes that work in a duel, so that the first screen ranks the keystones on even terms", () => {
    const rows = (pathId: number) => catalogs.runes.paths.find((path) => path.id === pathId)!.slots.map((row) => row.filter(pageCandidate));
    // Domination: Cheap Shot and Relentless Hunter, not Treasure Hunter; its second row has nothing
    // that works in a duel, so Sixth Sense stays.
    expect(startingRunes(rows(8100))).toEqual([8112, 8126, 8137, 8105]);
    expect([8137, 8140, 8141, 8135].some(hasDuelEffect)).toBe(false);
    // Precision's first runes all work: Absorb Life, Legend: Alacrity, Coup de Grace.
    expect(startingRunes(rows(8000))).toEqual([8005, 9101, 9104, 8014]);
    // Inspiration as a secondary: Magical Footwear and Biscuit Delivery, not Hextech Flashtraption and Time Warp Tonic.
    expect(startingPair(rows(8300))).toEqual([8304, 8345]);
    expect(startingPair(rows(8200))).toEqual([8224, 8210]);
    for (const path of catalogs.runes.paths) {
      const runes = startingRunes(rows(path.id))!;
      runes.forEach((id, row) => expect(hasDuelEffect(id) || !rows(path.id)[row]!.some(hasDuelEffect)).toBe(true));
    }
  });

  it("equips a whole page on both sides with items and spells", async () => {
    expect(validateRunePage(catalogs.runes, DOMINATION).valid).toBe(true);
    const darius = await fighterFor("Darius", ["Black Cleaver", "Sterak's Gage", "Plated Steelcaps"]);
    const equipped = equipPage(darius, DOMINATION, catalogs);
    expect(equipped.selection).toEqual([...pageRunes(DOMINATION)].sort((a, b) => a - b));
    const garen = await fighterFor("Garen", ["Trinity Force", "Plated Steelcaps"], ["Flash", "Ghost"]);
    const [a, b] = pagedFighters(darius, DOMINATION, garen, undefined, catalogs);
    expect(a.items.map((item) => item.name)).toEqual(["Black Cleaver", "Sterak's Gage", "Plated Steelcaps"]);
    expect(b.spells?.spells.map((spell) => spell.name)).toEqual(["Flash", "Ghost"]);
  });

  it("refuses a purchased-stat page on a build without the adaptive review, and reviews Rabadon's Deathcap", async () => {
    expect(pageNeedsReview(CONQUEROR)).toBe(true);
    expect(pageNeedsReview(DOMINATION)).toBe(true);
    expect(pageNeedsReview({ ...DOMINATION, shards: [5005, 5010, 5011] })).toBe(false);
    const ahri = await fighterFor("Ahri", ["Rabadon's Deathcap"]);
    expect(ahri.eligibility?.items).toEqual(["Rabadon's Deathcap"]);
    expect(() => equipPage(ahri, CONQUEROR, catalogs)).not.toThrow();
    expect(() => equipPage({ ...ahri, eligibility: undefined }, CONQUEROR, catalogs)).toThrow(/adaptive review/);
  });

  it("returns a legal page and the screens behind it", async () => {
    const darius = await fighterFor("Darius", ["Black Cleaver", "Sterak's Gage", "Plated Steelcaps"]);
    const garen = await fighterFor("Garen", ["Trinity Force", "Plated Steelcaps"], ["Flash", "Ghost"]);
    const found = searchPage([[darius, garen]], catalogs, { keepKeystones: 1 });
    expect(validateRunePage(catalogs.runes, found.page).valid).toBe(true);
    expect(pageRunes(found.page).every(pageCandidate)).toBe(true);
    expect(found.screens.some((screen) => screen.score === found.score)).toBe(true);
    expect(Math.max(...found.screens.map((screen) => screen.score))).toBeGreaterThanOrEqual(found.score);
    expect(found.fights).toBe(found.screens.length);
    // The first screens: each path's first keystone with every allowed secondary path, then every
    // keystone with its path's starting runes and the secondary that did best with the first.
    const rows = (pathId: number) => catalogs.runes.paths.find((path) => path.id === pathId)!.slots.map((row) => row.filter(pageCandidate));
    for (const path of catalogs.runes.paths) {
      const [first, ...others] = rows(path.id)[0]!;
      const probes = found.screens.filter((screen) => screen.page.primary[0] === first && path.allowedSecondaryPathIds.includes(screen.page.secondaryPathId)
        && JSON.stringify(screen.page.secondary) === JSON.stringify(startingPair(rows(screen.page.secondaryPathId))) && JSON.stringify(screen.page.primary) === JSON.stringify([first, ...startingRunes(rows(path.id))!.slice(1)]));
      expect(probes.length).toBe(path.allowedSecondaryPathIds.length);
      const best = probes.reduce((a, b) => (b.score > a.score ? b : a));
      for (const keystone of others) {
        const start = found.screens.find((screen) => screen.page.primary[0] === keystone)!.page;
        expect(start.primary).toEqual([keystone, ...startingRunes(rows(path.id))!.slice(1)]);
        expect([start.secondaryPathId, start.secondary]).toEqual([best.page.secondaryPathId, best.page.secondary]);
      }
    }
  }, 300_000);

  it("keeps the previous page unless another beats it by more than the margin", async () => {
    const darius = await fighterFor("Darius", ["Black Cleaver", "Sterak's Gage", "Plated Steelcaps"]);
    const garen = await fighterFor("Garen", ["Trinity Force", "Plated Steelcaps"], ["Flash", "Ghost"]);
    // Within any margin: the previous page stays, screened at its own score.
    const kept = searchPage([[darius, garen]], catalogs, { keepKeystones: 1, previous: CONQUEROR, margin: 2 });
    expect(kept.kept).toBe(true);
    expect(kept.page).toEqual(CONQUEROR);
    expect(kept.screens.find((screen) => JSON.stringify(screen.page) === JSON.stringify(CONQUEROR))!.score).toBe(kept.score);
    // A page clearly better takes its place: here every margin is cleared.
    const replaced = searchPage([[darius, garen]], catalogs, { keepKeystones: 1, previous: CONQUEROR, margin: -2 });
    expect(replaced.kept).toBe(false);
    expect(replaced.score).toBe(Math.max(...replaced.screens.map((screen) => screen.score)));
    // Without one, nothing is said about keeping.
    expect("kept" in searchPage([[darius, garen]], catalogs, { keepKeystones: 1 })).toBe(false);
  }, 600_000);
});

describe("the stored pages", () => {
  it("hold one legal page per champion, of implemented or no-effect runes", async () => {
    const file = await loadStoredPages("16.23", catalogs.runes);
    expect(Object.keys(file.pages).sort()).toEqual(Object.keys(KITS).sort());
    expect(file.method.sampleSize).toBe(SAMPLE_SIZE);
    for (const entry of Object.values(file.pages)) expect(pageRunes(entry.page).every(pageCandidate)).toBe(true);
  });
});

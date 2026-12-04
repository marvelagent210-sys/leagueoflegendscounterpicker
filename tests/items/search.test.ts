/** The build search (PLAN.md §13, M8): its quick estimate, its rules and how it picks between routes. */
import { describe, expect, it } from "vitest";
import { createWorld } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { itemParts } from "../../items/equip";
import { estimate, estimateSide, estimateSpec, estimateUnit } from "../../items/estimate";
import { DATA_DIR } from "../../pipeline/config";
import { latestDataset } from "../../pipeline/datasets";
import { equipBuild, equipOptions, findItem, loadItemCatalog } from "../../pipeline/itemData";
import { REVIEWED_GROUPS, buildProblems } from "../../pipeline/items/rules";
import {
  ARCHETYPES, type Build, type Candidate, FIGHT_CHECKED, archetypeFor, candidatesFor, chooseRoutes, fightCheckedSwap, settleRoutes, fits, names, profileOf, screenScore, searchArchetype, searchSide, withCycle,
} from "../../pipeline/items/search";
import { loadSimData } from "../../pipeline/simData";
import { kit } from "../kits/helpers";

const dataset = await latestDataset(DATA_DIR, "items.json");
const catalog = await loadItemCatalog(dataset);
const equip = equipOptions(catalog);
const { prices } = await loadSimData(dataset);
const darius = kit("Darius").spec;
const garen = kit("Garen").spec;
const ahri = kit("Ahri").spec;
const vayne = kit("Vayne").spec;
const parts = (spec: FighterSpec, items: string[]) => items.map((name) => itemParts(spec, findItem(catalog, name), equip));
/**
 * The item stat statuses a fighter starts a fight with, but those that items' hooks set
 * (Rabadon's Deathcap's AP, Dead Man's Plate's speed): the estimate leaves those to hints.
 */
const itemStats = (statuses: Array<{ kind: string; memoKey?: string; key: string; value: number }>) =>
  statuses.filter((s) => s.kind === "stat" && s.memoKey?.startsWith("item:")).map((s) => `${s.memoKey}=${s.value}`).filter((s) => !/:(speed|AP)=/.test(s)).sort();

describe("the quick estimate", () => {
  const builds: Array<[FighterSpec, string[]]> = [
    [darius, ["Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Lord Dominik's Regards", "Infinity Edge", "Mercury's Treads"]],
    [ahri, ["Luden's Echo", "Rabadon's Deathcap", "Void Staff", "Zhonya's Hourglass", "Shadowflame", "Sorcerer's Shoes"]],
    [vayne, ["Nashor's Tooth", "Blade of the Ruined King", "Kraken Slayer", "Infinity Edge", "Phantom Dancer", "Berserker's Greaves"]],
  ];

  it.each(builds)("sees a build's stats, critical strike damage and on-hit effects as equipItems puts them on the champion: %#", (spec, items) => {
    const equipped = equipBuild(spec, items, catalog).spec;
    const seen = estimateSpec(spec, parts(spec, items));
    expect(seen.bonus).toEqual(equipped.bonus);
    expect(seen.base.critDamageModifier).toBeCloseTo(equipped.base.critDamageModifier, 12);
    expect(seen.attack.onHit?.length ?? 0).toBe(equipped.attack.onHit?.length ?? 0);
  });

  it.each(builds)("and the stats items keep as statuses, percentage penetration among them: %#", (spec, items) => {
    const equipped = equipBuild(spec, items, catalog).spec;
    const fought = createWorld({ fighters: [equipped, garen], distance: 500, modes: ["idle", "idle"] }).units[0];
    expect(itemStats(estimateUnit(spec, parts(spec, items), 0).statuses)).toEqual(itemStats(fought.statuses));
  });

  it("values items: a full build beats none, and Lord Dominik's Regards counts against an armored enemy", () => {
    const tank = parts(garen, ["Randuin's Omen", "Thornmail", "Frozen Heart"]);
    const bare = estimate(darius, [], garen, tank);
    expect(estimate(darius, parts(darius, ["Infinity Edge"]), garen, tank)).toBeGreaterThan(bare);
    const withPen = estimate(darius, parts(darius, ["Infinity Edge", "Lord Dominik's Regards"]), garen, tank);
    // The same shop stats but its armor penetration: Lord Dominik's Regards against Bloodthirster's AD and crit, roughly.
    expect(withPen).toBeGreaterThan(estimate(darius, parts(darius, ["Infinity Edge"]), garen, tank));
  });
});

describe("the build rules the search keeps", () => {
  const six = candidatesFor(darius, catalog, equip, prices, "sixItems");
  const five = candidatesFor(darius, catalog, equip, prices, "fiveItemsWithBoots");
  const item = (list: Candidate[], name: string) => list.find((c) => c.record.name === name)!;

  it("six items have no boots; five items and boots add the seven tier-2 boots", () => {
    expect(six.some((c) => c.boots)).toBe(false);
    expect(five.filter((c) => c.boots)).toHaveLength(7);
  });

  it("an item only ranged champions can buy is left out for melee champions", () => {
    expect(six.some((c) => c.record.name === "Runaan's Hurricane")).toBe(false);
    expect(candidatesFor(vayne, catalog, equip, prices, "sixItems").some((c) => c.record.name === "Runaan's Hurricane")).toBe(true);
  });

  it("no item twice, one item per group, one pair of boots, and five finished items beside it", () => {
    const ldr = item(six, "Lord Dominik's Regards");
    expect(fits([ldr], ldr, "sixItems")).toBe(false);
    expect(fits([ldr], item(six, "Serylda's Grudge"), "sixItems")).toBe(false);
    expect(fits([ldr], item(six, "Infinity Edge"), "sixItems")).toBe(true);
    const treads = item(five, "Plated Steelcaps");
    expect(fits([item(five, "Mercury's Treads")], treads, "fiveItemsWithBoots")).toBe(false);
    const finished = ["Infinity Edge", "Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Death's Dance"].map((name) => item(five, name));
    expect(fits(finished, item(five, "Thornmail"), "fiveItemsWithBoots")).toBe(false);
    expect(fits(finished, treads, "fiveItemsWithBoots")).toBe(true);
  });

  it("a Tear item is held stacked: Manamune is Muramana", () => {
    expect(item(six, "Manamune").held.name).toBe("Muramana");
    expect(candidatesFor(darius, catalog, equip, prices, "sixItems", false).find((c) => c.record.name === "Manamune")!.held.name).toBe("Manamune");
  });
});

describe("a side's search", () => {
  const routes = searchSide(darius, candidatesFor(darius, catalog, equip, prices, "fiveItemsWithBoots"), estimateSide(garen, [], 1), { format: "fiveItemsWithBoots", width: 6, perProfile: 2 });

  it("finds full builds within the rules, one route per profile, best first", () => {
    expect(routes.length).toBeGreaterThan(1);
    for (const route of routes) {
      expect(route.items).toHaveLength(6);
      expect(buildProblems(route.items.map((c) => c.record), REVIEWED_GROUPS, "fiveItemsWithBoots")).toEqual([]);
    }
    expect(new Set(routes.map((route) => profileOf(route.items))).size).toBe(routes.length);
    for (let i = 1; i < routes.length; i++) expect(routes[i]!.value).toBeLessThanOrEqual(routes[i - 1]!.value);
    expect(routes[0]!.value).toBeGreaterThan(estimate(darius, [], garen, []));
  });

  it("no single swap that keeps its profile improves a route", () => {
    const best = routes[0]!;
    const useful = candidatesFor(darius, catalog, equip, prices, "fiveItemsWithBoots");
    const enemy = estimateSide(garen, [], 1);
    for (let i = 0; i < best.items.length; i++) {
      const rest = best.items.filter((_, j) => j !== i);
      for (const candidate of useful) {
        if (!fits(rest, candidate, "fiveItemsWithBoots")) continue;
        const swapped = [...rest, candidate];
        if (profileOf(swapped) !== profileOf(best.items)) continue;
        expect(estimate(darius, swapped.map((c) => c.parts), garen, []), names({ items: swapped, value: 0 }).join(", ")).toBeLessThanOrEqual(best.value + 1e-9);
      }
    }
    expect(enemy.unit.spec.id).toBe(garen.id);
  });
});

describe("the archetype routes", () => {
  const holding = (build: Build, counts: (item: Candidate) => boolean) => build.items.filter(counts).length;

  it("crit for a physical champion, ability power for a magic one (the champion record's adaptive type)", () => {
    expect(archetypeFor(darius)).toBe(ARCHETYPES.crit);
    expect(archetypeFor(ahri)).toBe(ARCHETYPES.ap);
    expect(archetypeFor({ ...darius, adaptiveType: undefined })).toBeUndefined();
  });

  it("count the items whose shop stats or passives give the stat, never boots", () => {
    const five = candidatesFor(vayne, catalog, equip, prices, "fiveItemsWithBoots");
    const counted = (archetype: typeof ARCHETYPES.crit) => five.filter(archetype.counts).map((item) => item.record.name);
    // Yun Tal Wildarrows' critical strike chance comes from its passive.
    expect(counted(ARCHETYPES.crit)).toEqual(expect.arrayContaining(["Infinity Edge", "Lord Dominik's Regards", "Yun Tal Wildarrows"]));
    expect(counted(ARCHETYPES.crit)).not.toContain("Terminus");
    expect(counted(ARCHETYPES.ap)).toEqual(expect.arrayContaining(["Rabadon's Deathcap", "Luden's Echo", "Nashor's Tooth"]));
    // Ability power without attack speed: Nashor's Tooth, Guinsoo's Rageblade and Berserker's Greaves are left out.
    const left = five.filter(ARCHETYPES.ap.excludes!).map((item) => item.record.name);
    expect(left).toEqual(expect.arrayContaining(["Nashor's Tooth", "Guinsoo's Rageblade", "Terminus", "Berserker's Greaves"]));
    expect(left).not.toContain("Rabadon's Deathcap");
    expect(five.filter((item) => item.boots).some((item) => ARCHETYPES.crit.counts(item) || ARCHETYPES.ap.counts(item))).toBe(false);
  });

  it("is a legal full build of three of the archetype's items or more, which no swap that keeps it one improves by the estimate", () => {
    for (const format of ["fiveItemsWithBoots", "sixItems"] as const) {
      for (const [spec, enemy] of [[darius, garen], [ahri, garen]] as const) {
        const archetype = archetypeFor(spec)!;
        const candidates = candidatesFor(spec, catalog, equip, prices, format);
        const against = estimateSide(enemy, [], 1);
        const route = searchArchetype(spec, candidates, against, archetype, { format })!;
        expect(route.items).toHaveLength(6);
        expect(buildProblems(route.items.map((c) => c.record), REVIEWED_GROUPS, format)).toEqual([]);
        expect(holding(route, archetype.counts)).toBeGreaterThanOrEqual(3);
        expect(route.items.some((item) => archetype.excludes?.(item) ?? false)).toBe(false);
        expect(route.value).toBeCloseTo(estimate(spec, route.items.map((c) => c.parts), enemy, []), 9);
        // No single swap that keeps it an archetype build improves it.
        for (let i = 0; i < route.items.length; i++) {
          const rest = route.items.filter((_, j) => j !== i);
          for (const candidate of candidates) {
            if (!fits(rest, candidate, format) || archetype.excludes?.(candidate)) continue;
            const swapped = [...rest, candidate];
            if (holding({ items: swapped, value: 0 }, archetype.counts) < 3) continue;
            expect(estimate(spec, swapped.map((c) => c.parts), enemy, [])).toBeLessThanOrEqual(route.value + 1e-9);
          }
        }
      }
    }
  });

  it("none when the items can't make one", () => {
    const fewCrit = candidatesFor(darius, catalog, equip, prices, "fiveItemsWithBoots").filter((item) => !ARCHETYPES.crit.counts(item) || item.record.name === "Infinity Edge");
    expect(searchArchetype(darius, fewCrit, estimateSide(garen, [], 1), ARCHETYPES.crit, { format: "fiveItemsWithBoots" })).toBeUndefined();
  });
});

describe("picking between routes (Udyr's rule)", () => {
  it("you take the route whose worst result is best, they the one that holds you lowest", () => {
    expect(chooseRoutes([[0.5, -0.2], [0.1, 0]])).toEqual([1, 1]);
    expect(chooseRoutes([[0.3, 0.6], [0.2, 0.1]])).toEqual([0, 0]);
  });

  it("ties go to the earlier route, the better by the estimate", () => {
    expect(chooseRoutes([[0, 0], [0, 0]])).toEqual([0, 0]);
  });
});

describe("the second choice of routes, with the spells (settleRoutes)", () => {
  it("takes the pair the sides' best answers settle on, starting from the routes taken", () => {
    // You answer their route 0 with your route 1; they answer it with their route 1; you keep it.
    const scores = [[0.1, -0.5], [0.4, 0.2]];
    expect(settleRoutes(2, 2, (i, j) => scores[i]![j]!)).toEqual([1, 1]);
    expect(settleRoutes(2, 2, () => 0)).toEqual([0, 0]);
  });

  it("takes both sides' best worst cases when the answers go round a cycle, so neither has the last word", () => {
    // Matching pennies: every answer is answered back.
    const scores = [[0.5, -0.5], [-0.5, 0.5]];
    expect(settleRoutes(2, 2, (i, j) => scores[i]![j]!)).toEqual(chooseRoutes(scores));
  });

  it("plays each fight once, and only those it needs", () => {
    const played: string[] = [];
    // The routes taken already answer each other: their row and column are all it plays.
    const scores = [[0.3, 0.6, 0.4], [0.1, 0.0, 0.9], [0.2, 0.9, 0.9]];
    expect(settleRoutes(3, 3, (i, j) => { played.push(`${i},${j}`); return scores[i]![j]!; })).toEqual([0, 0]);
    expect(new Set(played).size).toBe(played.length);
    expect(played.length).toBe(5);
  });
});

describe("the answers' cycle and the route screen", () => {
  it("a side's routes keep its best build, then the cycle's other best builds, then its other routes", () => {
    const build = (...items: string[]): Build => ({ items: items.map((name) => ({ record: findItem(catalog, name) }) as Candidate), value: 0 });
    const a = build("Infinity Edge", "Phantom Dancer");
    const b = build("Guardian Angel", "Sterak's Gage");
    const c = build("Trinity Force", "Black Cleaver");
    const d = build("Kraken Slayer", "Terminus");
    // The answers went a, b, a: b answers the enemy's other build, and its fights should see it.
    expect(withCycle([a, c, d], [a, b], 3)).toEqual([a, b, c]);
    expect(withCycle([a, c, d], [], 3)).toEqual([a, c, d]);
    // The same build twice counts once.
    expect(withCycle([a, c], [a, build("Phantom Dancer", "Infinity Edge")], 3)).toEqual([a, c]);
  });

  it("screens a matchup by its all-in scenarios: a mirror is even, and scores stay within -1 and +1", () => {
    const mirror = equipBuild(darius, ["Trinity Force", "Sterak's Gage"], catalog).spec;
    expect(screenScore(mirror, mirror)).toBeCloseTo(0, 9);
    const score = screenScore(equipBuild(darius, ["Trinity Force", "Sterak's Gage"], catalog).spec, equipBuild(garen, ["Sunfire Aegis"], catalog).spec);
    expect(score).toBeGreaterThanOrEqual(-1);
    expect(score).toBeLessThanOrEqual(1);
  });
});

describe("the fight-checked swap", () => {
  const candidates = candidatesFor(darius, catalog, equip, prices, "sixItems");
  const pick = (...items: string[]) => items.map((name) => candidates.find((c) => c.record.name === name)!);
  const build: Build = { items: pick("Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Infinity Edge", "Lord Dominik's Regards", "Thornmail"), value: 0 };
  const mercurial = pick("Mercurial Scimitar")[0]!;
  // The estimate misses Thornmail least here; the fight scores builds holding Mercurial Scimitar higher or lower.
  const value = (items: Candidate[]) => (items.some((item) => item.record.name === "Thornmail") ? 0 : 1);
  const fightFor = (gain: number) => (items: Candidate[]) => (items.some((item) => item === mercurial) ? gain : 0);

  it("tries Mercurial Scimitar, the item fights value and the estimate can't", () => {
    expect(FIGHT_CHECKED).toEqual(["Mercurial Scimitar"]);
  });

  it("puts the item in place of the one the estimate misses least, when the fight says it does better", () => {
    const swapped = fightCheckedSwap(build, mercurial, "sixItems", value, fightFor(0.2));
    expect(names(swapped!)).toEqual(["Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Infinity Edge", "Lord Dominik's Regards", "Mercurial Scimitar"]);
  });

  it("keeps the build when the fight says the swap does no better, or the build holds the item already", () => {
    expect(fightCheckedSwap(build, mercurial, "sixItems", value, fightFor(0))).toBeUndefined();
    expect(fightCheckedSwap(build, mercurial, "sixItems", value, fightFor(-0.1))).toBeUndefined();
    const holding: Build = { items: pick("Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Infinity Edge", "Lord Dominik's Regards", "Mercurial Scimitar"), value: 0 };
    expect(fightCheckedSwap(holding, mercurial, "sixItems", value, fightFor(1))).toBeUndefined();
  });

  it("swaps only where the build rules allow: in five items and boots it never replaces the boots", () => {
    const withBoots = candidatesFor(darius, catalog, equip, prices, "fiveItemsWithBoots");
    const pickBoots = (...items: string[]) => items.map((name) => withBoots.find((c) => c.record.name === name)!);
    const booted: Build = { items: pickBoots("Black Cleaver", "Sterak's Gage", "Dead Man's Plate", "Infinity Edge", "Lord Dominik's Regards", "Plated Steelcaps"), value: 0 };
    const scimitar = pickBoots("Mercurial Scimitar")[0]!;
    // The estimate would miss the boots least, but a sixth finished item doesn't fit.
    const missBoots = (items: Candidate[]) => (items.some((item) => item.boots) ? 0 : 1);
    const swapped = fightCheckedSwap(booted, scimitar, "fiveItemsWithBoots", missBoots, (items) => (items.includes(scimitar) ? 0.2 : 0));
    expect(names(swapped!)).toContain("Plated Steelcaps");
    expect(names(swapped!)).toContain("Mercurial Scimitar");
  });
});

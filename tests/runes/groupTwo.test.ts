/**
 * Jack of All Trades, Magical Footwear and Relentless Hunter: their reviewed numbers, and what
 * each gives a fighter in a duel.
 */
import { describe, expect, it } from "vitest";
import path from "node:path";
import { dealDamage } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import { DATA_DIR } from "../../pipeline/config";
import { findItem, loadItemCatalog } from "../../pipeline/itemData";
import { latestDataset } from "../../pipeline/datasets";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import type { HeldItem } from "../../runes/equipOptions";
import { jackStacks } from "../../runes/groupTwo";
import { idle } from "../sim/helpers";
import { fighter } from "../sim/kits";

const catalog = await loadRuneCatalog(path.join(DATA_DIR, "16.23", "rune-sources"));
const rules = await loadCombatRuneRules("16.23", catalog);
const items = await loadItemCatalog(await latestDataset(DATA_DIR, "items.json"));
const held = (...names: string[]): HeldItem[] => names.map((name) => { const r = findItem(items, name); return { name: r.name, kind: r.kind, stats: r.stats }; });
const statusValue = (unit: { statuses: Array<{ kind: string; key: string; memoKey?: string; value: number }> }, memo: string) =>
  unit.statuses.filter((s) => s.kind === "stat" && s.memoKey === memo).reduce((sum, s) => sum + s.value, 0);
const started = (spec: ReturnType<typeof fighter>) => {
  const w = createWorld({ fighters: [spec, fighter()], distance: 1000, modes: ["idle", "idle"] });
  step(w, [idle, idle]);
  return w;
};

describe("the reviewed numbers", () => {
  it("Jack of All Trades: 1 ability haste per stack, 8 adaptive force at 5 stacks, 20 at 10, 24 eligible stat types", () => {
    const jack = rules.jackOfAllTrades;
    expect([jack.hastePerStack, jack.firstStacks, jack.firstAdaptive, jack.secondStacks, jack.totalAdaptive]).toEqual([1, 5, 8, 10, 20]);
    expect([jack.adaptiveADRatio, jack.adaptiveAPRatio]).toEqual([0.6, 1]);
    expect(jack.eligibleStats).toHaveLength(24);
    expect(jack.effectStats).toEqual({ "Sterak's Gage": ["Attack damage"], "Yun Tal Wildarrows": ["Critical strike chance"] });
  });

  it("Magical Footwear: 10 bonus movement speed on boots; Relentless Hunter: 8 per stack up to 5, after 5 seconds out of combat", () => {
    expect(rules.magicalFootwear).toEqual({ bootsMoveSpeed: 10 });
    expect(rules.relentlessHunter).toEqual({ moveSpeedPerStack: 8, maxStacks: 5, outOfCombatSeconds: 5 });
  });

  it("each fits a legal page beside other runes", () => {
    // Relentless Hunter (Domination row 3) and Jack of All Trades (Inspiration row 3) beside Conqueror would be three paths.
    expect(validateCombatRuneSelection(catalog, [8105, 8139])).toEqual([8105, 8139]);
    expect(validateCombatRuneSelection(catalog, [8010, 8304, 8316])).toEqual([8010, 8304, 8316]);
    expect(() => validateCombatRuneSelection(catalog, [8010, 8105, 8316])).toThrow();
  });
});

describe("Jack of All Trades", () => {
  it("counts each eligible stat type on the held items once, with Sterak's Gage's attack damage", () => {
    // Infinity Edge: ad, crit, critdamage. Thornmail: armor, hp. Sterak's Gage: hp, tenacity, and its Claws' ad.
    expect(jackStacks(rules.jackOfAllTrades, held("Infinity Edge"))).toBe(3);
    expect(jackStacks(rules.jackOfAllTrades, held("Infinity Edge", "Thornmail"))).toBe(5);
    expect(jackStacks(rules.jackOfAllTrades, held("Sterak's Gage"))).toBe(3);
    expect(jackStacks(rules.jackOfAllTrades, held("Infinity Edge", "Thornmail", "Kaenic Rookern"))).toBe(7);
    expect(jackStacks(rules.jackOfAllTrades, [])).toBe(0);
  });

  it("gives ability haste per stack; without items it gives nothing", () => {
    const four = held("Infinity Edge");
    const stacks = jackStacks(rules.jackOfAllTrades, four);
    expect(stacks).toBeLessThan(5);
    const w = started(equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: four }).spec);
    expect(statusValue(w.units[0], "rune:jack:haste")).toBe(stacks);
    const none = started(equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: [] }).spec);
    expect(statusValue(none.units[0], "rune:jack:haste")).toBe(0);
  });

  it("at 5 stacks adds 8 adaptive force, as AD when purchased AD is the larger, as AP otherwise", () => {
    const five = held("Infinity Edge", "Thornmail");
    const physical = started(equipRuneEffects(fighter({ bonus: { ad: 100, ap: 0 } }), [8316], catalog, rules, { heldItems: five, adaptiveType: "Magic", reviewedAdaptiveBuild: true }).spec);
    expect(statusValue(physical.units[0], "rune:jack:adaptive")).toBeCloseTo(8 * 0.6, 12);
    expect(physical.units[0].statuses.find((s) => s.memoKey === "rune:jack:adaptive")?.key).toBe("AD");
    const magic = started(equipRuneEffects(fighter({ bonus: { ad: 0, ap: 50 } }), [8316], catalog, rules, { heldItems: five, adaptiveType: "Physical", reviewedAdaptiveBuild: true }).spec);
    expect(magic.units[0].statuses.find((s) => s.memoKey === "rune:jack:adaptive")?.key).toBe("AP");
    expect(statusValue(magic.units[0], "rune:jack:adaptive")).toBe(8);
  });

  it("needs the declared items, and a reviewed build for its adaptive force", () => {
    expect(() => equipRuneEffects(fighter(), [8316], catalog, rules)).toThrow(/held items/);
    expect(() => equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: held("Infinity Edge", "Thornmail"), adaptiveType: "Physical" })).toThrow(/reviewed fixed build/);
  });

  it("takes the fighter's own adaptive type (its champion record's) when the options give none", () => {
    const five = held("Infinity Edge", "Thornmail");
    const adaptiveKey = (w: ReturnType<typeof started>) => w.units[0].statuses.find((s) => s.memoKey === "rune:jack:adaptive")?.key;
    // Equal purchased AD and AP (none of either): the adaptive type decides.
    const own = (type: "Physical" | "Magic") => started(equipRuneEffects({ ...fighter(), adaptiveType: type }, [8316], catalog, rules, { heldItems: five, reviewedAdaptiveBuild: true }).spec);
    expect(adaptiveKey(own("Physical"))).toBe("AD");
    expect(adaptiveKey(own("Magic"))).toBe("AP");
    // The options' type still wins when they give one.
    expect(adaptiveKey(started(equipRuneEffects({ ...fighter(), adaptiveType: "Magic" }, [8316], catalog, rules, { heldItems: five, adaptiveType: "Physical", reviewedAdaptiveBuild: true }).spec))).toBe("AD");
    // With neither, it still asks for one.
    expect(() => equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: five, reviewedAdaptiveBuild: true })).toThrow(/adaptive type/);
    expect(() => equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: "build", reviewedAdaptiveBuild: true })).toThrow(/adaptive type/);
  });
});

describe("the build equipped after the page (\"build\")", () => {
  // The build matrices and the page search equip a page, then the build they search.
  const holding = (spec: ReturnType<typeof fighter>, items: HeldItem[]) => ({ ...spec, heldItems: items });
  it("Jack of All Trades counts the held items when the fight starts, as with items declared up front", () => {
    const items = held("Infinity Edge", "Thornmail");
    const declared = started(equipRuneEffects(fighter({ bonus: { ad: 100, ap: 0 } }), [8316], catalog, rules, { heldItems: items, adaptiveType: "Magic", reviewedAdaptiveBuild: true }).spec);
    const deferred = started(holding(equipRuneEffects(fighter({ bonus: { ad: 100, ap: 0 } }), [8316], catalog, rules, { heldItems: "build", adaptiveType: "Magic", reviewedAdaptiveBuild: true }).spec, items));
    expect(statusValue(deferred.units[0], "rune:jack:haste")).toBe(statusValue(declared.units[0], "rune:jack:haste"));
    expect(statusValue(deferred.units[0], "rune:jack:adaptive")).toBeCloseTo(statusValue(declared.units[0], "rune:jack:adaptive"), 12);
    // Without items (the plain-stats matrix, the browser) it gives nothing.
    const bare = started(equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: "build", adaptiveType: "Magic", reviewedAdaptiveBuild: true }).spec);
    expect(statusValue(bare.units[0], "rune:jack:haste")).toBe(0);
    expect(() => equipRuneEffects(fighter(), [8316], catalog, rules, { heldItems: "build", adaptiveType: "Magic" })).toThrow(/reviewed item pool/);
  });

  it("Magical Footwear adds its speed when the held items include boots", () => {
    const booted = started(holding(equipRuneEffects(fighter(), [8304], catalog, rules, { heldItems: "build" }).spec, held("Plated Steelcaps", "Thornmail")));
    const bare = started(holding(equipRuneEffects(fighter(), [8304], catalog, rules, { heldItems: "build" }).spec, held("Thornmail")));
    expect(statusValue(booted.units[0], "rune:magical-footwear")).toBe(10);
    expect(statusValue(bare.units[0], "rune:magical-footwear")).toBe(0);
  });
});

describe("Magical Footwear", () => {
  it("gives boots 10 more bonus movement speed, and nothing without boots", () => {
    const booted = started(equipRuneEffects(fighter(), [8304], catalog, rules, { heldItems: held("Plated Steelcaps", "Thornmail") }).spec);
    const bare = started(equipRuneEffects(fighter(), [8304], catalog, rules, { heldItems: held("Thornmail") }).spec);
    expect(statusValue(booted.units[0], "rune:magical-footwear")).toBe(10);
    expect(statusValue(bare.units[0], "rune:magical-footwear")).toBe(0);
    expect(derive(booted.units[0]).moveSpeed - derive(bare.units[0]).moveSpeed).toBeCloseTo(10, 9);
  });
});

describe("Relentless Hunter", () => {
  it("gives 40 bonus movement speed out of combat at its default 5 stacks, none once in combat, and again after 5 seconds", () => {
    const w = started(equipRuneEffects(fighter(), [8105], catalog, rules).spec);
    const self = w.units[0];
    expect(statusValue(self, "rune:relentless-hunter")).toBe(40);
    dealDamage(w, w.units[1], self, 10, "physical", {});
    step(w, [idle, idle]);
    expect(statusValue(self, "rune:relentless-hunter")).toBe(0);
    for (let i = 0; i < 5 * 30; i++) step(w, [idle, idle]);
    expect(statusValue(self, "rune:relentless-hunter")).toBe(40);
  });

  it("takes fewer stacks as an option, and rejects more than 5", () => {
    const two = started(equipRuneEffects(fighter(), [8105], catalog, rules, { bountyHunterStacks: 2 }).spec);
    expect(statusValue(two.units[0], "rune:relentless-hunter")).toBe(16);
    expect(() => equipRuneEffects(fighter(), [8105], catalog, rules, { bountyHunterStacks: 6 })).toThrow(/0 to 5/);
    expect(() => equipRuneEffects(fighter(), [8139], catalog, rules, { bountyHunterStacks: 2 })).toThrow(/Relentless Hunter/);
  });
});

import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { abilityHit, applyEffect, beginResurrection, hookContext } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { cloneWorld, type Unit, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { matchSecondsOption } from "../../pipeline/runes/effectOptions";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { loadShardRules } from "../../pipeline/runes/shardRules";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import { equipShards } from "../../runes/shards";
import { kit } from "../kits/helpers";
import { idle, lasting, ticksOf } from "../sim/helpers";
import { fighter } from "../sim/kits";

const ID = 8236;
const CLOCK = "--match-seconds";
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
let shards: Awaited<ReturnType<typeof loadShardRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.23"), "rune-sources"));
  [rules, shards] = await Promise.all([loadCombatRuneRules("16.23", catalog), loadShardRules("16.23", catalog)]);
});

const dummy = (adaptiveType: "Physical" | "Magic" = "Physical", bonus?: FighterSpec["bonus"]): FighterSpec => ({
  ...fighter({ base: { hp: 8000, armor: 0, mr: 0 }, bonus }), adaptiveType,
});
const equip = (spec: FighterSpec, elapsed: number, ids = [ID]) =>
  equipRuneEffects(spec, ids, catalog, rules, { matchSeconds: elapsed }).spec;
const arena = (self: FighterSpec, enemy = dummy()) => createWorld({
  fighters: [self, enemy], distance: 0, modes: ["idle", "idle"], settings: { maxSeconds: 30, log: true },
});
const awards = (world: World, side: 0 | 1 = 0) => ticksOf(world.log, side, "Gathering Storm reaches");
const grants = (unit: Unit) => unit.statuses.filter(status => status.ability === "Gathering Storm");

function reach(world: World, tick: number): void {
  while (world.tick < tick && !world.result) step(world, [idle, idle]);
  expect(world.tick).toBe(tick);
}

describe("Gathering Storm native match clock", () => {
  it.each([
    [0, 0, 0], [599.999, 0, 0], [600, 4.8, 8], [1199.5, 4.8, 8], [1200, 14.4, 24], [1800, 28.8, 48],
    [3600, 100.8, 168], [4800, 172.8, 288], [5400, 216, 360], [6000, 264, 440], [6600, 316.8, 528],
  ])("starts at second %s with the earned AD or AP", (elapsed, ad, ap) => {
    const world = arena(equip(kit("Darius").spec, elapsed), equip(kit("Vladimir").spec, elapsed));
    expect(derive(world.units[0]).bonusAd).toBeCloseTo(ad, 11);
    expect(derive(world.units[0]).ap).toBe(0);
    expect(derive(world.units[1]).bonusAd).toBe(0);
    expect(derive(world.units[1]).ap).toBe(ap);
    expect(awards(world)).toEqual(ad > 0 ? [0] : []);
    expect(awards(world, 1)).toEqual(ap > 0 ? [0] : []);
  });

  it("grants before native damage delivered on the exact milestone tick for both sides", () => {
    const world = arena(equip(dummy(), 599.5), equip(dummy("Magic"), 599.5));
    const [self, enemy] = world.units;
    for (const delay of [14 / 30, 0.5]) {
      applyEffect(world, self, enemy, {
        type: "delayed", delay, effects: [{ type: "damage", damageType: "physical", amount: { base: 100, ratios: { bonusAD: 1 } } }],
      }, { scale: 1 });
      applyEffect(world, enemy, self, {
        type: "delayed", delay, effects: [{ type: "damage", damageType: "magic", amount: { base: 100, ratios: { AP: 1 } } }],
      }, { scale: 1 });
    }
    reach(world, 15);
    expect(awards(world)).toEqual([]);
    expect([enemy.totals.damageTaken, self.totals.damageTaken]).toEqual([100, 100]);
    reach(world, 16);
    expect(awards(world)).toEqual([15]);
    expect(awards(world, 1)).toEqual([15]);
    expect(enemy.totals.damageTaken).toBeCloseTo(204.8, 11);
    expect(self.totals.damageTaken).toBe(208);
  });

  it("rounds the second deadline up and replaces the total in the existing permanent grant", () => {
    const world = arena(equip(dummy("Magic"), 1199.99));
    const [self] = world.units;
    expect(derive(self).ap).toBe(8);
    reach(world, 1);
    expect(derive(self).ap).toBe(8);
    expect(awards(world)).toEqual([0]);
    reach(world, 2);
    expect(derive(self).ap).toBe(24);
    expect(awards(world)).toEqual([0, 1]);
    self.spec.hooks?.onTickStart?.(hookContext(world, self));
    expect(grants(self)).toHaveLength(1);
    expect(grants(self)[0]).toMatchObject({ key: "AP", value: 24, endTick: Infinity, persistThroughDeath: true });
  });

  it("initializes before the champion's setup and shares the clock with Conditioning", () => {
    const spec = dummy("Magic");
    spec.hooks = { onStart(ctx) { ctx.memory.observedAp = derive(ctx.self).ap; } };
    const world = arena(equip(spec, 719.5, [ID, 8429]), equip(dummy(), 719.5));
    const [self] = world.units;
    expect(self.memory.observedAp).toBe(8);
    expect(derive(self).armor.bonus).toBe(0);
    reach(world, 16);
    expect(derive(self).armor.bonus).toBeCloseTo(8.24, 11);
    expect(ticksOf(world.log, 0, "Conditioning activates")).toEqual([15]);
    expect(awards(world)).toEqual([0]);
    expect(awards(world, 1)).toEqual([0]);
  });

  it("keeps an earned award through native resurrection and equips only the owner body", () => {
    const world = arena(equip(dummy("Magic"), 1199.5));
    const [self, enemy] = world.units;
    expect(beginResurrection(world, self, { duration: 0.75 })).toBe(true);
    reach(world, 25);
    expect(self.resurrection).toBeUndefined();
    expect(derive(self).ap).toBe(24);
    expect(awards(world)).toEqual([0, 15]);
    expect(grants(enemy)).toEqual([]);
    const clone = arena(equip({ ...dummy(), unitClass: "clone" }, 1200));
    expect(awards(clone)).toEqual([]);
    expect(grants(clone.units[0])).toEqual([]);
  });
});

describe("Gathering Storm adaptive conversion and equipment", () => {
  it.each([
    ["Magic", { ad: 25, ap: 24 }, "AD", 4.8],
    ["Physical", { ad: 24, ap: 25 }, "AP", 8],
    ["Magic", { ad: 25, ap: 25 }, "AP", 8],
    ["Physical", { ad: 25, ap: 25 }, "AD", 4.8],
  ] as const)("uses %s champion preference only for equal purchases", (type, purchased, key, value) => {
    const world = arena(equip(dummy(type, purchased), 600));
    expect(grants(world.units[0])[0]).toMatchObject({ key, value });
    expect(world.units[0].spec.bonus).toEqual(purchased);
  });

  it("excludes derived passive stats and its own previously earned adaptive force", () => {
    const world = arena(equip(dummy("Physical", { ad: 25, ap: 26 }), 1199.5));
    const [self] = world.units;
    self.statuses.push(lasting("stat", "AD", 1000));
    expect(derive(self).bonusAd).toBe(1025);
    reach(world, 16);
    expect(grants(self)[0]).toMatchObject({ key: "AP", value: 24 });
    expect(derive(self).ap).toBe(50);
  });

  it.each([false, true])("preserves the pre-shard tie through a form switch with reversed equipment order %s", (reversed) => {
    const first = { ...dummy("Magic", { ad: 0.1, ap: 0.1 }), form: "first" };
    const second = { ...dummy("Physical"), form: "second" };
    const forms: Record<string, FighterSpec> = { first, second };
    forms.first = { ...first, forms };
    forms.second = { ...second, forms };
    const withShards = (spec: FighterSpec) =>
      equipShards(spec, [5008, 5008, 5011], catalog, shards, { adaptiveType: "Magic" }).spec;
    const spec = reversed ? withShards(equip(forms.first, 1199.5)) : equip(withShards(forms.first), 1199.5);
    const world = arena(spec);
    const branch = cloneWorld(world);
    const [self] = branch.units;
    setForm(branch, self, "second");
    expect(derive(self).ap).toBeCloseTo(18.1, 11);
    expect(grants(self)[0]).toMatchObject({ key: "AD", value: 4.8 });
    reach(branch, 16);
    expect(derive(self).bonusAd).toBeCloseTo(14.5, 11);
    expect(grants(self)).toHaveLength(1);
    expect(grants(world.units[0])[0]).toMatchObject({ key: "AP", value: 8 });
    expect(awards(world)).toEqual([0]);
  });

  it("increases Kai’Sa’s ability damage while preserving her item-stat evolution check", () => {
    const spec = { ...kit("Kaisa").spec, bonus: { ap: 1 } };
    const run = (selfSpec: FighterSpec) => {
      const world = arena(selfSpec), [self, target] = world.units;
      const spell = self.spec.abilities.find(ability => ability.key === "W")!;
      abilityHit(world, self, target, spell, spell.onHit!);
      const plasma = target.statuses.find(status => status.key === "kaisa:plasma")?.value;
      return { ap: derive(self).ap, damage: target.totals.damageTaken, plasma };
    };
    const basic = run(spec);
    const equipped = run(equip(spec, 6000));
    expect(equipped.ap).toBe(441);
    expect(equipped.damage).toBeGreaterThan(basic.damage);
    expect(basic.plasma).toBe(2);
    expect(equipped.plasma).toBe(2);
    expect(run({ ...spec, bonus: { ap: 100 } }).plasma).toBe(3);
  });

  it("requires the shared clock and checks the Sorcery row conflict", () => {
    expect(matchSecondsOption([CLOCK, "1199.5"], [undefined, [ID]])).toBe(1199.5);
    expect(matchSecondsOption([CLOCK, "0"], [[ID, 8429], undefined])).toBe(0);
    expect(() => matchSecondsOption([], [[ID]])).toThrow(/requires --match-seconds/);
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules)).toThrow(/explicit finite nonnegative matchSeconds/);
    expect(() => equip(dummy(), 1e306)).toThrow(/distinct award intervals/);
    expect(() => validateCombatRuneSelection(catalog, [8237, ID])).toThrow(/same path row/);
  });
});

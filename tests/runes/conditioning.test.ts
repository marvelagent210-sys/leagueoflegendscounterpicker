import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { canCast, startCast } from "../../engine/sim/actions";
import { applyCC, applyEffect, dealDamage, heal } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { cloneWorld, type Unit, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { matchSecondsOption } from "../../pipeline/runes/effectOptions";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting, ticksOf } from "../sim/helpers";
import { fighter } from "../sim/kits";

const ID = 8429;
const CLOCK = "--match-seconds";
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.23"), "rune-sources"));
  rules = await loadCombatRuneRules("16.23", catalog);
});

const dummy = () => fighter({ base: { hp: 8000, armor: 100, mr: 50 } });
const equip = (spec = dummy(), elapsed = 720, ids = [ID]) => equipRuneEffects(spec, ids, catalog, rules, { matchSeconds: elapsed }).spec;
const arena = (self = equip(), enemy = dummy(), hp: [number, number] = [1, 1]) =>
  createWorld({ fighters: [self, enemy], distance: 0, modes: ["idle", "idle"], hp, settings: { maxSeconds: 30, log: true } });
const activation = (world: World, side: 0 | 1 = 0) => ticksOf(world.log, side, "Conditioning activates");
const total = (unit: Unit, kind: "armor" | "mr") => {
  const resist = derive(unit)[kind];
  return resist.base + resist.bonus;
};
const incoming = (world: World, type: "physical" | "magic" | "true" = "physical", amount = 100) =>
  dealDamage(world, world.units[1], world.units[0], amount, type);
const champion = (id: string): FighterSpec => {
  const spec = kit(id).spec;
  return { ...spec, base: { ...spec.base, hpRegen: 0 } };
};
function reach(world: World, tick: number): void {
  while (world.tick < tick && !world.result) step(world, [idle, idle]);
  expect(world.tick).toBe(tick);
}

describe("Conditioning match time and native resistance", () => {
  it.each([720, 900])("is already active before combat starts at elapsed second %s", elapsed => {
    const world = arena(equip(dummy(), elapsed)), [self] = world.units;
    expect(self.spec.base.armor).toBe(100);
    expect(derive(self).armor.base).toBe(103);
    expect(derive(self).armor.bonus).toBeCloseTo(8.24, 11);
    expect(derive(self).mr.base).toBe(51.5);
    expect(derive(self).mr.bonus).toBeCloseTo(8.24, 11);
    expect(activation(world)).toEqual([0]);
  });

  it("activates before damage scheduled for the exact first eligible tick", () => {
    const world = arena(equip(dummy(), 719.5)), [self, enemy] = world.units;
    for (const delay of [14 / 30, 0.5]) {
      applyEffect(world, enemy, self, {
        type: "delayed", delay, effects: [{ type: "damage", damageType: "physical", amount: { base: 100 } }],
      }, { scale: 1 });
    }
    reach(world, 15);
    expect(total(self, "armor")).toBe(100);
    expect(self.totals.damageTaken).toBeCloseTo(50, 11);
    reach(world, 16);
    expect(activation(world)).toEqual([15]);
    expect(self.totals.damageTaken).toBeCloseTo(50 + 10000 / 211.24, 11);
    reach(world, 25);
    expect(activation(world)).toEqual([15]);
  });

  it("uses the same selected start time for two sides and rounds a fractional deadline up", () => {
    const world = arena(equip(dummy(), 719.99), equip(dummy(), 719.99));
    reach(world, 1);
    expect(activation(world)).toEqual([]);
    expect(activation(world, 1)).toEqual([]);
    reach(world, 2);
    expect(activation(world)).toEqual([1]);
    expect(activation(world, 1)).toEqual([1]);
  });

  it("keeps an early ordinary duel inactive and preserves explicit zero", () => {
    const world = arena(equip(dummy(), 0)), [self] = world.units;
    reach(world, 100);
    expect(derive(self).armor).toEqual({ base: 100, bonus: 0 });
    expect(activation(world)).toEqual([]);
  });

  it("classifies the base-origin share outside bonus-only penetration", () => {
    const world = arena(equip(fighter({ base: { hp: 8000, armor: 100, mr: 50 }, bonus: { armor: 40, mr: 20 } })));
    const [self, enemy] = world.units;
    enemy.statuses.push(lasting("stat", "bonusArmorPen", 0.5));
    expect(derive(self).armor).toMatchObject({ base: 103 });
    expect(derive(self).armor.bonus).toBeCloseTo(49.44, 11);
    expect(incoming(world)).toBeCloseTo(10000 / (100 + 103 + 0.5 * 49.44), 11);
    expect(incoming(world, "magic")).toBeCloseTo(10000 / (100 + 78 * 1.03), 11);
    expect(incoming(world, "true")).toBe(100);
  });

  it("keeps the timed grant through a same-body form swap and isolates branch advance", () => {
    const first = { ...dummy(), form: "first" } as FighterSpec;
    const second = { ...dummy(), base: { ...dummy().base, armor: 60 }, form: "second" } as FighterSpec;
    first.forms = second.forms = { first, second };
    const world = arena(equip(first, 719.5));
    const branch = cloneWorld(world);
    setForm(branch, branch.units[0], "second");
    reach(branch, 16);
    expect(total(branch.units[0], "armor")).toBeCloseTo(68 * 1.03, 11);
    expect(activation(branch)).toEqual([15]);
    expect(total(world.units[0], "armor")).toBe(100);
    setForm(branch, branch.units[0], "first");
    expect(total(branch.units[0], "armor")).toBeCloseTo(108 * 1.03, 11);
    expect(activation(branch)).toEqual([15]);
  });

  it("composes the native Unflinching grant and Aftershock resistance snapshot", () => {
    const world = arena(equip(dummy(), 720, [ID, 8242, 8439])), [self, enemy] = world.units;
    expect(applyCC(world, enemy, self, "slow", 1, 0.4)).toBe(true);
    const bonusBefore = (8 + 10) * 1.03;
    expect(derive(self).armor.bonus).toBeCloseTo(bonusBefore, 11);
    expect(applyCC(world, self, enemy, "stun", 1)).toBe(true);
    expect(derive(self).armor.bonus).toBeCloseTo((8 + 10 + 45 + 0.75 * bonusBefore) * 1.03, 11);
    expect(derive(self).mr.bonus).toBeCloseTo(derive(self).armor.bonus, 11);
  });
});

describe("Conditioning interactions with source-specific champion passives", () => {
  const reciprocal = (base: number, percent: number) => (base + 8) * 1.03 * (1 + percent) / (1 - 0.03 * percent);

  it("uses Poppy's strict boundary and reevaluates it on both damage and healing in the same tick", () => {
    const world = arena(equip(champion("Poppy")), dummy(), [0.4, 1]), [poppy] = world.units;
    const { armor, mr } = poppy.spec.base;
    expect(total(poppy, "armor")).toBeCloseTo(reciprocal(armor, 0.16), 11);
    expect(total(poppy, "mr")).toBeCloseTo(reciprocal(mr, 0.16), 11);
    reach(world, 1);
    const oldStatus = poppy.statuses.find(status => status.memoKey === "buff:stubbornArmor");
    expect(oldStatus?.value).toBe(0.16);
    incoming(world, "true", 1);
    expect(oldStatus?.value).toBe(0.16);
    expect(total(poppy, "armor")).toBeCloseTo(reciprocal(armor, 0.32), 11);
    expect(total(poppy, "mr")).toBeCloseTo(reciprocal(mr, 0.32), 11);
    heal(world, poppy, 2);
    expect(total(poppy, "armor")).toBeCloseTo(reciprocal(armor, 0.16), 11);
  });

  it("follows Malphite's actual Granite Shield and keeps magic resistance separate", () => {
    const world = arena(equip(champion("Malphite"))), [malphite] = world.units;
    const { armor, mr } = malphite.spec.base;
    expect(total(malphite, "armor")).toBeCloseTo(reciprocal(armor, 0.9), 11);
    expect(total(malphite, "mr")).toBeCloseTo((mr + 8) * 1.03, 11);
    incoming(world, "true", 1000);
    expect(total(malphite, "armor")).toBeCloseTo(reciprocal(armor, 0.3), 11);
    reach(world, Number(malphite.memory.graniteReady) + 1);
    expect(total(malphite, "armor")).toBeCloseTo(reciprocal(armor, 0.9), 11);
  });

  it("multiplies Rammus's active Defensive Ball Curl and preserves its actual expiry", () => {
    const world = arena(equip(champion("Rammus"))), [rammus] = world.units;
    const { armor, mr } = rammus.spec.base;
    const curl = rammus.spec.abilities.find(spell => spell.key === "W")!;
    expect(canCast(world, rammus, curl)).toBe(true);
    startCast(world, rammus, curl);
    expect(total(rammus, "armor")).toBeCloseTo((armor + 45 + 8) * 1.5 * 1.03, 11);
    expect(total(rammus, "mr")).toBeCloseTo((mr + 40 + 8) * 1.5 * 1.03, 11);
    reach(world, 211);
    expect(total(rammus, "armor")).toBeCloseTo((armor + 8) * 1.03, 11);
    expect(total(rammus, "mr")).toBeCloseTo((mr + 8) * 1.03, 11);
  });

  it("lets Ornn's Living Forge amplify the rune's flat bonus once", () => {
    const ornn = { ...champion("Ornn"), bonus: { armor: 20, mr: 10 } };
    const world = arena(equip(ornn)), [self] = world.units;
    expect(derive(self).armor.base).toBeCloseTo(ornn.base.armor * 1.03, 11);
    expect(derive(self).armor.bonus).toBeCloseTo((20 + 8) * 1.3 * 1.03, 11);
    expect(derive(self).mr.bonus).toBeCloseTo((10 + 8) * 1.3 * 1.03, 11);
  });
});

describe("Conditioning declaration and rune page", () => {
  it("requires the shared CLI declaration for either side", () => {
    expect(matchSecondsOption([CLOCK, "719.5"], [[8242], [ID]])).toBe(719.5);
    expect(matchSecondsOption([CLOCK, "0"], [[ID], [ID]])).toBe(0);
    expect(matchSecondsOption([], [[8242]])).toBeUndefined();
    expect(() => matchSecondsOption([], [[ID]])).toThrow(/requires --match-seconds/);
    expect(() => matchSecondsOption([CLOCK, "720"], [[8242]])).toThrow(/on either side/);
    expect(() => matchSecondsOption([CLOCK, "720", CLOCK, "0"], [[ID]])).toThrow(/once/);
  });

  it.each(["", "-1", "Infinity", "720 seconds", "0x2d0", "NaN"])("rejects invalid seconds %j", text => {
    expect(() => matchSecondsOption([CLOCK, text], [[ID]])).toThrow(/finite nonnegative decimal seconds/);
  });

  it("validates runtime declarations and the other two Resolve row choices", () => {
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules)).toThrow(/explicit finite nonnegative matchSeconds/);
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules, { matchSeconds: Infinity })).toThrow(/matchSeconds/);
    expect(() => equipRuneEffects(dummy(), [8242], catalog, rules, { matchSeconds: 720 })).toThrow(/same fighter/);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8444])).toThrow(/same path row/);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8473])).toThrow(/same path row/);
    expect(validateCombatRuneSelection(catalog, [ID, 8242])).toEqual([8242, ID]);
  });
});

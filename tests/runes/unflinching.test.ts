import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { CC_RULES, type CCType } from "../../engine/rules/crowdControl";
import { canCast, completeCast, startCast } from "../../engine/sim/actions";
import { abilityHit, applyCC, applyEffect, attackHit, beginResurrection, dealDamage, immediateDisplace } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { destroyPet, petHit, spawnPet } from "../../engine/sim/pets";
import { createWorld, step } from "../../engine/sim/simulate";
import type { Effect, FighterSpec } from "../../engine/sim/spec";
import { cloneWorld, type Unit, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting, ticksOf } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

const ID = 8242;
const root: Effect = { type: "cc", cc: "root", duration: 1 };
const physical: Effect = { type: "damage", damageType: "physical", amount: { base: 110 } };
const magic: Effect = { type: "damage", damageType: "magic", amount: { base: 110 } };
const impact = ability({ key: "Q", delivery: { kind: "target", range: 600 } });
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.23"), "rune-sources"));
  rules = await loadCombatRuneRules("16.23", catalog);
});

const dummy = () => fighter({ base: { hp: 8000, armor: 0, mr: 0 } });
const equip = (spec = dummy(), ids = [ID]) => equipRuneEffects(spec, ids, catalog, rules).spec;
const arena = (self = equip(), enemy = dummy()) =>
  createWorld({ fighters: [self, enemy], distance: 200, modes: ["idle", "idle"], settings: { maxSeconds: 30, log: true } });
const grants = (world: World) => ticksOf(world.log, 0, "Unflinching gains");
const strike = (world: World, kind: "physical" | "magic" | "true" = "physical") =>
  dealDamage(world, world.units[1], world.units[0], 110, kind);
const control = (world: World, cc: CCType, duration = 1, strength = 0) =>
  applyCC(world, world.units[1], world.units[0], cc, duration, strength);
const hit = (world: World, effects: Effect[]) =>
  abilityHit(world, world.units[1], world.units[0], impact, effects);
const resistance = (unit: Unit) => {
  const stats = derive(unit);
  return [stats.armor.bonus, stats.mr.bonus];
};
const cleanse = (world: World, types?: CCType[]) =>
  applyEffect(world, world.units[0], world.units[0], { type: "cleanse", ...(types ? { types } : {}) }, { scale: 1 });
function reach(world: World, tick: number): void {
  while (world.tick < tick && !world.result) step(world, [idle, idle]);
  expect(world.tick).toBe(tick);
}
function summon(world: World, unitClass?: "clone") {
  return spawnPet(world, world.units[1], {
    kind: "contact", name: "Contact", hp: 800, armor: 0, mr: 0, radius: 20, moveSpeed: 0, duration: 10,
    ...(unitClass ? { unitClass } : {}),
  }, world.units[1].x);
}

describe("Unflinching native contact timing", () => {
  it.each([[root, physical, magic], [magic, physical, root]])(
    "settles triggering spell damage before granting resistance in either effect order", (first, second, third) => {
      const world = arena(), [self] = world.units;
      hit(world, [first, second, third]);
      expect(self.totals.damageTaken).toBe(220);
      expect(resistance(self)).toEqual([10, 10]);
      // A separate impact of the same ability already benefits on the same tick.
      hit(world, [physical]);
      expect(self.totals.damageTaken).toBeCloseTo(320, 11);
      expect(grants(world)).toEqual([0]);
    },
  );

  it("keeps an existing grant during a later control hit without stacking it", () => {
    const world = arena(), [self] = world.units;
    control(world, "silence");
    hit(world, [root, magic]);
    expect(self.totals.damageTaken).toBeCloseTo(100, 11);
    expect(resistance(self)).toEqual([10, 10]);
    expect(strike(world, "true")).toBe(110);
    expect(grants(world)).toEqual([0]);
  });

  it("settles on-hit control that occurs before the attack damage", () => {
    const enemy = fighter({ base: { ad: 110 }, attack: { onHitBeforeDamage: true, onHit: [root] } });
    const world = arena(equip(), enemy), [self, attacker] = world.units;
    attackHit(world, attacker, self, false, []);
    expect(self.totals.damageTaken).toBe(110);
    expect(strike(world)).toBeCloseTo(100, 11);
    expect(grants(world)).toEqual([0]);
  });

  it("settles each scheduled contact independently on the same tick", () => {
    const world = arena(), [self, enemy] = world.units;
    for (const effects of [[root, physical], [physical]]) {
      applyEffect(world, enemy, self, { type: "delayed", delay: 1, effects }, { scale: 1 });
    }
    reach(world, 31);
    expect(self.totals.damageTaken).toBeCloseTo(210, 11);
    expect(grants(world)).toEqual([30]);
  });

  it("credits owned-summon control and preserves the triggering packet's full damage", () => {
    const world = arena(), [self] = world.units;
    expect(petHit(world, summon(world), self, [root, magic], false)).toBe(true);
    expect(self.totals.damageTaken).toBe(110);
    expect(strike(world, "magic")).toBeCloseTo(100, 11);
    expect(grants(world)).toEqual([0]);
  });

  it("starts a linger for a guarded instantaneous displacement after the same contact", () => {
    const enemy = fighter({ hooks: {
      onAbilityContact({ world, self, enemy }) { immediateDisplace(world, self, enemy, 25, "Q"); },
    } });
    const world = arena(equip(), enemy), [self] = world.units;
    hit(world, [physical]);
    expect(self.totals.damageTaken).toBe(110);
    expect(self.statuses.some(status => status.kind === "cc")).toBe(false);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 60);
    expect(strike(world)).toBe(110);
  });
});

describe("Unflinching control lifetimes", () => {
  it("uses the tenacity-adjusted expiry and stops at the exclusive two-second deadline", () => {
    const world = arena(), [self] = world.units;
    self.statuses.push(lasting("state", "tenacity", 0.5));
    expect(control(world, "stun")).toBe(true);
    expect(self.statuses.find(status => status.key === "stun")?.endTick).toBe(15);
    reach(world, 74);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 75);
    expect(strike(world, "magic")).toBe(110);
    expect(resistance(self)).toEqual([0, 0]);
  });

  it("uses the actual last expiry when an overlapping longer slow is cleansed first", () => {
    const world = arena();
    expect(control(world, "root", 0.5)).toBe(true);
    reach(world, 9);
    expect(control(world, "slow", 2, 0.4)).toBe(true);
    reach(world, 10);
    cleanse(world, ["slow"]);
    expect(world.units[0].statuses.find(status => status.key === "root")?.endTick).toBe(15);
    reach(world, 74);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 75);
    expect(strike(world)).toBe(110);
    expect(grants(world)).toEqual([0]);
  });

  it("keeps independent cleanse deadlines through a branch copy", () => {
    const world = arena();
    expect(control(world, "root", 3)).toBe(true);
    reach(world, 15);
    const branch = cloneWorld(world);
    cleanse(branch);
    reach(branch, 74);
    expect(strike(branch)).toBeCloseTo(100, 11);
    reach(branch, 75);
    expect(strike(branch)).toBe(110);
    reach(world, 75);
    expect(strike(world)).toBeCloseTo(100, 11);
  });

  it("starts the sleep tail when an accepted hit wakes the fighter", () => {
    const world = arena();
    expect(control(world, "sleep", 4)).toBe(true);
    reach(world, 24);
    expect(strike(world)).toBeCloseTo(100, 11);
    expect(world.units[0].statuses.some(status => status.key === "sleep")).toBe(false);
    reach(world, 83);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 84);
    expect(strike(world)).toBe(110);
  });

  it("keeps the linger when triggering damage removes fresh sleep in the same contact", () => {
    const world = arena(), [self] = world.units;
    hit(world, [{ type: "cc", cc: "sleep", duration: 4 }, physical]);
    expect(self.totals.damageTaken).toBe(110);
    expect(self.statuses.some(status => status.key === "sleep")).toBe(false);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 60);
    expect(strike(world)).toBe(110);
  });

  it("uses the existing attackable-resurrection boundary", () => {
    const world = arena(), [self] = world.units;
    control(world, "silence");
    expect(beginResurrection(world, self, { duration: 1 })).toBe(true);
    expect(resistance(self)).toEqual([0, 0]);
    expect(strike(world)).toBe(110);
  });
});

describe("Unflinching protection and source boundaries", () => {
  const eligibleTypes = (Object.keys(CC_RULES) as CCType[]).filter(cc => cc !== "kinematics");
  it.each(eligibleTypes)("accepts native %s from a hostile champion", cc => {
    const world = arena(), [self] = world.units;
    expect(control(world, cc, 1, cc === "slow" || cc === "cripple" ? 0.4 : 0)).toBe(true);
    expect(resistance(self)).toEqual([10, 10]);
  });

  it("leaves kinematics, explicit disruption and zero-strength slows or cripples without a grant", () => {
    const world = arena(), [self] = world.units;
    expect(control(world, "kinematics")).toBe(true);
    expect(control(world, "slow")).toBe(true);
    expect(control(world, "cripple")).toBe(true);
    hit(world, [{ type: "disrupt" }]);
    expect(resistance(self)).toEqual([0, 0]);
    expect(grants(world)).toEqual([]);
  });

  it.each(["spellShield", "parry", "ccImmune", "ccNegate"] as const)("respects the %s guard", kind => {
    const world = arena(), [self] = world.units;
    self.statuses.push(lasting("state", kind));
    hit(world, [root, physical]);
    expect(grants(world)).toEqual([]);
    expect(resistance(self)).toEqual([0, 0]);
  });

  it("denies control in the hit that breaks Black Shield and accepts a separate later hit", () => {
    const world = arena(), [self] = world.units;
    applyEffect(world, self, self, { type: "shield", amount: { base: 20 }, duration: 1, shieldType: "magic", blackShield: true }, { scale: 1 });
    hit(world, [magic, root]);
    expect(self.totals.damageTaken).toBeCloseTo(90, 11);
    expect(grants(world)).toEqual([]);
    expect(control(world, "root")).toBe(true);
    expect(grants(world)).toEqual([0]);
  });

  it("uses the native separate slow, cripple and displacement protections", () => {
    const world = arena(), [self] = world.units;
    self.statuses.push(lasting("state", "slowImmune"), lasting("state", "crippleImmune"), lasting("state", "displacementImmune"));
    expect(control(world, "slow", 1, 0.3)).toBe(false);
    expect(control(world, "cripple", 1, 0.3)).toBe(false);
    expect(control(world, "airborne")).toBe(false);
    expect(grants(world)).toEqual([]);
  });

  it("ignores self control, a clone, and an unaffiliated non-champion source", () => {
    const world = arena(), [self] = world.units;
    expect(applyCC(world, self, self, "root", 1)).toBe(true);
    expect(petHit(world, summon(world, "clone"), self, [{ type: "cc", cc: "slow", duration: 1, strength: 0.4 }], false)).toBe(true);
    expect(grants(world)).toEqual([]);
    const monster = arena(equip(), { ...dummy(), targetClass: "monster" });
    expect(control(monster, "stun")).toBe(true);
    expect(grants(monster)).toEqual([]);
  });

  it("adds bonus resistance before bonus-only penetration and the next Aftershock snapshot", () => {
    const world = arena(equip(fighter({ base: { hp: 8000, armor: 100, mr: 50 } }), [8439, ID]));
    const [self, enemy] = world.units;
    enemy.statuses.push(lasting("stat", "bonusArmorPen", 0.5));
    expect(control(world, "root")).toBe(true);
    expect(strike(world)).toBeCloseTo(110 * 100 / 205, 11);
    expect(applyCC(world, self, enemy, "stun", 1)).toBe(true);
    expect(resistance(self)).toEqual([62.5, 62.5]);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8451])).toThrow(/same path row/);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8453])).toThrow(/same path row/);
  });

  it("observes Nocturne's actual opening Paranoia control", () => {
    const world = arena(equip(), kit("Nocturne").spec), [self, nocturne] = world.units;
    const ult = nocturne.spec.abilities.find(spell => spell.key === "R")!;
    expect(canCast(world, nocturne, ult)).toBe(true);
    startCast(world, nocturne, ult);
    expect(self.statuses.find(status => status.key === "nearsight")?.endTick).toBe(180);
    expect(resistance(self)).toEqual([10, 10]);
    expect(grants(world)).toEqual([0]);
  });

  it("follows Zyra's real Vine Lasher slow through its replacement and early end", () => {
    const world = arena(equip(), kit("Zyra").spec), [self, zyra] = world.units;
    self.x = 1500;
    zyra.x = 0;
    const cast = (key: string, distance?: number) => completeCast(world, zyra, zyra.spec.abilities.find(spell => spell.key === key)!,
      world.tick, distance === undefined ? undefined : { direction: 1, distance });
    cast("W", 350);
    cast("E");
    reach(world, 36);
    const plant = world.pets.find(pet => pet.spec.kind === "zyra-lasher");
    expect(plant?.spec.attack).toBeDefined();
    self.x = plant!.x + 200;
    expect(grants(world)).toEqual([]);
    expect(petHit(world, plant!, self, plant!.spec.attack!.effects, true)).toBe(true);
    expect(self.statuses.find(status => status.memoKey === "zyra-vine-slow")).toMatchObject({ kind: "cc", hostileChampionControl: true });
    expect(resistance(self)).toEqual([10, 10]);
    destroyPet(world, plant!);
    reach(world, 37);
    expect(self.statuses.some(status => status.memoKey === "zyra-vine-slow")).toBe(false);
    reach(world, 95);
    expect(strike(world)).toBeCloseTo(100, 11);
    reach(world, 96);
    expect(strike(world)).toBe(110);
  });
});

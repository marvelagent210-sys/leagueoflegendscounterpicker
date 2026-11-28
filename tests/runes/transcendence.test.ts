import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { cooldownAfterHaste } from "../../engine/rules/timing";
import { toTicks } from "../../engine/rules/time";
import { releaseCooldowns, startCast } from "../../engine/sim/actions";
import { beginDeathDefied, beginResurrection, dealDamage, hookContext, notifyKill } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { petCombatHit } from "../../engine/sim/petCombat";
import { damagePet, spawnPet } from "../../engine/sim/pets";
import { createWorld } from "../../engine/sim/simulate";
import type { AbilitySpec, FighterSpec, PetSpec } from "../../engine/sim/spec";
import { cloneWorld, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import type { RuneEquipOptions } from "../../runes/equipOptions";
import { kit } from "../kits/helpers";
import { ticksOf } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

const ID = 8210;
const Q = ability({ key: "Q", delivery: { kind: "self" } });
const W = ability({ key: "W", slot: "W", staticCooldown: true, delivery: { kind: "self" } });
const R = ability({ key: "R", slot: "R", delivery: { kind: "self" } });
const petSpec: PetSpec = { kind: "fixture", name: "Fixture", duration: 20, hp: 100, armor: 0, mr: 0, radius: 35, moveSpeed: 0 };

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});

const dummy = () => fighter({ abilities: [Q, W, R] });
const equip = (spec = dummy(), ids = [ID], options?: RuneEquipOptions) => equipRuneEffects(spec, ids, catalog, rules, options).spec;
const arena = (self = equip(), enemy = dummy()) => createWorld({
  fighters: [self, enemy], distance: 200, modes: ["idle", "idle"], settings: { log: true },
});
const kill = (world: World, side: 0 | 1 = 0) => dealDamage(world, world.units[side], world.units[side === 0 ? 1 : 0], 50_000, "true");
const refunds = (world: World, side: 0 | 1 = 0) => ticksOf(world.log, side, "Transcendence reduces");
const cooldownTicks = (seconds: number, haste: number) => toTicks(cooldownAfterHaste(seconds, haste));

describe("Transcendence global haste", () => {
  it("installs one permanent grant before the champion's setup", () => {
    const fighterSpec = fighter({ hooks: { onStart(ctx) { ctx.memory.openingHaste = derive(ctx.self).abilityHaste; } } });
    const world = arena(equip(fighterSpec)), [self, enemy] = world.units;
    expect(self.memory.openingHaste).toBe(10);
    expect(derive(self).abilityHaste).toBe(10);
    self.spec.hooks?.onStart?.(hookContext(world, self));
    expect(self.statuses.filter(status => status.ability === "Transcendence")).toEqual([
      expect.objectContaining({ key: "abilityHaste", value: 10, endTick: Infinity, persistThroughDeath: true }),
    ]);
    expect(derive(enemy).abilityHaste).toBe(0);
  });

  it("combines with native basic and ultimate haste for real casts", () => {
    const spec = { ...dummy(), bonus: { abilityHaste: 5, ultimateAbilityHaste: 20 } };
    const world = arena(equip(spec, [ID, 9105], { legendPoints: 1000 })), [self] = world.units;
    expect(derive(self)).toMatchObject({ abilityHaste: 15, basicAbilityHaste: 15, ultimateAbilityHaste: 20 });
    startCast(world, self, Q);
    startCast(world, self, W);
    startCast(world, self, R);
    expect(self.cooldownReady).toEqual({ Q: cooldownTicks(10, 30), W: toTicks(10), R: cooldownTicks(10, 35) });
  });

  it("shares its Sorcery row with Absolute Focus", () => {
    expect(validateCombatRuneSelection(catalog, [8237, ID])).toEqual([ID, 8237]);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8233])).toThrow(/same path row/);
  });
});

describe("Transcendence native cooldown refunds", () => {
  it("cuts the remaining time once on a champion kill, including a finite static basic timer", () => {
    const world = arena(), [self, enemy] = world.units;
    for (const spell of [Q, W, R]) startCast(world, self, spell);
    world.tick = 40;
    const qLeft = cooldownTicks(10, 10) - world.tick;
    kill(world);
    expect(self.cooldownReady).toEqual({
      Q: cooldownTicks(10, 10) - Math.round(0.2 * qLeft), W: 248, R: cooldownTicks(10, 10),
    });
    expect(refunds(world)).toEqual([40]);
    notifyKill(world, self, enemy);
    expect(refunds(world)).toEqual([40]);
    expect(self.cooldownReady.W).toBe(248);
  });

  it.each([[1, 1], [2, 2], [3, 2], [13, 10]])("rounds %s remaining ticks to %s", (before, after) => {
    const world = arena(), [self] = world.units;
    world.tick = 22;
    self.cooldownReady.Q = world.tick + before;
    kill(world);
    expect(self.cooldownReady.Q).toBe(world.tick + after);
    expect(refunds(world)).toEqual(before === after ? [] : [22]);
  });

  it("keeps ready, held, passive and unqualified clocks out of the cut", () => {
    const held = ability({
      key: "E", slot: "E", cooldownAfter: "empower", delivery: { kind: "self" },
      onSelf: [{ type: "empower", attacks: 1, window: 4, onHit: [] }],
    });
    const passive = ability({ key: "passive", slot: "I", delivery: { kind: "self" } });
    const world = arena(equip(fighter({ abilities: [Q, W, R, held, passive] }))), [self] = world.units;
    startCast(world, self, held);
    expect(self.cooldownReady.E).toBe(Infinity);
    world.tick = 30;
    Object.assign(self.cooldownReady, { Q: 29, W: 30, passive: 200, unknown: 170 });
    kill(world);
    expect(self.cooldownReady).toEqual({ E: Infinity, Q: 29, W: 30, passive: 200, unknown: 170 });
    expect(self.pendingRefunds).toEqual({});
    expect(refunds(world)).toEqual([]);
    self.statuses = self.statuses.filter(status => status.kind !== "empower");
    releaseCooldowns(world, self);
    expect(self.cooldownReady.E).toBe(30 + cooldownTicks(10, 10));
  });

  it("applies haste to ordinary charge recovery and cuts the separate cast lock only", () => {
    const charged = ability({ key: "Q", cooldown: 1, charges: { max: 2, recharge: 8 }, delivery: { kind: "self" } });
    const world = arena(equip(fighter({ abilities: [charged] }))), [self] = world.units;
    startCast(world, self, charged);
    world.tick = 5;
    const locked = cooldownTicks(1, 10);
    expect(self.charges.Q).toEqual({ count: 1, nextTick: cooldownTicks(8, 10) });
    kill(world);
    expect(self.cooldownReady.Q).toBe(locked - Math.round((locked - 5) * 0.2));
    expect(self.charges.Q).toEqual({ count: 1, nextTick: cooldownTicks(8, 10) });
  });

  it("tracks the initiating basic timer through form changes and isolates branch writes", () => {
    const firstQ = ability({ key: "initialQ", cooldownKey: "shared", delivery: { kind: "self" } });
    const laterR = ability({ key: "laterR", slot: "R", cooldownKey: "shared", delivery: { kind: "self" } });
    const first = { ...fighter({ abilities: [firstQ] }), form: "first" } as FighterSpec;
    const second = { ...fighter({ abilities: [laterR] }), form: "second" } as FighterSpec;
    first.forms = second.forms = { first, second };
    const original = arena(equip(first));
    startCast(original, original.units[0], firstQ);
    const world = cloneWorld(original), [self] = world.units;
    setForm(world, self, "second");
    world.tick = 20;
    kill(world);
    const ready = cooldownTicks(10, 10);
    expect(self.cooldownReady.shared).toBe(ready - Math.round((ready - 20) * 0.2));
    expect(original.units[0].cooldownReady.shared).toBe(ready);
    expect(refunds(original)).toEqual([]);
  });

  it("uses Udyr’s basic R classification and retains his separate Awakening clock", () => {
    const world = arena(equip(kit("Udyr").spec)), [self] = world.units;
    const stance = self.spec.abilities.find(spell => spell.key === "R")!;
    startCast(world, self, stance);
    const ready = self.cooldownReady.R!;
    expect(ready).toBeGreaterThan(20);
    self.memory.awakenReady = 500;
    world.tick = 20;
    kill(world);
    expect(self.cooldownReady.R).toBe(ready - Math.round((ready - 20) * 0.2));
    expect(self.memory.awakenReady).toBe(500);
  });

  it("follows the kit onKill handler and precedes later lethal-hit effects", () => {
    const custom = fighter({
      abilities: [Q], hooks: { onKill(ctx) { ctx.apply({ type: "refund", ability: "Q", fraction: 0.7 }, true); } },
    });
    const world = arena(equip(custom));
    const yi = arena(equip(kit("MasterYi").spec));
    for (const scene of [world, yi]) {
      scene.tick = 20;
      scene.units[0].cooldownReady.Q = 31;
      kill(scene);
      expect(refunds(scene)).toEqual([20]);
    }
    expect(world.units[0].cooldownReady.Q).toBe(22);
    expect(yi.units[0].cooldownReady.Q).toBe(23);
  });
});

describe("Transcendence native kill credit", () => {
  it("credits the owner via a combat summon on either side", () => {
    const world = arena(dummy(), equip()), [enemy, self] = world.units;
    self.cooldownReady.Q = 200;
    enemy.cooldownReady.Q = 200;
    world.tick = 20;
    const pet = spawnPet(world, self, petSpec, self.x);
    petCombatHit(world, pet, enemy, [{ type: "damage", damageType: "true", amount: { base: 50_000 } }], false);
    expect(self.cooldownReady.Q).toBe(164);
    expect(enemy.cooldownReady.Q).toBe(200);
    expect(refunds(world, 1)).toEqual([20]);
  });

  it("requires a native enemy champion-body credit beyond resurrection entry", () => {
    const protectedBody = fighter({ hooks: { onLethal(ctx) { return beginResurrection(ctx.world, ctx.self, { duration: 6 }); } } });
    const world = arena(equip(), protectedBody), [self, enemy] = world.units;
    self.cooldownReady.Q = 300;
    world.tick = 10;
    self.spec.hooks?.onKill?.({ ...hookContext(world, self), victim: enemy });
    kill(world);
    expect(enemy.resurrection).toBeDefined();
    expect(self.cooldownReady.Q).toBe(300);
    expect(refunds(world)).toEqual([]);
    kill(world);
    expect(self.cooldownReady.Q).toBe(242);
    expect(refunds(world)).toEqual([10]);
  });

  it("counts a native death-defied champion entry exactly once", () => {
    const fallen = fighter({ hooks: { onLethal(ctx) { return beginDeathDefied(ctx.world, ctx.self, { duration: 3 }); } } });
    const world = arena(equip(), fallen), [self, enemy] = world.units;
    self.cooldownReady.Q = 300;
    kill(world);
    expect(enemy.fallen).toBe(true);
    expect(self.cooldownReady.Q).toBe(240);
    notifyKill(world, self, enemy);
    expect(self.cooldownReady.Q).toBe(240);
    expect(refunds(world)).toEqual([0]);
  });

  it("excludes pet-shaped champions and clone bodies from the takedown", () => {
    const world = arena(), [self, enemy] = world.units;
    self.cooldownReady.Q = 200;
    const pet = spawnPet(world, enemy, { ...petSpec, targetClass: "champion" }, enemy.x);
    damagePet(world, self, pet, 50_000, "true", false);
    expect(self.cooldownReady.Q).toBe(200);
    const clone = arena(equip(), { ...dummy(), unitClass: "clone" });
    clone.units[0].cooldownReady.Q = 200;
    kill(clone);
    expect(clone.units[0].cooldownReady.Q).toBe(200);
    expect(refunds(clone)).toEqual([]);
  });
});

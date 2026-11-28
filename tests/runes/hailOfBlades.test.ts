import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { attackTiming, canStartAttack, cancelOutOfRange, startAttack, startCast } from "../../engine/sim/actions";
import { derive } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});
const speeds = { base: 1, ratio: 1, bonus: 0 };
const stock = () => fighter({ base: { attackSpeed: speeds } });
const target = () => fighter({ base: { hp: 10000, armor: 0 } });
const choose = (spec: FighterSpec) => equipRuneEffects(spec, [9923], catalog, rules).spec;
const arena = (spec = stock(), distance = 0, enemy = target()) =>
  createWorld({ fighters: [choose(spec), enemy], distance, modes: ["idle", "idle"], settings: { maxSeconds: 30, log: true } });
const dealt = (world: World) => world.log.filter(entry => entry.text.startsWith("Hail of Blades deals"));
const boosts = (world: World) => derive(world.units[0]).bonusAttackSpeed;
const until = (world: World, tick: number) => {
  while (world.tick < tick) step(world, [idle, idle]);
};
function attack(world: World): number {
  const self = world.units[0];
  until(world, self.attackReadyTick);
  expect(canStartAttack(world, self)).toBe(true);
  startAttack(world, self);
  if (self.action?.kind !== "windup") throw new Error("Expected an ordinary windup");
  const launch = self.action.launchTick;
  until(world, launch + 1);
  return launch;
}

describe("Hail of Blades native attacks", () => {
  it.each([[false, 0.9], [true, 0.6]])("changes the triggering windup and repeat timer with ranged=%s", (ranged, speed) => {
    const spec = { ...stock(), attack: { ...stock().attack, ranged } };
    const world = arena(spec), self = world.units[0];
    const original = attackTiming(self);
    startAttack(world, self);
    expect(boosts(world)).toBeCloseTo(speed, 10);
    expect(self.action).toMatchObject({ kind: "windup", launchTick: attackTiming(self).windup });
    expect(self.attackReadyTick).toBe(attackTiming(self).total);
    expect(self.attackReadyTick).toBeLessThan(original.total);
  });

  it("deals separate true damage from bonus AD and AP without adding life steal", () => {
    const world = arena(fighter({ base: { attackSpeed: speeds }, bonus: { ad: 50, ap: 40 } }));
    world.units[0].hp = 1000;
    world.units[0].statuses.push(lasting("stat", "lifeSteal", 0.2));
    attack(world);
    expect(world.units[1].hp).toBeCloseTo(10000 - 150 - (376 / 17 + 0.12 * 50 + 0.1 * 40));
    expect(world.units[0].hp).toBeCloseTo(1030);
    expect(dealt(world).map(entry => entry.text)).toEqual(["Hail of Blades deals 32 true damage"]);
  });

  it("releases three empowered attacks and starts the ten-second cooldown at the last launch", () => {
    const world = arena();
    attack(world); attack(world);
    const last = attack(world);
    expect(dealt(world)).toHaveLength(3);
    expect(boosts(world)).toBe(0);
    attack(world);
    expect(dealt(world)).toHaveLength(3);
    until(world, last + 300);
    attack(world);
    expect(dealt(world)).toHaveLength(4);
  });

  it("removes the normal attack speed cap during the window", () => {
    const world = arena(fighter({ base: { attackSpeed: { ...speeds, bonus: 2 } } }));
    const self = world.units[0];
    startAttack(world, self);
    expect(derive(self).attackSpeed).toBeCloseTo(3.9);
  });

  it("lets an initial windup cancel and re-arm before gaining any attacks", () => {
    const world = arena(), [self, enemy] = world.units;
    startAttack(world, self);
    const at = enemy.x;
    enemy.x = 1000;
    cancelOutOfRange(world, self);
    expect(boosts(world)).toBe(0);
    expect(dealt(world)).toHaveLength(0);
    enemy.x = at;
    attack(world);
    expect(dealt(world)).toHaveLength(1);
    expect(boosts(world)).toBeCloseTo(0.9);
  });

  it("refreshes a cancelled active windup only once for the current stack", () => {
    const world = arena(), [self, enemy] = world.units;
    attack(world);
    until(world, self.attackReadyTick);
    const refresh = world.tick;
    const at = enemy.x;
    for (let i = 0; i < 2; i++) {
      startAttack(world, self);
      enemy.x = 1000;
      cancelOutOfRange(world, self);
      enemy.x = at;
      until(world, world.tick + 5);
    }
    attack(world);
    expect(dealt(world)).toHaveLength(2);
    until(world, refresh + 90);
    expect(boosts(world)).toBeCloseTo(0.9);
    until(world, refresh + 91);
    expect(boosts(world)).toBe(0);
  });

  it.each([false, true])("keeps a slow projectile's proc bound to its contact with dodge=%s", dodge => {
    const ranged = { ...stock(), attack: { ...stock().attack, range: 600, ranged: true, missileSpeed: 100, projectile: true } };
    const world = arena(ranged, 500);
    const launch = attack(world);
    if (dodge) world.units[1].statuses.push(lasting("state", "dodgeAttacks", 1, { endTick: 300 }));
    until(world, launch + 91);
    expect(boosts(world)).toBe(0);
    expect(dealt(world)).toHaveLength(0);
    until(world, launch + 220);
    expect(dealt(world)).toHaveLength(dodge ? 0 : 1);
  });

  it.each(["blind", "blockAttacks"] as const)("spends the launch but preserves %s at contact", defense => {
    const world = arena(), [self, enemy] = world.units;
    if (defense === "blind") self.statuses.push(lasting("cc", defense));
    else enemy.statuses.push(lasting("state", defense));
    attack(world); attack(world); attack(world);
    expect(dealt(world)).toHaveLength(0);
    expect(boosts(world)).toBe(0);
  });

  it("does not turn a kit-suppressed windup into a new default attack", () => {
    const world = arena(fighter({ hooks: { onAttackLaunch: () => false } }));
    attack(world);
    expect(dealt(world)).toHaveLength(0);
    expect(boosts(world)).toBe(0);
  });

  it("does not accelerate a basic attack aimed at a non-champion body", () => {
    const world = arena(stock(), 0, { ...target(), targetClass: "other" });
    attack(world);
    expect(dealt(world)).toHaveLength(0);
    expect(boosts(world)).toBe(0);
  });
});

describe("Hail of Blades cast and kit exceptions", () => {
  it("uses the real Garen Q reset", () => {
    const world = arena(kit("Garen").spec);
    attack(world);
    const self = world.units[0], q = self.spec.abilities.find(entry => entry.key === "Q")!;
    startCast(world, self, q);
    expect(world.log.some(entry => entry.text === "Hail of Blades gains an extra attack")).toBe(true);
    attack(world); attack(world); attack(world);
    expect(dealt(world)).toHaveLength(4);
  });

  it("adds at most two attacks and never extends the deadline for an eligible reset", () => {
    const resetSpells = ["Q", "Q2", "Q3"].map(key => ability({ key, delivery: { kind: "self" }, onSelf: [{ type: "resetAttack" }] }));
    const spec = fighter({ id: "Shyvana", base: { attackSpeed: speeds }, abilities: resetSpells });
    const count = arena(spec);
    attack(count);
    for (const reset of resetSpells) startCast(count, count.units[0], reset);
    for (let i = 0; i < 5; i++) attack(count);
    expect(dealt(count)).toHaveLength(5);

    const timing = arena(spec), launch = attack(timing);
    until(timing, launch + 89);
    startCast(timing, timing.units[0], resetSpells[0]!);
    until(timing, launch + 91);
    expect(boosts(timing)).toBe(0);
  });

  it("grants a tagged Sett E and excludes an untagged Twisted Fate reset", () => {
    for (const [id, key, accepted] of [["Sett", "E", true], ["TwistedFate", "W-lock", false]] as const) {
      const world = arena(kit(id).spec);
      attack(world);
      const self = world.units[0], cast = self.spec.abilities.find(entry => entry.key === key)!;
      startCast(world, self, cast);
      until(world, world.tick + 60);
      expect(world.log.some(entry => entry.text === "Hail of Blades gains an extra attack")).toBe(accepted);
    }
  });

  it("keeps Jhin's firing rate and first projectile AD while converting later attack speed", () => {
    const spec = kit("Jhin").spec;
    const world = arena(spec, 400), self = world.units[0];
    const original = derive(self);
    const normal = createWorld({ fighters: [spec, target()], distance: 400, modes: ["idle", "idle"], settings: { log: true } });
    startAttack(normal, normal.units[0]);
    attack(world);
    const first = world.missiles.find(missile => missile.attack)?.attack;
    expect(first?.baseDamage?.amount.base).toBeCloseTo(original.ad);
    expect(derive(self).ad).toBeGreaterThan(original.ad);
    expect(derive(self).attackSpeed).toBe(original.attackSpeed);
    expect(self.attackReadyTick).toBe(normal.units[0].attackReadyTick);
    attack(world);
    const second = world.missiles.find(missile => missile.attack)?.attack;
    expect(second?.baseDamage?.amount.base).toBeGreaterThan(original.ad);
  });
});

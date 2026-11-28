import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startAttack, startCast } from "../../engine/sim/actions";
import { applyEffect, dealDamage, type DamageContext } from "../../engine/sim/combat";
import { petHit, spawnPet } from "../../engine/sim/pets";
import { derive } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { darkHarvestSoulsOption } from "../../pipeline/runes/effectOptions";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle } from "../sim/helpers";
import { fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});

const ID = 8128;
const dummy = (overrides: Partial<FighterSpec> = {}): FighterSpec => ({ ...fighter(), adaptiveType: "Physical", ...overrides });
const arena = (owner: FighterSpec = dummy(), darkHarvestSouls = 0, target = fighter({ base: { hp: 1000, armor: 0, mr: 0, hpRegen: 0 } })): World =>
  createWorld({
    fighters: [equipRuneEffects(owner, [ID], catalog, rules, { darkHarvestSouls }).spec, target],
    distance: 0, modes: ["idle", "idle"], settings: { log: true, maxSeconds: 38 },
  });
const hit = (world: World, amount = 2, context: DamageContext = { attack: true }): number =>
  dealDamage(world, world.units[0], world.units[1], amount, "true", context);
const impacts = (world: World) => world.log.filter(e => e.text.startsWith("Dark Harvest deals"));
const souls = (world: World) => world.log.filter(e => e.text === "Dark Harvest collects a Soul");
function through(world: World, tick: number): void {
  while (world.tick <= tick && !world.result) step(world, [idle, idle]);
}

describe("Dark Harvest through the native damage path", () => {
  it("takes the strict pre-hit threshold, including on the crossing hit", () => {
    const world = arena();
    const [self, target] = world.units;
    target.hp = 501;
    hit(world, 10);
    expect(impacts(world)).toHaveLength(0);
    target.hp = 500;
    hit(world, 2);
    expect(impacts(world)).toHaveLength(0);
    target.hp = 499;
    hit(world, 2);
    expect(impacts(world).map(e => e.text)).toEqual(["Dark Harvest deals 30 physical damage"]);
    expect(target.hp).toBe(467);
    expect(self.totals.damageDealt).toBe(44);
  });

  it("requires two mitigated damage, counts shields and rejects proc or protected packets", () => {
    const world = arena();
    const target = world.units[1];
    target.hp = 499;
    hit(world, 1.99);
    hit(world, 100, { observedDamageKind: "proc" });
    const state = { type: "state", state: "invulnerable", duration: 0.1 } as const;
    applyEffect(world, target, target, state, { scale: 1 });
    hit(world, 2);
    expect(impacts(world)).toHaveLength(0);
    through(world, 3);
    const shield = { type: "shield", amount: { base: 200 }, duration: 1 } as const;
    applyEffect(world, target, target, shield, { scale: 1 });
    const before = target.hp;
    expect(hit(world, 2)).toBe(0);
    expect(impacts(world).map(e => e.text)).toEqual(["Dark Harvest deals 30 physical damage (30 absorbed)"]);
    expect(target.hp).toBe(before);
  });

  it("samples both scalings and uses the champion's adaptive type when stats tie", () => {
    const world = arena(dummy({ bonus: { ad: 40, ap: 40 }, adaptiveType: "Magic" }), 4);
    world.units[1].hp = 499;
    hit(world, 2);
    expect(impacts(world).map(e => e.text)).toEqual(["Dark Harvest deals 80 magic damage"]);
  });

  it("collects at tick 53 and uses the additional Soul only when damage can proc again", () => {
    const world = arena();
    world.units[1].hp = 499;
    hit(world);
    through(world, 52);
    expect(souls(world)).toHaveLength(0);
    through(world, 53);
    expect(souls(world).map(e => e.tick)).toEqual([53]);
    through(world, 1048);
    hit(world);
    expect(impacts(world)).toHaveLength(1);
    through(world, 1049);
    hit(world);
    expect(impacts(world).map(e => [e.tick, e.text])).toEqual([
      [0, "Dark Harvest deals 30 physical damage"], [1050, "Dark Harvest deals 41 physical damage"],
    ]);
  });

  it("reduces a running cooldown when the separate proc itself earns real champion kill credit", () => {
    const world = arena();
    const [self, target] = world.units;
    target.hp = 15;
    hit(world);
    expect(target.deathNotified).toBe(true);
    expect(self.memory["rune:dark-harvest:ready"]).toBe(30);
    expect(self.memory["rune:dark-harvest:pending"]).toBe(53);
    expect(souls(world)).toHaveLength(0);
  });

  it("does not create a cooldown on an already lethal native hit with the rune ready", () => {
    const world = arena();
    const [self, target] = world.units;
    target.hp = 1;
    hit(world);
    expect(target.deathNotified).toBe(true);
    expect(self.memory["rune:dark-harvest:ready"]).toBeUndefined();
  });

  it("accepts owned pet damage while excluding pet victims and clone sources", () => {
    const world = arena(), [self, target] = world.units;
    const petSpec = { kind: "test", name: "Test pet", hp: 100, armor: 0, mr: 0, duration: 10, radius: 20, moveSpeed: 0 };
    const pet = spawnPet(world, self, petSpec, self.x);
    const clone = spawnPet(world, self, { ...petSpec, kind: "clone", unitClass: "clone" }, self.x);
    const enemyPet = spawnPet(world, target, petSpec, target.x);
    const packet = { type: "damage", damageType: "true", amount: { base: 10 }, observedDamageKind: "proc" } as const;
    target.hp = 499;
    expect(petHit(world, pet, enemyPet, [packet], false)).toBe(true);
    expect(petHit(world, clone, target, [packet], false)).toBe(true);
    expect(impacts(world)).toHaveLength(0);
    expect(petHit(world, pet, target, [packet], false)).toBe(true);
    expect(impacts(world)).toHaveLength(1);
  });

  it("accepts native Teemo Toxic Shot on-hit after the basic hit crosses the threshold", () => {
    const world = arena(kit("Teemo").spec);
    const [self, target] = world.units;
    target.hp = 501;
    startAttack(world, self);
    through(world, 30);
    expect(target.hp).toBeLessThan(500);
    expect(impacts(world)).toHaveLength(1);
  });

  it("accepts Teemo's later Toxic Shot poison through stored ability provenance", () => {
    const world = arena(kit("Teemo").spec);
    const [self, target] = world.units;
    startAttack(world, self);
    through(world, 25);
    expect(impacts(world)).toHaveLength(0);
    target.hp = derive(target).maxHp / 2 - 1;
    through(world, 80);
    const impact = impacts(world)[0];
    expect(impact).toBeDefined();
    expect(world.log.some(e => e.tick === impact!.tick && e.text.startsWith("attack deals "))).toBe(true);
  });

  it("accepts a positive Brand Blaze tick below the ordinary minimum", () => {
    const world = arena(kit("Brand").spec);
    const [self, target] = world.units;
    const q = self.spec.abilities.find(spell => spell.key === "Q")!;
    startCast(world, self, q);
    through(world, 25);
    expect(impacts(world)).toHaveLength(0);
    target.hp = 499;
    through(world, 55);
    const impact = impacts(world)[0];
    expect(impact).toBeDefined();
    expect(world.log.some(e => e.tick === impact!.tick && e.text === "Blaze deals 1 magic damage")).toBe(true);
  });

  it("requires explicit side-specific history and rejects malformed Soul counts", () => {
    const flag = "--enemy-dark-harvest-souls";
    expect(darkHarvestSoulsOption([flag, "0"], flag, [ID])).toBe(0);
    expect(() => darkHarvestSoulsOption([], flag, [ID])).toThrow(/requires/);
    expect(() => darkHarvestSoulsOption([flag, "1"], flag, [8112])).toThrow(/same side/);
    expect(() => darkHarvestSoulsOption([flag, "-1"], flag, [ID])).toThrow(/nonnegative/);
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules)).toThrow(/darkHarvestSouls/);
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules, { darkHarvestSouls: Number.MAX_SAFE_INTEGER })).toThrow(/damage range/);
    expect(() => equipRuneEffects(dummy(), [8112], catalog, rules, { darkHarvestSouls: 0 })).toThrow(/same fighter/);
  });
});

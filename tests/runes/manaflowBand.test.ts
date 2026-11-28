import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startAttack, startCast } from "../../engine/sim/actions";
import { applyCC, applyEffect, attackHit, dealDamage } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { petCombatHit } from "../../engine/sim/petCombat";
import { spawnPet } from "../../engine/sim/pets";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, FighterSpec, PetSpec } from "../../engine/sim/spec";
import { cloneWorld, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { manaflowHistoryOption } from "../../pipeline/runes/effectOptions";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting, ticksOf } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

const ID = 8226;
const FLAG = "--manaflow-history";
const Q = ability({
  key: "Q", cooldown: 0, delivery: { kind: "target", range: 800 }, flags: { spellShield: true },
  onHit: [{ type: "damage", damageType: "magic", amount: { base: 30 } }],
});
const petSpec: PetSpec = { kind: "fixture", name: "Fixture", duration: 30, hp: 100, armor: 0, mr: 0, radius: 35, moveSpeed: 0 };
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});

const dummy = (abilities: AbilitySpec[] = [Q]): FighterSpec => ({
  ...fighter({ base: { hp: 10000, mr: 0, armor: 0, resource: 400, resourceRegen: 0 }, abilities }),
  resourceType: "Mana",
});
const equip = (spec = dummy(), stacks = 0, timerSeconds = 0) =>
  equipRuneEffects(spec, [ID], catalog, rules, { manaflowHistory: { stacks, timerSeconds } }).spec;
const arena = (self = equip(), enemy = dummy()) => createWorld({
  fighters: [self, enemy], distance: 100, modes: ["idle", "idle"], settings: { maxSeconds: 35, log: true },
});
const cast = (world: World, spell = Q, side: 0 | 1 = 0) => startCast(world, world.units[side], spell);
const awards = (world: World, side: 0 | 1 = 0) => ticksOf(world.log, side, "Manaflow Band reaches");
const pulses = (world: World, side: 0 | 1 = 0) => ticksOf(world.log, side, "Manaflow Band restores");
function reach(world: World, tick: number): void {
  while (world.tick < tick && !world.result) step(world, [idle, idle]);
  expect(world.tick).toBe(tick);
}

describe("Manaflow Band starting history and mana pool", () => {
  it.each(["summoner:Ignite", "item:Stridebreaker"])("earns no stack from Item-class damage without a debuff (%s)", (key) => {
    const source = ability({ ...Q, key, slot: "other" });
    const world = arena(equip(dummy([Q, source])));
    cast(world, source);
    expect(world.units[1].hp).toBe(9970);
    expect(awards(world)).toEqual([]);
    cast(world);
    expect(awards(world)).toEqual([0]);
  });

  it("loads prior stacks before native setup and preserves an explicit mana start", () => {
    const selfSpec = { ...dummy(), resourceStart: 80, hooks: { onStart(ctx) { ctx.memory.openingCap = derive(ctx.self).maxResource; } } } satisfies FighterSpec;
    const world = arena(equip(selfSpec, 6, 2), equip(dummy(), 4, 0));
    const [self, enemy] = world.units;
    expect(self.memory.openingCap).toBe(550);
    expect(self.resource).toBe(80);
    expect(derive(enemy).maxResource).toBe(500);
    expect(enemy.resource).toBe(500);
    expect(awards(world)).toEqual([]);
  });

  it.each([[0, 25], [10, 25], [25, 25], [99, 99], [400, 400]])(
    "raises the cap and converts current mana %s to %s",
    (current, expected) => {
      const world = arena(), [self] = world.units;
      self.resource = current;
      cast(world);
      expect(derive(self).maxResource).toBe(425);
      expect(self.resource).toBe(expected);
      expect(awards(world)).toEqual([0]);
    },
  );

  it("keeps a raw 25 mana stack inside Ryze's native maximum-mana conversion", () => {
    const spec = { ...kit("Ryze").spec, bonus: { ap: 100 } };
    const world = arena(equip(spec)), [self, enemy] = world.units;
    const maximum = derive(self).maxResource;
    const multiplier = 1 + derive(self).ap * spec.statConversions!.apToManaPercent!;
    self.resource = 10;
    expect(applyCC(world, self, enemy, "root", 1)).toBe(true);
    expect(derive(self).maxResource).toBeCloseTo(maximum + 25 * multiplier, 11);
    expect(self.resource).toBe(25);
  });

  it("uses independent stack timers for both sides and exact fifteen-second rearming", () => {
    const world = arena(equip(dummy(), 0, 0.5), equip(dummy(), 2, 0));
    const [self, enemy] = world.units;
    cast(world);
    cast(world, Q, 1);
    expect(derive(self).maxResource).toBe(400);
    expect(derive(enemy).maxResource).toBe(475);
    reach(world, 14); cast(world);
    reach(world, 15); cast(world);
    reach(world, 464); cast(world);
    expect(awards(world)).toEqual([15]);
    reach(world, 465); cast(world);
    expect(awards(world)).toEqual([15, 465]);
    expect(awards(world, 1)).toEqual([0]);
  });
});

describe("Manaflow Band native damage and debuffs", () => {
  it("qualifies a native non-innate spell and skips ordinary attacks, innate packets and unbound damage", () => {
    const innate = { ...Q, key: "I", slot: "I" } as const;
    const world = arena(equip(dummy([Q, innate]))), [self, enemy] = world.units;
    attackHit(world, self, enemy, false, []);
    dealDamage(world, self, enemy, 30, "magic", { observedDamageKind: "spell", ability: "fixture" });
    cast(world, innate);
    expect(enemy.totals.damageTaken).toBe(160);
    expect(awards(world)).toEqual([]);
    cast(world);
    expect(awards(world)).toEqual([0]);
  });

  it("observes shield absorption and respects spell shields and invulnerability", () => {
    const world = arena(), [self, enemy] = world.units;
    enemy.statuses.push(lasting("state", "spellShield"));
    cast(world);
    enemy.statuses.push(lasting("state", "invulnerable"));
    cast(world);
    enemy.statuses = enemy.statuses.filter(status => status.key !== "invulnerable");
    expect(awards(world)).toEqual([]);
    enemy.statuses.push(lasting("shield", "fixture", 100));
    cast(world);
    expect(enemy.hp).toBe(10000);
    expect(enemy.totals.absorbed).toBe(30);
    expect(derive(self).maxResource).toBe(425);
  });

  it("observes accepted immobilization and positive slows with native protection", () => {
    const world = arena(), [self, enemy] = world.units;
    enemy.statuses.push(lasting("state", "slowImmune"));
    expect(applyCC(world, self, enemy, "slow", 1, 0.5)).toBe(false);
    enemy.statuses = [];
    expect(applyCC(world, self, enemy, "slow", 1, 0)).toBe(true);
    expect(applyCC(world, self, enemy, "cripple", 1, 0.5)).toBe(true);
    expect(awards(world)).toEqual([]);
    expect(applyCC(world, self, enemy, "root", 1)).toBe(true);
    reach(world, 450);
    expect(applyCC(world, self, enemy, "slow", 1, 0.3)).toBe(true);
    expect(awards(world)).toEqual([0, 450]);
  });

  it("uses native periodic and resistance-debuff application independently of contact damage", () => {
    const world = arena(), [self, enemy] = world.units;
    const dot = { type: "dot", damageType: "magic", total: { base: 24 }, duration: 2, interval: 1 } as const;
    applyEffect(world, self, enemy, { ...dot, total: { base: 0 } }, { scale: 1 });
    expect(awards(world)).toEqual([]);
    applyEffect(world, self, enemy, dot, { scale: 1 });
    expect(enemy.totals.damageTaken).toBe(0);
    expect(awards(world)).toEqual([0]);
    reach(world, 450);
    applyEffect(world, self, enemy, { type: "stat", stat: "mrReduction", amount: { base: 5 }, duration: 2 }, { scale: 1 });
    expect(awards(world)).toEqual([0, 450]);
  });

  it("waits for real resistance shred when a status requires active control", () => {
    const world = arena(), [self, enemy] = world.units;
    const shred = { type: "stat", stat: "mrReduction", amount: { base: 5 }, duration: 2 } as const;
    applyEffect(world, self, enemy, { ...shred, whileCC: "sleep" }, { scale: 1 });
    expect(awards(world)).toEqual([]);
    applyEffect(world, self, enemy, shred, { scale: 1 });
    expect(awards(world)).toEqual([0]);
  });

  it("retains its source class to qualify a later native poison pulse", () => {
    const poison = { ...Q, onHit: [{ type: "dot", damageType: "magic", total: { base: 40 }, duration: 2, interval: 0.5 }] } satisfies AbilitySpec;
    const world = arena(equip(dummy([poison]), 9, 0.5));
    cast(world, poison);
    reach(world, 15);
    expect(awards(world)).toEqual([]);
    reach(world, 16);
    expect(awards(world)).toEqual([15]);
  });

  it("credits Teemo's native Toxic Shot application through the poison path", () => {
    const world = arena(equip(kit("Teemo").spec)), [self, enemy] = world.units;
    startAttack(world, self);
    reach(world, 40);
    expect(enemy.statuses.some(status => status.kind === "dot")).toBe(true);
    expect(awards(world)).toHaveLength(1);
  });

  it("credits owned pet damage and excludes clone damage", () => {
    const world = arena(), [self, enemy] = world.units;
    const clone = spawnPet(world, self, { ...petSpec, unitClass: "clone", targetClass: "champion" }, self.x);
    const pet = spawnPet(world, self, petSpec, self.x);
    const effects = [{ type: "damage", damageType: "magic", amount: { base: 20 } }] as const;
    petCombatHit(world, clone, enemy, effects, false);
    expect(awards(world)).toEqual([]);
    petCombatHit(world, pet, enemy, effects, false);
    expect(awards(world)).toEqual([0]);
  });
});

describe("Manaflow Band capped recovery", () => {
  it("starts a five-second timer at the last stack and recomputes missing mana each pulse", () => {
    const world = arena(equip(dummy(), 9, 0)), [self] = world.units;
    self.resource = 100;
    cast(world);
    expect(derive(self).maxResource).toBe(650);
    reach(world, 150);
    expect(self.resource).toBe(100);
    reach(world, 151);
    expect(self.resource).toBe(105.5);
    reach(world, 301);
    expect(self.resource).toBeCloseTo(110.945, 11);
    expect(pulses(world)).toEqual([150, 300]);
    cast(world);
    expect(awards(world)).toEqual([0]);
  });

  it("rounds the declared recovery phase up in independent world branches", () => {
    const original = arena(equip({ ...dummy(), resourceStart: 100 }, 10, 0.31));
    const copy = cloneWorld(original);
    reach(copy, 10);
    expect(pulses(copy)).toEqual([]);
    reach(copy, 11);
    expect(pulses(copy)).toEqual([10]);
    expect(copy.units[0].resource).toBe(105.5);
    expect(original.units[0].resource).toBe(100);
    expect(pulses(original)).toEqual([]);
  });

  it("advances the recovery clock while a transformed body uses a different resource", () => {
    const main = { ...dummy(), form: "main", resourceStart: 100 } as FighterSpec;
    const energy = { ...dummy(), form: "energy", resourceType: "Energy" } as FighterSpec;
    main.forms = energy.forms = { main, energy };
    const world = arena(equip(main, 10, 0)), [self] = world.units;
    setForm(world, self, "energy");
    reach(world, 1);
    setForm(world, self, "main");
    reach(world, 150);
    expect(pulses(world)).toEqual([]);
    reach(world, 151);
    expect(pulses(world)).toEqual([150]);
  });
});

describe("Manaflow history input", () => {
  it("reads explicit history and requires its matching rune on the same side", () => {
    expect(manaflowHistoryOption([FLAG, "9, 0.5"], FLAG, [ID])).toEqual({ stacks: 9, timerSeconds: 0.5 });
    expect(() => manaflowHistoryOption([FLAG, "9,0"], FLAG, [8210])).toThrow(/on the same side/);
    expect(() => manaflowHistoryOption([FLAG, "9,-1"], FLAG, [ID])).toThrow(/starting stacks and timer seconds/);
    expect(() => equipRuneEffects(dummy(), [ID], catalog, rules)).toThrow(/requires declared starting stacks/);
    expect(() => equip(dummy(), 11, 0)).toThrow(/0 to 10/);
    expect(() => equip(dummy(), 5, 15.1)).toThrow(/0 to 15/);
    expect(() => equip(dummy(), 10, 5.1)).toThrow(/0 to 5/);
  });

  it("applies the sourced replacement for a champion without mana and rejects its obsolete history", () => {
    const spec = kit("Vladimir").spec;
    const equipped = equipRuneEffects(spec, [ID], catalog, rules);
    expect(equipped.selection).toEqual([8224]);
    expect(equipped.assumptions).toContain("Vladimir substitutes Axiom Arcanist for Manaflow Band.");
    expect(() => equip(spec)).toThrow(/replaced by Axiom Arcanist for Vladimir/);
  });
});

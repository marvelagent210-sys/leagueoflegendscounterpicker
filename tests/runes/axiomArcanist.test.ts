import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { restockCharges, startAttack, startCast } from "../../engine/sim/actions";
import { defaultBehavior, expectedDamage, perceive } from "../../engine/sim/behavior";
import { abilityHit, abilityHitPet, applyEffect, attackHit, dealDamage, hookContext, notifyKill } from "../../engine/sim/combat";
import { abilityOf, setForm } from "../../engine/sim/forms";
import { petEffects, spawnPet } from "../../engine/sim/pets";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, Effect, FighterSpec, PetSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, ticksOf } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

const ID = 8224;
const hit = { type: "damage", damageType: "true", amount: { base: 100 } } satisfies Effect;
const shield = { type: "shield", amount: { base: 100 }, duration: 4 } satisfies Effect;
const heal = { type: "heal", amount: { base: 100 } } satisfies Effect;
const single = ability({ key: "R", name: "Direct", slot: "R", roles: ["finisher"], delivery: { kind: "target", range: 500 }, onHit: [hit] });
const area = ability({ key: "R2", name: "Field", slot: "R", delivery: { kind: "line", range: 600, width: 100 }, onHit: [hit] });
const unknown = ability({ ...single, key: "R3", name: "Unclassified" });
const basic = ability({ ...single, key: "Q", slot: "Q" });
const petFixture: PetSpec = { kind: "fixture", name: "Fixture", duration: 30, hp: 1000, armor: 0, mr: 0, radius: 35, moveSpeed: 0, areaTaken: 0.5 };
const dummy = () => fighter({ base: { hp: 10000, armor: 0, mr: 0 } });
const source = (...abilities: AbilitySpec[]): FighterSpec => ({
  ...dummy(), abilities,
  sourceSpells: {
    Direct: { kind: "R", spellEffects: "spell" }, Field: { kind: "R", spellEffects: "aoedot" },
    Unclassified: { kind: "R", spellEffects: "special" }, "Innate mark": { kind: "I", spellEffects: "proc" },
  },
});

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});
const equip = (spec: FighterSpec, ids = [ID]) => equipRuneEffects(spec, ids, catalog, rules).spec;
const arena = (self: FighterSpec, enemy = dummy()) => createWorld({
  fighters: [self, enemy], distance: 100, modes: ["idle", "idle"], settings: { maxSeconds: 40, log: true },
});
const refunds = (world: World) => ticksOf(world.log, 0, "Axiom Arcanist reduces");
const kill = (world: World) => dealDamage(world, world.units[0], world.units[1], 20000, "true");
function landedDamage(spec: FighterSpec, key: string, effects?: Effect[]): number {
  const world = arena(spec), [self, enemy] = world.units;
  const spell = abilityOf(self, key)!;
  abilityHit(world, self, enemy, spell, effects ?? spell.onHit!);
  return enemy.totals.damageTaken;
}

describe("Axiom Arcanist native outputs", () => {
  it("scales true damage by the source category and leaves basic, innate and unclassified damage at their native amounts", () => {
    const world = arena(equip(source(single, area, basic, unknown))), [self, enemy] = world.units;
    for (const [spell, expected] of [[single, 112], [area, 108], [basic, 100], [unknown, 100]] as const) {
      const before = enemy.totals.damageTaken;
      abilityHit(world, self, enemy, spell, [hit]);
      expect(enemy.totals.damageTaken - before).toBeCloseTo(expected, 10);
    }
    abilityHit(world, self, enemy, area, [{ ...hit, label: "Innate mark" }]);
    attackHit(world, self, enemy, false, []);
    expect(enemy.totals.damageTaken).toBeCloseTo(620, 10);
  });

  it("applies the area rate once to a two-pulse DoT at expected hit share", () => {
    const world = arena(equip(source(area))), [self, enemy] = world.units;
    const dot = { type: "dot", damageType: "true", total: { base: 200 }, duration: 2, interval: 1 } satisfies Effect;
    abilityHit(world, self, enemy, area, [dot], 0.5);
    expect(enemy.statuses.find(status => status.dot)?.dot?.perHit).toBeCloseTo(54, 10);
    while (world.tick <= 60) step(world, [idle, idle]);
    expect(enemy.totals.damageTaken).toBeCloseTo(108, 10);
  });

  it("keeps source-qualified spell shields in the native contact path", () => {
    const world = arena(equip(source(single))), [self, enemy] = world.units;
    applyEffect(world, enemy, enemy, { type: "state", state: "spellShield", duration: 3 }, { scale: 1 });
    abilityHit(world, self, enemy, single, [hit]);
    expect(enemy.totals.damageTaken).toBe(0);
    expect(enemy.statuses.some(status => status.key === "spellShield")).toBe(false);
  });

  it("uses the amplified packet when deciding whether to cast a finisher", () => {
    const world = arena(equip(source(single))), [self, enemy] = world.units;
    enemy.hp = 107;
    expect(expectedDamage([hit], self, enemy, true, single)).toBeCloseTo(112, 10);
    expect(defaultBehavior({ ...perceive(world, 0), mode: "fight" })).toEqual({ kind: "cast", ability: "R" });
  });

  it("composes ultimate shielding with Revitalize and keeps ordinary self-healing at its Revitalize-adjusted value", () => {
    const world = arena(equip(source(area), [ID, 8453])), [self] = world.units;
    self.hp = 6000;
    applyEffect(world, self, self, shield, { scale: 1, ability: area });
    expect(self.statuses.find(status => status.kind === "shield")?.value).toBeCloseTo(117.6, 10);
    applyEffect(world, self, self, heal, { scale: 1, ability: area });
    expect(self.hp).toBeCloseTo(6105, 10);
  });

  it("amplifies explicit ultimate effects delivered to pets while preserving their area resistance", () => {
    const world = arena(equip(source(area))), [self, enemy] = world.units;
    const enemyPet = spawnPet(world, enemy, petFixture, enemy.x);
    abilityHitPet(world, self, enemyPet, area, [hit], "area");
    expect(enemyPet.hp).toBeCloseTo(946, 10);
    const allyPet = spawnPet(world, self, petFixture, self.x);
    allyPet.hp = 500;
    petEffects(world, self, allyPet, [heal, shield], "singleTarget", area.key);
    expect(allyPet.hp).toBeCloseTo(612, 10);
    expect(allyPet.statuses?.find(status => status.kind === "shield")?.value).toBeCloseTo(112, 10);
  });

  it("identifies a native unlabelled area contact on an enemy pet as ultimate damage", () => {
    const aura = { ...area, delivery: { kind: "aura" as const, radius: 300 } };
    const world = arena(equip(source(aura))), [self, enemy] = world.units;
    const pet = spawnPet(world, enemy, petFixture, enemy.x);
    startCast(world, self, aura);
    expect(pet.hp).toBeCloseTo(946, 10);
  });

  it.each([["Garen", "R", 1.12], ["Lux", "R", 1.08], ["Riven", "R2", 1.08],
    ["Annie", "R", 1.08], ["Graves", "R", 1.08],
    ["Blitzcrank", "R-passive", 1.12], ["Malzahar", "RP", 1.12], ["Malzahar", "RPOOL", 1.08],
    ["Udyr", "R2", 1.08], ["Karma", "RQ-impact", 1.08], ["Karma", "RQ-field", 1.08]] as const)(
    "%s %s uses its source-backed packet class",
    (id, key, ratio) => {
      const spec = kit(id).spec;
      const packet = abilityOf(arena(spec).units[0], key)?.onHit?.find(effect => effect.type === "damage");
      // Some reviewed spells route contact through kit-owned missile delivery.
      // The test resolves the underlying attributed packet with the same native entry point.
      const override = packet ? [packet] : [hit];
      const baseline = landedDamage(spec, key, override);
      expect(baseline).toBeGreaterThan(0);
      expect(landedDamage(equip(spec), key, override)).toBeCloseTo(baseline * ratio, 9);
    },
  );

  it("amplifies Twitch's piercing attack bolt and preserves the ordinary attack and innate poison", () => {
    function opening(spec: FighterSpec, withUltimate: boolean) {
      const world = arena(spec), [self, enemy] = world.units;
      if (withUltimate) startCast(world, self, abilityOf(self, "R")!);
      while (world.tick < 10) step(world, [idle, idle]);
      startAttack(world, self);
      while (enemy.totals.damageTaken === 0 && world.tick < 60) step(world, [idle, idle]);
      const hit = enemy.totals.damageTaken;
      while (world.tick < 90) step(world, [idle, idle]);
      return { hit, poison: enemy.totals.damageTaken - hit };
    }
    const spec = kit("Twitch").spec, equipped = equip(spec);
    expect(opening(equipped, false)).toEqual(opening(spec, false));
    const baseline = opening(spec, true), amplified = opening(equipped, true);
    expect(baseline.hit).toBeGreaterThan(0);
    expect(baseline.poison).toBeGreaterThan(0);
    expect(amplified.hit).toBeCloseTo(1.08 * baseline.hit, 9);
    expect(amplified.poison).toBeCloseTo(baseline.poison, 9);
  });

  it("scales both impact and delayed rupture through Karma's real empowered projectile", () => {
    function soulflare(spec: FighterSpec) {
      const world = arena(spec), [self, enemy] = world.units;
      startCast(world, self, abilityOf(self, "R")!);
      while (world.tick < 10) step(world, [idle, idle]);
      startCast(world, self, abilityOf(self, "RQ")!);
      while (world.tick < 40) step(world, [idle, idle]);
      const impact = enemy.totals.damageTaken;
      while (world.tick < 100) step(world, [idle, idle]);
      return [impact, enemy.totals.damageTaken - impact];
    }
    const spec = kit("Karma").spec;
    const baseline = soulflare(spec), enhanced = soulflare(equip(spec));
    for (const [index, expected] of baseline.entries()) {
      expect(expected).toBeGreaterThan(0);
      expect(enhanced[index]).toBeCloseTo(expected * 1.08, 9);
    }
  });

  it("amplifies Maximum Dosage regeneration without affecting its opening health grant or ordinary regen", () => {
    function dosage(spec: FighterSpec) {
      const world = arena(spec), [self] = world.units;
      world.tick = 1;
      self.hp = 400;
      startCast(world, self, abilityOf(self, "R")!);
      expect(self.memory.dosageAt).toBe(1);
      const opening = self.hp;
      world.tick = 16;
      self.spec.hooks?.onTick?.(hookContext(world, self));
      expect(self.totals.healing).toBe(0);
      return { opening, pulse: self.hp - opening };
    }
    const spec = kit("DrMundo").spec;
    const baseline = dosage(spec), enhanced = dosage(equip(spec));
    expect(enhanced.opening).toBe(baseline.opening);
    expect(baseline.pulse).toBeGreaterThan(0);
    expect(enhanced.pulse).toBeCloseTo(1.12 * baseline.pulse, 10);
  });
});

describe("Axiom Arcanist takedowns and substitutions", () => {
  it("reduces remaining ultimate time once and preserves the basic timer, held state and recast window", () => {
    const world = arena(equip(source(single, area, unknown, basic))), [self, enemy] = world.units;
    world.tick = 100;
    self.cooldownReady = { R: 300, R2: Infinity, R3: 100, Q: 300 };
    self.cooldownHeld.R2 = "R2";
    self.chains.R = { stage: 1, castTick: 30, until: 170 };
    kill(world);
    notifyKill(world, self, enemy);
    expect(self.cooldownReady).toEqual({ R: 286, R2: Infinity, R3: 100, Q: 300 });
    expect(self.pendingRefunds).toEqual({});
    expect(self.chains.R).toEqual({ stage: 1, castTick: 30, until: 170 });
    expect(refunds(world)).toEqual([100]);
  });

  it("cuts an incomplete ultimate recharge while preserving its intercast timer and next full recharge", () => {
    const charge = { ...single, charges: { max: 3, recharge: 10 } };
    const world = arena(equip(source(charge))), [self] = world.units;
    world.tick = 100;
    self.cooldownReady.R = 130;
    self.chargeSources.R = charge;
    self.charges.R = { count: 1, nextTick: 300 };
    kill(world);
    expect(self.charges.R).toEqual({ count: 1, nextTick: 286 });
    expect(self.cooldownReady.R).toBe(130);
    world.tick = 286;
    restockCharges(world, self);
    expect(self.charges.R).toEqual({ count: 2, nextTick: 586 });
  });

  it("ignores pets, clone bodies and Sion's Glory in Death", () => {
    const world = arena(equip(source(single)), { ...dummy(), unitClass: "clone" }), [self, clone] = world.units;
    self.cooldownReady.R = 300;
    const pet = spawnPet(world, clone, petFixture, clone.x);
    notifyKill(world, self, pet);
    kill(world);
    expect(self.cooldownReady.R).toBe(300);
    expect(refunds(world)).toEqual([]);
    const reanimated = arena(equip(kit("Sion").spec)), [sion] = reanimated.units;
    sion.cooldownSources.R = abilityOf(sion, "R")!;
    sion.cooldownReady.R = 300;
    setForm(reanimated, sion, "Glory in Death");
    kill(reanimated);
    expect(sion.cooldownReady.R).toBe(300);
  });

  it.each(["Elise", "Jayce", "Nidalee", "Zoe"])("reports %s's exact Nimbus Cloak replacement", id => {
    expect(() => equip(kit(id).spec)).toThrow(/Axiom Arcanist is replaced by Nimbus Cloak/);
  });

  it("rejects the two choices in the same Sorcery row before resolving the champion's substitution", () => {
    expect(() => equip(kit("Vladimir").spec, [ID, 8226])).toThrow(/same path row/);
  });
});

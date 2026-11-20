import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { canCast, startCast } from "../../engine/sim/actions";
import { applyCC, applyEffect, attackHit, dealDamage, heal, hookContext } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { grantPermanentBonusHealth } from "../../engine/sim/healthGain";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { cloneWorld, type Unit, type World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting } from "../sim/helpers";
import { fighter } from "../sim/kits";

const ID = 8453;
const HEAL_LOW = 1.155;
const SHIELD_LOW = 1.16025;
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});

const dummy = (): FighterSpec => ({ ...fighter({ base: { armor: 0, mr: 0 } }), adaptiveType: "Physical" });
const equip = (spec = dummy(), selection = [ID]) => equipRuneEffects(spec, selection, catalog, rules).spec;
const arena = (self = equip(), hp: [number, number] = [0.3, 0.3], target = dummy(), distance = 0) =>
  createWorld({ fighters: [self, target], distance, modes: ["idle", "idle"], hp, settings: { maxSeconds: 30, log: true } });
const shield = (unit: Unit, key = "shield") => unit.statuses.find(status => status.kind === "shield" && status.key === key);
const grantHeal = (world: World, source: Unit, target = source) =>
  applyEffect(world, source, target, { type: "heal", amount: { base: 100 } }, { scale: 1 });
const grantShield = (world: World, source: Unit, target = source, shieldType: "normal" | "magic" = "normal") =>
  applyEffect(world, source, target, { type: "shield", amount: { base: 100 }, duration: 5, shieldType }, { scale: 1 });
function reach(world: World, tick: number): void {
  while (world.tick < tick && !world.result) step(world, [idle, idle]);
  expect(world.tick).toBe(tick);
}
function cast(world: World, key: string): void {
  const [self] = world.units;
  const ability = self.spec.abilities.find(ability => ability.key === key);
  if (!ability) throw new Error(`Missing native ability ${key}`);
  expect(canCast(world, self, ability)).toBe(true);
  startCast(world, self, ability);
}
function champion(id: string, options?: Record<string, number>): FighterSpec {
  const spec = kit(id, options).spec;
  return { ...spec, base: { ...spec.base, hpRegen: 0 } };
}

describe("Revitalize on native health effects", () => {
  it.each([[0.5, 105, 105, 100], [0.4, 105, 105, 100], [0.39999, 115.5, 116.025, 110]])(
    "uses distinct healing, shielding and life-steal formulas at %s starting health", (hp, healing, shielding, vamp) => {
      const world = arena(equip(), [hp, 1]), [self, target] = world.units;
      grantShield(world, self);
      expect(shield(self)?.value).toBeCloseTo(shielding, 11);
      grantHeal(world, self);
      expect(self.totals.healing).toBeCloseTo(healing, 11);
      self.hp = derive(self).maxHp * hp;
      self.statuses.push(lasting("stat", "lifeSteal", 0.5));
      dealDamage(world, self, target, 200, "true", { attack: true });
      expect(self.totals.healing).toBeCloseTo(healing + vamp, 11);
    },
  );

  it.each([
    [true, false, 0.5, 1.05, 1.05],
    [false, true, 0.4, 1, 1],
    [true, false, 0.3, HEAL_LOW, SHIELD_LOW],
    [false, true, 0.3, 1.1, 1.1],
    [true, true, 0.3, HEAL_LOW * 1.1, SHIELD_LOW * 1.1],
  ])("uses the actual recipient's health for outgoing and incoming effects (%s/%s/%s)",
    (outgoing, incoming, hp, healing, shielding) => {
      const world = arena(outgoing ? equip() : dummy(), [0.8, hp], incoming ? equip() : dummy());
      const [source, target] = world.units;
      grantShield(world, source, target);
      grantHeal(world, source, target);
      expect(shield(target)?.value).toBeCloseTo(100 * shielding, 11);
      expect(target.totals.healing).toBeCloseTo(100 * healing, 11);
      expect(source.totals.healing).toBe(0);
    });

  it("applies Grievous Wounds and received healing after the rune before capping the actual heal", () => {
    const world = arena(), [self] = world.units;
    self.statuses.push(lasting("grievousWounds", "test"), lasting("stat", "healingIncrease", 0.25));
    grantHeal(world, self);
    expect(self.totals.healing).toBeCloseTo(100 * HEAL_LOW * 1.25 * 0.6, 11);
    self.hp = derive(self).maxHp - 1;
    grantHeal(world, self);
    expect(self.hp).toBe(derive(self).maxHp);
    expect(self.totals.healing).toBeCloseTo(100 * HEAL_LOW * 1.25 * 0.6 + 1, 11);
  });

  it("retains native regeneration, direct bonus health and zero-health behavior", () => {
    const world = arena(), [self] = world.units;
    heal(world, self, 100, true);
    expect(self.hp).toBe(700);
    expect(self.totals.healing).toBe(0);
    grantPermanentBonusHealth(hookContext(world, self), 100, "test", "test");
    expect(self.hp).toBe(800);
    expect(derive(self).maxHp).toBe(2100);
    self.hp = 0;
    grantHeal(world, self);
    expect(self.hp).toBe(0);
  });

  it("lets an amplified typed shield absorb only its matching damage", () => {
    const world = arena(), [self, enemy] = world.units;
    grantShield(world, self, self, "magic");
    dealDamage(world, enemy, self, 50, "physical");
    expect(self.hp).toBe(550);
    expect(shield(self)?.value).toBeCloseTo(100 * SHIELD_LOW, 11);
    dealDamage(world, enemy, self, 150, "magic");
    expect(self.totals.absorbed).toBeCloseTo(100 * SHIELD_LOW, 11);
    expect(self.hp).toBeCloseTo(400 + 100 * SHIELD_LOW, 11);
  });

  it("feeds the adjusted shield amount to Shield Bash and keeps the separate Resolve rows", () => {
    const world = arena(equip(dummy(), [8401, ID])), [self, target] = world.units;
    grantShield(world, self);
    attackHit(world, self, target, false, []);
    expect(target.totals.damageTaken).toBeCloseTo(100 + 560 / 17 + 15 * SHIELD_LOW, 11);
    expect(() => validateCombatRuneSelection(catalog, [ID, 8451])).toThrow(/same path row/);
  });

  it("amplifies Font of Life's delivered ordinary heal", () => {
    const world = arena(equip(dummy(), [8463, ID])), [self, target] = world.units;
    expect(applyCC(world, self, target, "root", 0.5)).toBe(true);
    expect(self.totals.healing).toBeCloseTo(930 / 17 * HEAL_LOW, 11);
  });
});

describe("Revitalize on champion-specific grants", () => {
  it("keeps Rakan's Fey Feathers at its source cap for a partial restoration and a fresh grant", () => {
    const world = arena(equip(champion("Rakan"))), [self, enemy] = world.units;
    const feathers = () => self.statuses.find(status => status.memoKey === "rakan:feathers");
    const naturalCap = feathers()?.value ?? 0;
    expect(naturalCap).toBeCloseTo(247.941176470588, 10);
    dealDamage(world, enemy, self, 100, "true");
    expect(feathers()?.value).toBeCloseTo(naturalCap - 100, 10);
    reach(world, 151);
    expect(feathers()?.value).toBeCloseTo(naturalCap, 10);
    dealDamage(world, enemy, self, naturalCap, "true");
    expect(feathers()?.value ?? 0).toBe(0);
    reach(world, 535);
    expect(feathers()?.value).toBeCloseTo(naturalCap, 10);
    grantShield(world, self);
    expect(self.statuses.at(-1)?.value).toBeCloseTo(100 * SHIELD_LOW, 10);
  });

  it("retains Hwei's continuing shield scale through a threshold crossing and a branch copy", () => {
    const world = arena(equip(champion("Hwei"))), [self] = world.units;
    cast(world, "W");
    cast(world, "WW");
    const pool = (unit: Unit) => unit.statuses.find(status => status.memoKey?.startsWith("hwei:pool:"));
    expect(pool(self)?.value).toBeCloseTo(130 * SHIELD_LOW, 10);
    self.hp = derive(self).maxHp * 0.75;
    const branch = cloneWorld(world);
    reach(branch, 51);
    expect(pool(branch.units[0])?.value).toBeCloseTo(260 * SHIELD_LOW, 10);
    expect(pool(self)?.value).toBeCloseTo(130 * SHIELD_LOW, 10);
  });

  it("regrants a damaged Granite Shield at the current scale even if its residue exceeds the raw cap", () => {
    const world = arena(equip(champion("Malphite"))), [self, enemy] = world.units;
    const raw = 0.1 * derive(self).maxHp;
    expect(shield(self)?.value).toBeCloseTo(raw * 1.05, 10);
    dealDamage(world, enemy, self, 1, "true");
    expect(shield(self)?.value).toBeGreaterThan(raw);
    reach(world, Number(self.memory.graniteReady) + 1);
    expect(shield(self)?.value).toBeCloseTo(raw * SHIELD_LOW, 10);
  });

  it("samples current health for each distinct Kled charge increment", () => {
    const world = arena(equip(champion("Kled")), [0.3, 1], dummy(), 1500), [self] = world.units;
    cast(world, "R");
    reach(world, 1);
    expect(shield(self, "R")?.value).toBeCloseTo(80 * SHIELD_LOW, 10);
    self.hp = derive(self).maxHp * 0.6;
    reach(world, 10);
    expect(shield(self, "R")?.value).toBeCloseTo(80 * SHIELD_LOW + 40 * 1.05, 10);
  });

  it("amplifies the real Thick Skin shield and its separate grey-health heal", () => {
    const tahm = champion("TahmKench");
    const active = arena(equip(tahm)), [self, enemy] = active.units;
    dealDamage(active, enemy, self, 100, "true");
    cast(active, "E");
    reach(active, 10);
    expect(shield(self, "E")?.value).toBeCloseTo(47 * SHIELD_LOW, 10);
    const quiet = arena(tahm), boosted = arena(equip(tahm));
    for (const world of [quiet, boosted]) {
      dealDamage(world, world.units[1], world.units[0], 100, "true");
      reach(world, 180);
    }
    expect(quiet.units[0].totals.healing).toBeGreaterThan(0);
    expect(boosted.units[0].totals.healing).toBeCloseTo(quiet.units[0].totals.healing * HEAL_LOW, 10);
  });

  it("accumulates Severum overflow without amplifying an existing layer again", () => {
    const world = arena(equip(champion("Aphelios", { startingWeapons: 4 })), [1, 1],
      fighter({ base: { hp: 10000, armor: 0, mr: 0 } }));
    const [self, target] = world.units;
    const overflow = () => self.statuses.find(status => status.memoKey === "aph:severumShield")?.value;
    const expected = derive(self).ad * 0.08 * 1.05 * 1.05;
    for (let hit = 1; hit <= 2; hit++) {
      attackHit(world, self, target, false, [], undefined, false, { attackTag: "aph:1:basic" });
      expect(overflow()).toBeCloseTo(hit * expected, 11);
    }
  });

  it("applies each native stage once when Nilah turns overflow into a fresh shield", () => {
    const nilah = { ...champion("Nilah"), bonus: { critChance: 1 } };
    const base = arena(nilah, [1, 1]);
    const enhanced = arena(equip(nilah), [1, 1]);
    for (const world of [base, enhanced]) attackHit(world, ...world.units, false, []);
    const baseShield = shield(base.units[0])?.value ?? 0;
    expect(baseShield).toBeGreaterThan(0);
    expect(shield(enhanced.units[0])?.value).toBeCloseTo(baseShield * 1.05 * 1.05, 11);
  });

  it("attributes Lamb's Respite to Kindred separately from its opposing recipient", () => {
    const world = arena(equip(champion("Kindred")), [0.3, 0.3], equip()), [self, target] = world.units;
    cast(world, "R");
    reach(world, 130);
    const baseline = arena(champion("Kindred")), [baseKindred, baseTarget] = baseline.units;
    cast(baseline, "R");
    reach(baseline, 130);
    expect(baseKindred.totals.healing).toBeGreaterThan(0);
    expect(self.totals.healing).toBeCloseTo(baseKindred.totals.healing * HEAL_LOW, 10);
    expect(target.totals.healing).toBeCloseTo(baseTarget.totals.healing * HEAL_LOW * 1.1, 10);
  });

  it("uses only the conditional life-steal increase in Xin Zhao's W conversion", () => {
    const xin = champion("XinZhao");
    const standard = arena(xin, [0.3, 1], dummy());
    const low = arena(equip(xin), [0.3, 1], dummy());
    const high = arena(equip(xin), [0.5, 1], dummy());
    for (const world of [standard, low, high]) {
      world.units[0].statuses.push(lasting("stat", "lifeSteal", 0.2));
      cast(world, "W");
      reach(world, 26);
    }
    const baseHeal = standard.units[0].totals.healing;
    expect(baseHeal).toBeGreaterThan(0);
    expect(low.units[0].totals.healing).toBeCloseTo(baseHeal * 1.1, 11);
    expect(high.units[0].totals.healing).toBeCloseTo(baseHeal, 11);
  });

  it.each([[0.3, 22], [0.5, 20]])("uses the vamp rule during K'Sante's All Out at %s health", (hp, expected) => {
    const world = arena(equip(champion("KSante")), [hp, 1]), [self, enemy] = world.units;
    cast(world, "R");
    reach(world, 40);
    self.hp = derive(self).maxHp * hp;
    const before = self.totals.healing;
    dealDamage(world, self, enemy, 100, "true");
    expect(self.totals.healing - before).toBeCloseTo(expected, 11);
  });
});

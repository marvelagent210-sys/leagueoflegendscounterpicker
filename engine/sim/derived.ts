/**
 * A unit's current combat stats: level-20 base stats, plus the stat budget, plus its active
 * buffs and debuffs, through the global rules (attack speed cap, slows, tenacity, ...).
 */
import { CC_RULES, type CCType, combineTenacity } from "../rules/crowdControl";
import { CRIT_DAMAGE } from "../rules/defense";
import { combineSlowResist, movementSpeed } from "../rules/movement";
import { capAttackSpeed } from "../rules/timing";
import { ATTACK_SPEED_CAP } from "../stats";
import type { BaseStats, BonusStats, FighterSpec, Formula, StatRef } from "./spec";
import type { Status, Unit } from "./state";

export interface Derived {
  maxHp: number;
  baseHp: number;
  bonusHp: number;
  baseAd: number;
  bonusAd: number;
  ad: number;
  ap: number;
  armor: { base: number; bonus: number };
  mr: { base: number; bonus: number };
  /** Bonus attack speed as a fraction: from levels, the budget and buffs. */
  bonusAttackSpeed: number;
  /** Attacks per second after the cap and attack speed slows. */
  attackSpeed: number;
  critChance: number;
  critDamage: number;
  abilityHaste: number;
  basicAbilityHaste: number;
  ultimateAbilityHaste: number;
  /** Summoner spell haste: summoner spells' cooldowns only, which ability haste leaves alone. */
  summonerSpellHaste: number;
  itemHaste: number;
  lethality: number;
  magicPen: number;
  /** Percentage penetration, as fractions (several multiply). */
  armorPen: number[];
  magicPenPercent: number[];
  moveSpeed: number;
  /** Movement speed before soft caps, or the supplied effective speed when explicitly overridden. */
  rawMoveSpeed: number;
  tenacity: number;
  /** Damage dealt modifiers (fractions, additive). */
  damageDealt: number[];
  /** Damage received reductions (fractions, multiplicative). */
  damageReduction: number[];
  /** The fraction critical strikes' damage to this unit is cut by (Randuin's Omen's Resilience), at most 1. */
  critDamageTakenReduction: number;
  /** The fraction a mana champion's ability mana costs are raised by (Actualizer's Mana Made Real). */
  manaCostIncrease: number;
  physicalReduction: number[];
  magicReduction: number[];
  armorReduction: { flat: number; percent: number[] };
  mrReduction: { flat: number; percent: number[] };
  lifeSteal: number;
  /** Extra healing and regeneration received, as a fraction. */
  healingIncrease: number;
  /** Heal and shield power on the unit's own heals and shields, as a fraction. */
  healShieldPower: number;
  /** The share of the shields it gains that the unit loses (the estimate's Shield Reaver), at most all. */
  shieldsReceivedCut: number;
  maxResource: number;
  bonusArmorPen: number[];
  criticalBonusArmorIgnore: number;
}

function sum(statuses: Status[], key: string): number {
  let total = 0;
  for (let index = 0; index < statuses.length; index++) {
    if (!(index in statuses)) continue;
    const status = statuses[index]!;
    if (status.kind === "stat" && status.key === key) total += status.value;
  }
  return total;
}

/**
 * Every stat status's total by key, in one pass: each total adds its values in the statuses'
 * order from zero, as `sum` does, so the totals are sum's to the last bit.
 */
function statTotals(statuses: Status[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (let index = 0; index < statuses.length; index++) {
    if (!(index in statuses)) continue;
    const status = statuses[index]!;
    if (status.kind === "stat") totals.set(status.key, (totals.get(status.key) ?? 0) + status.value);
  }
  return totals;
}

function list(statuses: Status[], kind: Status["kind"], key: string): number[] {
  const values: number[] = [];
  for (let index = 0; index < statuses.length; index++) {
    if (!(index in statuses)) continue;
    const status = statuses[index]!;
    if (status.kind === kind && status.key === key) values.push(status.value);
  }
  return values;
}

/** Dependency checks read current recipient state, even after the originating caster dies. */
export function statIsActive(status: Status, statuses: readonly Status[]): boolean {
  if (status.kind === "stat" && status.requiresShield && !statuses.some(candidate => candidate.kind === "shield" && candidate.value > 0 && candidate.source === status.source && (candidate.ability ?? candidate.key) === (status.ability ?? "shield"))) return false;
  if (status.whileCC && !statuses.some(candidate => candidate.kind === "cc" && candidate.key === status.whileCC && candidate.source === status.source && candidate.ability === status.ability)) return false;
  return true;
}

/** Distinct cripples multiply; refreshing/ramping the same source does not stack it. */
function attackSpeedSlowFactor(statuses: Status[]): number {
  const sources = new Map<string, number>();
  for (const status of statuses) {
    if (status.kind !== "cc" || status.key !== "cripple") continue;
    const source = `${status.source}:${status.ability ?? "cripple"}`;
    sources.set(source, Math.max(sources.get(source) ?? 0, status.value));
  }
  // Attack speed, revision 4073067: attack speed reductions stack multiplicatively.
  return [...sources.values()].reduce((factor, slow) => factor * (1 - Math.min(1, slow)), 1);
}

export function hasState(unit: Unit, state: string): boolean {
  return unit.statuses.some((s) => s.kind === "state" && s.key === state);
}

export function ccTypes(unit: Unit): Set<CCType> {
  // One pass, without the intermediate arrays: called for both units every tick.
  const types = new Set<CCType>();
  for (const s of unit.statuses) if (s.kind === "cc" && statIsActive(s, unit.statuses)) types.add(s.key as CCType);
  return types;
}

type StatConversions = NonNullable<FighterSpec["statConversions"]>;
type DerivedStatusInput = Pick<Status, "kind" | "key" | "value" | "source" | "ability" | "memoKey" | "tenacityGroup" | "bypassSlowImmune" | "requiresShield" | "whileCC" | "slowStackGroup">;

interface DerivedCache {
  base: BaseStats;
  bonus: BonusStats | undefined;
  conversions: StatConversions | undefined;
  healthMultiplier: number | undefined;
  controlResistance: Unit["controlResistance"];
  conditioning: Unit["conditioning"];
  conditioningHp: number | undefined;
  absoluteFocus: Unit["absoluteFocus"];
  absoluteFocusHp: number | undefined;
  statuses: DerivedStatusInput[];
  value: Derived;
}

/**
 * Each unit's cache, on the unit itself: a property lookup is cheaper than a map's, and derive runs
 * millions of times a refresh. Not enumerable, so copies of a unit (`{ ...unit }`, cloneWorld)
 * start without one. Inputs can mutate in place; object identity or array length does not
 * establish freshness, so an entry is checked against the unit's inputs before it is used.
 */
interface DerivedSlot {
  entry: DerivedCache | undefined;
  /** The settled scope this unit's stats were last settled in, and those stats. */
  settledIn: number;
  settled: Derived | undefined;
}
const SLOT = Symbol("derived");
type Slotted = Unit & { [SLOT]?: DerivedSlot };

function slotOf(unit: Unit): DerivedSlot {
  const slotted = unit as Slotted;
  let slot = slotted[SLOT];
  if (!slot) {
    slot = { entry: undefined, settledIn: 0, settled: undefined };
    Object.defineProperty(unit, SLOT, { value: slot, enumerable: false, writable: false, configurable: false });
  }
  return slot;
}

function sameDerivedInputs(unit: Unit, previous: DerivedCache): boolean {
  // Keep these primitive reads aligned with computeDerived. The regression fixtures
  // enumerate every base, bought and conversion stat when their interfaces expand.
  const { base, bonus, statConversions } = unit.spec;
  const old = previous.base;
  const conditioning = statConversions?.conditioningResistance;
  if (unit.healthMultiplier !== previous.healthMultiplier
      || unit.controlResistance !== previous.controlResistance
      || unit.conditioning !== previous.conditioning
      || (unit.conditioning && (conditioning?.armor || conditioning?.mr) && unit.hp !== previous.conditioningHp)
      || unit.absoluteFocus !== previous.absoluteFocus
      || (unit.absoluteFocus && unit.hp !== previous.absoluteFocusHp)
      || base.hp !== old.hp || base.ad !== old.ad || base.armor !== old.armor || base.mr !== old.mr
      || base.resource !== old.resource || base.moveSpeed !== old.moveSpeed
      || base.critDamageModifier !== old.critDamageModifier
      || base.attackSpeed.base !== old.attackSpeed.base || base.attackSpeed.ratio !== old.attackSpeed.ratio
      || base.attackSpeed.bonus !== old.attackSpeed.bonus) return false;
  const bought = previous.bonus;
  if (bonus && bought) {
    if (bonus.ad !== bought.ad || bonus.ap !== bought.ap || bonus.hp !== bought.hp
        || bonus.armor !== bought.armor || bonus.mr !== bought.mr || bonus.attackSpeed !== bought.attackSpeed
        || bonus.critChance !== bought.critChance || bonus.abilityHaste !== bought.abilityHaste
        || bonus.basicAbilityHaste !== bought.basicAbilityHaste
        || bonus.ultimateAbilityHaste !== bought.ultimateAbilityHaste
        || bonus.summonerSpellHaste !== bought.summonerSpellHaste
        || bonus.lethality !== bought.lethality || bonus.magicPen !== bought.magicPen
        || bonus.armorPenPoints !== bought.armorPenPoints || bonus.magicPenPoints !== bought.magicPenPoints) return false;
  } else if (bonus !== bought) return false;
  const conversions = previous.conversions;
  if (statConversions && conversions) {
    if (statConversions.healthToAP !== conversions.healthToAP || statConversions.apToHealth !== conversions.apToHealth
        || statConversions.directBonusHealthToAD !== conversions.directBonusHealthToAD
        || statConversions.apToManaPercent !== conversions.apToManaPercent
        || statConversions.moveSpeedBonusEffectiveness !== conversions.moveSpeedBonusEffectiveness
        || statConversions.celerity !== conversions.celerity
        || statConversions.totalMoveSpeedOverride !== conversions.totalMoveSpeedOverride
        || statConversions.minimumMoveSpeed !== conversions.minimumMoveSpeed
        || statConversions.fixedAttackSpeed !== conversions.fixedAttackSpeed
        || statConversions.conditioningResistance !== conversions.conditioningResistance) return false;
    const multiplier = statConversions.attackDamageMultiplier, before = conversions.attackDamageMultiplier;
    if (multiplier && before) {
      if (multiplier.base !== before.base || multiplier.critChance !== before.critChance || multiplier.bonusAttackSpeed !== before.bonusAttackSpeed) return false;
    } else if (multiplier !== before) return false;
  } else if (statConversions !== conversions) return false;
  if (unit.statuses.length !== previous.statuses.length) return false;
  for (let index = 0; index < unit.statuses.length; index++) {
    const status = unit.statuses[index]!;
    const before = previous.statuses[index]!;
    if (status.kind !== before.kind || status.key !== before.key || status.value !== before.value
        || status.source !== before.source || status.ability !== before.ability
        || (unit.conditioning && status.memoKey !== before.memoKey)
        || status.tenacityGroup !== before.tenacityGroup
        || status.bypassSlowImmune !== before.bypassSlowImmune
        || status.slowStackGroup !== before.slowStackGroup
        || status.requiresShield !== before.requiresShield || status.whileCC !== before.whileCC) return false;
  }
  return true;
}

/** The current settled scope (see withSettledStats), or 0 outside one; each scope has a new number. */
let settledScope = 0;
let scopes = 0;

/**
 * Runs `read` with every unit's derived stats settled: the first derive of a unit is checked as
 * usual, and the rest reuse it until `read` returns. For callers that only read units while it
 * runs: the build search's quick estimate values finished units thousands of times, and checking
 * their statuses on every derive was half its time.
 */
export function withSettledStats<T>(read: () => T): T {
  if (settledScope) return read();
  settledScope = ++scopes;
  try {
    return read();
  } finally {
    settledScope = 0;
  }
}

export function derive(unit: Unit): Derived {
  const slot = slotOf(unit);
  if (settledScope && slot.settledIn === settledScope) return slot.settled!;
  const hit = slot.entry;
  let value: Derived;
  if (hit && sameDerivedInputs(unit, hit)) value = hit.value;
  else {
    value = computeDerived(unit);
    const conditioning = unit.spec.statConversions?.conditioningResistance;
    slot.entry = {
      base: { ...unit.spec.base, attackSpeed: { ...unit.spec.base.attackSpeed } },
      bonus: unit.spec.bonus ? { ...unit.spec.bonus } : undefined,
      healthMultiplier: unit.healthMultiplier,
      controlResistance: unit.controlResistance,
      conditioning: unit.conditioning,
      conditioningHp: unit.conditioning && (conditioning?.armor || conditioning?.mr) ? unit.hp : undefined,
      absoluteFocus: unit.absoluteFocus,
      absoluteFocusHp: unit.absoluteFocus ? unit.hp : undefined,
      conversions: unit.spec.statConversions ? { ...unit.spec.statConversions, ...(unit.spec.statConversions.attackDamageMultiplier ? { attackDamageMultiplier: { ...unit.spec.statConversions.attackDamageMultiplier } } : {}) } : undefined,
      statuses: unit.statuses.map(({ kind, key, value, source, ability, memoKey, tenacityGroup, bypassSlowImmune, requiresShield, whileCC, slowStackGroup }) =>
        ({ kind, key, value, source, ability, memoKey, tenacityGroup, bypassSlowImmune, requiresShield, whileCC, slowStackGroup })),
      value,
    };
  }
  if (settledScope) {
    slot.settledIn = settledScope;
    slot.settled = value;
  }
  return value;
}

/** Exceptional slows (Charm) retain their strength during ordinary slow immunity. */
function effectiveSlows(statuses: Status[], slowImmune: boolean): number[] {
  const values: number[] = [];
  const groups = new Map<string, Map<string, number>>();
  for (const status of statuses) {
    if (status.kind !== "cc" || (status.key !== "slow" && status.key !== "drowsy")
        || (slowImmune && !status.bypassSlowImmune)) continue;
    if (!status.slowStackGroup) { values.push(status.value); continue; }
    const key = `${status.source}:${status.slowStackGroup}`;
    let applications = groups.get(key);
    if (!applications) { applications = new Map(); groups.set(key, applications); }
    const application = `${status.key}:${status.ability ?? status.key}`;
    applications.set(application, Math.max(applications.get(application) ?? 0, status.value));
  }
  for (const applications of groups.values()) values.push(1 - [...applications.values()].reduce((remaining, slow) => remaining * (1 - Math.min(1, Math.max(0, slow))), 1));
  return values;
}

/** Bought percentage penetration: each point a separate 1% source, stacking multiplicatively. */
export function boughtPenetration(points: number): number {
  return 1 - 0.99 ** points;
}

function conditionedResistance(
  unit: Unit, stat: "armor" | "mr", base: number, bonus: number, percent: number, statuses: readonly Status[], maxHp: number,
): Derived["armor"] {
  const rune = unit.conditioning!;
  const profile = unit.spec.statConversions?.conditioningResistance;
  const recursion = profile?.[stat];
  const liveShare = recursion?.share(unit, maxHp) ?? 0;
  if (recursion) {
    // Read the passive synchronously and replace its existing per-tick representation.
    const passive = statuses.find(status => status.kind === "stat" && status.memoKey === recursion.statusKey);
    percent += liveShare - (passive?.value ?? 0);
  }
  const flat = rune[stat] * (profile?.flatBonusMultiplier ?? 1);
  const increased = 1 + rune.totalRatio;
  const total = (base + bonus + flat) * (1 + percent) * increased / (1 - liveShare * rune.totalRatio);
  // The base-origin increase participates in mitigation outside the bonus-resistance portion.
  const nonBonus = base * increased;
  return { base: nonBonus, bonus: total - nonBonus };
}

function computeDerived(unit: Unit): Derived {
  const { base, bonus = {} } = unit.spec;
  const st = unit.statuses.some(status => status.requiresShield || status.whileCC)
    ? unit.statuses.filter(status => statIsActive(status, unit.statuses)) : unit.statuses;
  const totals = statTotals(st);
  const total = (key: string) => totals.get(key) ?? 0;
  // Both conversions read the unconverted stats; their outputs never feed one another.
  const healthBuffs = total("health");
  const externalBonusHp = (bonus.hp ?? 0) + healthBuffs;
  let externalAP = (bonus.ap ?? 0) + total("AP");
  let rawBonusAd = (bonus.ad ?? 0) + total("AD");
  const apMultiplier = list(st, "stat", "APMultiplier").reduce((factor, bonus) => factor * (1 + bonus), 1);
  const conversion = unit.spec.statConversions;
  // Pyke converts health gains into AD before they can change either health pool.
  const healthMultiplier = conversion?.directBonusHealthToAD === undefined ? unit.healthMultiplier ?? 1 : 1;
  const unscaledMaxHp = conversion?.apToHealth === undefined
    ? base.hp + (bonus.hp ?? 0) + healthBuffs
    : base.hp + externalBonusHp + externalAP * apMultiplier * conversion.apToHealth;
  let maxHp = unscaledMaxHp * healthMultiplier;
  const focus = unit.absoluteFocus;
  if (focus) {
    // Crimson Pact can raise the maximum without raising current health. Use
    // the maximum with the grant for a stable strict threshold in that case.
    const withFocus = focus.ap && conversion?.apToHealth !== undefined
      ? (base.hp + externalBonusHp + (externalAP + focus.ap) * apMultiplier * conversion.apToHealth) * healthMultiplier
      : maxHp;
    if (focus.startingEligible ?? (unit.hp > withFocus * focus.healthThreshold)) {
      externalAP += focus.ap;
      rawBonusAd += focus.bonusAd;
      maxHp = withFocus;
    }
  }
  const baseHp = base.hp * healthMultiplier;
  const ap = (conversion?.healthToAP === undefined ? externalAP : externalAP + (externalBonusHp * healthMultiplier) * conversion.healthToAP) * apMultiplier;
  const totalADReduction = Math.max(0, total("totalADReduction"));
  const bonusAttackSpeed = base.attackSpeed.bonus + (bonus.attackSpeed ?? 0) + total("attackSpeed");
  const critChance = Math.min(1, Math.max(0, (bonus.critChance ?? 0) + total("critChance")));
  const unconvertedAD = Math.max(0, base.ad + rawBonusAd - totalADReduction);
  const adMultiplier = conversion?.attackDamageMultiplier;
  const convertedAD = adMultiplier ? unconvertedAD * (adMultiplier.base + adMultiplier.critChance * critChance + adMultiplier.bonusAttackSpeed * bonusAttackSpeed) : 0;
  const bonusAd = Math.max(0, rawBonusAd - totalADReduction) + convertedAD;
  const rawAttackSpeed = conversion?.fixedAttackSpeed
    ? base.attackSpeed.base * (1 + base.attackSpeed.bonus)
    : (base.attackSpeed.base + base.attackSpeed.ratio * bonusAttackSpeed) * Math.max(0, 1 + total("attackSpeedMultiplier")) * attackSpeedSlowFactor(st);
  const slowImmune = hasState(unit, "slowImmune");
  // "Increases total armor by 16%": a share of the total, gained as bonus armor.
  const armorBonus = (bonus.armor ?? 0) + total("armor") + (unit.controlResistance?.armor ?? 0);
  const mrBonus = (bonus.mr ?? 0) + total("MR") + (unit.controlResistance?.mr ?? 0);
  const armorPercent = total("armorPercent");
  const mrPercent = total("mrPercent");
  const speedEffectiveness = conversion?.moveSpeedBonusEffectiveness;
  let flatSpeedBonus = total("moveSpeedFlat");
  const percentSpeedBonuses = list(st, "stat", "moveSpeedPercent");
  const totalSpeedMultipliers = list(st, "stat", "moveSpeedMultiplier");
  if (speedEffectiveness !== undefined) {
    flatSpeedBonus = 0;
    for (const status of st) {
      if (status.kind !== "stat" || status.key !== "moveSpeedFlat") continue;
      flatSpeedBonus += status.value > 0 ? status.value * speedEffectiveness : status.value;
    }
    for (let index = 0; index < percentSpeedBonuses.length; index++) {
      if (percentSpeedBonuses[index]! > 0) percentSpeedBonuses[index]! *= speedEffectiveness;
    }
    for (let index = 0; index < totalSpeedMultipliers.length; index++) {
      if (totalSpeedMultipliers[index]! > 0) totalSpeedMultipliers[index]! *= speedEffectiveness;
    }
  }
  const celerity = conversion?.celerity;
  if (celerity && unit.petId === undefined && unit.spec.unitClass !== "clone") {
    const { effectiveness, additiveBonus, additiveThreshold, baseMoveSpeed } = celerity;
    flatSpeedBonus += (flatSpeedBonus + base.moveSpeed - baseMoveSpeed) * effectiveness;
    const additive = percentSpeedBonuses.reduce((total, value) => total + value, 0);
    // Summed sources can land a few floating-point bits above an exact threshold.
    const scalesAdditive = additive - additiveThreshold > Number.EPSILON;
    percentSpeedBonuses.push(additiveBonus + (scalesAdditive ? (additive + additiveBonus) * effectiveness : 0));
    const multiplicative = totalSpeedMultipliers.reduce((total, value) => total + value, 0);
    if (multiplicative !== 0) totalSpeedMultipliers.push(multiplicative * effectiveness);
  }
  const speedModifiers = {
    flat: flatSpeedBonus,
    flatReduction: Math.max(0, total("totalMoveSpeedReduction")),
    additive: percentSpeedBonuses,
    multiplicative: totalSpeedMultipliers,
    slows: effectiveSlows(st, slowImmune),
    slowResist: combineSlowResist(list(st, "stat", "slowResist")),
  };
  const rawMoveSpeed = ((base.moveSpeed + speedModifiers.flat) * (1 + speedModifiers.additive.reduce((total, value) => total + value, 0)) * speedModifiers.multiplicative.reduce((product, value) => product * (1 + value), 1) - speedModifiers.flatReduction) * (1 - Math.max(0, ...speedModifiers.slows) * (1 - speedModifiers.slowResist));
  const speedOverrides = list(st, "state", "moveSpeedOverride");
  const finalMoveSpeed = speedOverrides.length ? Math.max(0, Math.min(...speedOverrides)) : conversion?.totalMoveSpeedOverride ?? movementSpeed(base.moveSpeed, speedModifiers);
  const tenacityGroups = new Map<string, number>();
  const tenacitySources: number[] = [];
  for (const status of st) {
    if (status.kind !== "state" || status.key !== "tenacity") continue;
    if (status.tenacityGroup) tenacityGroups.set(status.tenacityGroup, (tenacityGroups.get(status.tenacityGroup) ?? 0) + status.value);
    else tenacitySources.push(status.value);
  }
  return {
    maxHp,
    baseHp,
    bonusHp: maxHp - baseHp,
    baseAd: base.ad,
    bonusAd,
    ad: unconvertedAD + convertedAD,
    ap,
    armor: unit.conditioning ? conditionedResistance(unit, "armor", base.armor, armorBonus, armorPercent, st, maxHp)
      : { base: base.armor, bonus: armorBonus + (base.armor + armorBonus) * armorPercent },
    mr: unit.conditioning ? conditionedResistance(unit, "mr", base.mr, mrBonus, mrPercent, st, maxHp)
      : { base: base.mr, bonus: mrBonus + (base.mr + mrBonus) * mrPercent },
    bonusAttackSpeed,
    attackSpeed: capAttackSpeed(rawAttackSpeed, Math.max(ATTACK_SPEED_CAP, ...list(st, "stat", "attackSpeedCap"))),
    critChance,
    critDamage: CRIT_DAMAGE * base.critDamageModifier,
    abilityHaste: Math.min(500, (bonus.abilityHaste ?? 0) + total("abilityHaste")),
    basicAbilityHaste: (bonus.basicAbilityHaste ?? 0) + total("basicAbilityHaste"),
    ultimateAbilityHaste: (bonus.ultimateAbilityHaste ?? 0) + total("ultimateAbilityHaste"),
    summonerSpellHaste: (bonus.summonerSpellHaste ?? 0) + total("summonerSpellHaste"),
    itemHaste: total("itemHaste"),
    lethality: (bonus.lethality ?? 0) + total("lethality"),
    magicPen: bonus.magicPen ?? 0,
    armorPen: [...list(st, "stat", "armorPen"), ...(bonus.armorPenPoints ? [boughtPenetration(bonus.armorPenPoints)] : [])],
    magicPenPercent: [...list(st, "stat", "magicPenPercent"), ...(bonus.magicPenPoints ? [boughtPenetration(bonus.magicPenPoints)] : [])],
    moveSpeed: conversion?.minimumMoveSpeed === undefined ? finalMoveSpeed : Math.max(0, conversion.minimumMoveSpeed, finalMoveSpeed),
    rawMoveSpeed: speedOverrides.length ? Math.max(0, Math.min(...speedOverrides)) : conversion?.totalMoveSpeedOverride ?? rawMoveSpeed,
    tenacity: combineTenacity([[...tenacitySources, ...tenacityGroups.values()]]),
    damageDealt: list(st, "stat", "damageDealt"),
    damageReduction: list(st, "state", "damageReduction"),
    critDamageTakenReduction: Math.min(1, total("critDamageTaken")),
    manaCostIncrease: total("manaCostIncrease"),
    physicalReduction: list(st, "state", "physicalReduction"),
    magicReduction: list(st, "state", "magicReduction"),
    armorReduction: { flat: total("armorReduction"), percent: list(st, "stat", "armorReductionPercent") },
    mrReduction: { flat: total("mrReduction"), percent: list(st, "stat", "mrReductionPercent") },
    lifeSteal: total("lifeSteal"),
    healingIncrease: total("healingIncrease"),
    healShieldPower: total("healShieldPower"),
    shieldsReceivedCut: Math.min(1, total("shieldsReceivedCut")),
    maxResource: (base.resource + total("maxResource")) * (unit.spec.resourceType === "Mana" ? 1 + ap * (conversion?.apToManaPercent ?? 0) : 1),
    bonusArmorPen: list(st, "stat", "bonusArmorPen"),
    criticalBonusArmorIgnore: total("criticalBonusArmorIgnore"),
  };
}

/** Mana formulas cannot read energy, Fury, or another champion resource as mana. */
function manaValue(kind: "max" | "bonus" | "current" | "missing", unit?: Unit, d?: Derived): number {
  if (!unit || !d || unit.spec.resourceType !== "Mana") return 0;
  const maximum = Math.max(0, d.maxResource);
  if (kind === "max") return maximum;
  if (kind === "bonus") return Math.max(0, maximum - unit.spec.base.resource);
  const current = Math.min(maximum, Math.max(0, unit.resource));
  return kind === "current" ? current : maximum - current;
}

function statValue(ref: StatRef, unit: Unit, d: Derived, target?: Unit, t?: Derived): number {
  switch (ref) {
    case "AD":
      return d.ad;
    case "baseAD":
      return d.baseAd;
    case "bonusAD":
      return d.bonusAd;
    case "AP":
      return d.ap;
    case "maxHP":
      return d.maxHp;
    case "bonusHP":
      return d.bonusHp;
    case "currentHP":
      return unit.hp;
    case "missingHP":
      return d.maxHp - unit.hp;
    case "maxMana":
      return manaValue("max", unit, d);
    case "bonusMana":
      return manaValue("bonus", unit, d);
    case "currentMana":
      return manaValue("current", unit, d);
    case "missingMana":
      return manaValue("missing", unit, d);
    case "armor":
      return d.armor.base + d.armor.bonus;
    case "bonusArmor":
      return d.armor.bonus;
    case "MR":
      return d.mr.base + d.mr.bonus;
    case "bonusMR":
      return d.mr.bonus;
    case "attackSpeed":
      return d.attackSpeed;
    case "bonusAttackSpeed":
      return d.bonusAttackSpeed;
    case "critChance":
      return d.critChance;
    case "moveSpeed":
      return d.moveSpeed;
    case "bonusMoveSpeed":
      return Math.max(0, d.moveSpeed - unit.spec.base.moveSpeed);
    case "lethality":
      return d.lethality;
    case "targetMoveSpeed":
      return t?.moveSpeed ?? 0;
    case "targetAD":
      return t?.ad ?? 0;
    case "targetBonusAD":
      return t?.bonusAd ?? 0;
    case "targetAP":
      return t?.ap ?? 0;
    case "targetMaxHP":
      return t?.maxHp ?? 0;
    case "targetCurrentHP":
      return target?.hpAtContact ?? target?.hp ?? 0;
    case "targetMissingHP":
      return target && t ? t.maxHp - target.hp : 0;
    case "targetBonusHP":
      return t?.bonusHp ?? 0;
    case "targetMaxMana":
      return manaValue("max", target, t);
    case "targetBonusMana":
      return manaValue("bonus", target, t);
    case "targetCurrentMana":
      return manaValue("current", target, t);
    case "targetMissingMana":
      return manaValue("missing", target, t);
    case "targetArmor":
      return t ? t.armor.base + t.armor.bonus : 0;
    case "targetBonusArmor":
      return t?.armor.bonus ?? 0;
    case "targetMR":
      return t ? t.mr.base + t.mr.bonus : 0;
    case "targetBonusMR":
      return t?.mr.bonus ?? 0;
  }
}

/** Current stats, with an optional declaring attack's critical chance for damage formulas. */
export function evaluate(formula: Formula, caster: Unit, target?: Unit, critChance?: number): number {
  const { ratios, products } = formula;
  if (!ratios && !products) return formula.base;
  const d = derive(caster);
  const t = target ? derive(target) : undefined;
  const valueOf = (ref: StatRef) => ref === "critChance" && critChance !== undefined
    ? Math.min(1, Math.max(0, critChance))
    : statValue(ref, caster, d, target, t);
  let value = formula.base;
  if (ratios) {
    for (const ref in ratios) {
      const ratio = ratios[ref as StatRef];
      if (ratio) value += ratio * valueOf(ref as StatRef);
    }
  }
  if (products) {
    for (const term of products) {
      let product = term.ratio;
      for (const ref of term.stats) product *= valueOf(ref);
      value += product;
    }
  }
  return value;
}

/** Whether active crowd control stops the unit from moving on its own. */
export function canMove(unit: Unit): boolean {
  for (const type of ccTypes(unit)) {
    const rule = CC_RULES[type].movement;
    if (rule === "disabled" || rule === "uncontrollable") return false;
  }
  return !unit.forced && !hasState(unit, "noMovement");
}

export function canAttack(unit: Unit): boolean {
  for (const type of ccTypes(unit)) {
    const rule = CC_RULES[type].attacking;
    if (rule === "disabled" || rule === "uncontrollable") return false;
  }
  return !unit.forced && !hasState(unit, "noAttacks");
}

/** Whether crowd control allows casting; `movement` abilities are also stopped by root and ground. */
export function canCastUnderCC(unit: Unit, movement: boolean, usableWhileSilenced = false): boolean {
  for (const type of ccTypes(unit)) {
    if (usableWhileSilenced && type === "silence") continue;
    const rule = CC_RULES[type].abilities;
    if (rule === "disabled") return false;
    // "Partial" means movement abilities for root and ground; nearsight only limits targeting.
    if (rule === "partial" && movement && (type === "root" || type === "ground")) return false;
  }
  return true;
}

/** Explicit partial combat-rune selections; this does not equip a complete rune page. */
import type { RuneCatalog } from "./catalog";
import { toTicks } from "../engine/rules/time";
import type { FighterSpec, KitHooks } from "../engine/sim/spec";
import { composeHooks, mapForms } from "../items/equip";
import type { CombatRuneRules, RuneEffectEvidence } from "./effectRules";
import { checkedLethalTempoRules } from "./lethalTempo";
import { checkedConquerorRules } from "./conqueror";
import { checkedGraspRules } from "./grasp";
import { checkedBonePlatingRules } from "./bonePlating";
import { checkedShieldBashRules } from "./shieldBash";
import { checkedOvergrowthDeaths, checkedOvergrowthRules } from "./overgrowth";
import { checkedAftershockRules } from "./aftershock";
import { checkedFontOfLifeRules } from "./fontOfLife";
import { checkedTasteOfBloodRules } from "./tasteOfBlood";
import { checkedScorchRules } from "./scorch";
import { checkedCheapShotRules } from "./cheapShot";
import { checkedRevitalizeRules } from "./revitalize";
import { checkedUnflinchingRules } from "./unflinching";
import { checkedConditioningRules } from "./conditioning";
import { checkedGatheringStormRules } from "./gatheringStorm";
import { checkedAbsoluteFocusRules } from "./absoluteFocus";
import { checkedTranscendenceRules } from "./transcendence";
import { checkedManaflowHistory, checkedManaflowRules } from "./manaflowBand";
import { checkedNimbusRules } from "./nimbusCloak";
import { checkedHailOfBladesRules } from "./hailOfBlades";
import { checkedElectrocuteRules } from "./electrocute";
import { checkedDarkHarvestRules, checkedDarkHarvestSouls } from "./darkHarvest";
import { checkedSuddenImpactRules } from "./suddenImpact";
import { checkedAxiomRules } from "./axiomArcanist";
import { buildRuneEffect } from "./effectRuntime";
import { checkedFleetFootworkRules, checkedEnergizedCharges } from "./fleetFootwork";
import { checkedPressTheAttackRules } from "./pressTheAttack";
import { outgoingRuneHooks } from "./outgoingAmplifiers";
import { validateRunePage } from "./pages";
import { checkedMatchSeconds, MATCH_CLOCK_RUNES, usesMatchClock, type RuneEquipOptions } from "./equipOptions";
import { checkedFootwearRules, checkedHunterRules, checkedJackRules } from "./groupTwo";
export type { RuneEquipOptions } from "./equipOptions";

/** Initial effect inventory. An absent effect must never be treated as an inactive rune. */
export { MANUAL_COMBAT_RUNE_IDS as FIRST_COMBAT_RUNE_IDS } from "./effectIds";
import { MANUAL_COMBAT_RUNE_IDS as FIRST_COMBAT_RUNE_IDS, NO_DUEL_EFFECT_RUNE_IDS } from "./effectIds";
export { NO_DUEL_EFFECT_RUNE_IDS, NO_DUEL_EFFECT_RUNES } from "./effectIds";

/** Every rune a manual duel can select: those with effects, and those reviewed as having none in a duel. */
export const SELECTABLE_COMBAT_RUNE_IDS: readonly number[] = [...FIRST_COMBAT_RUNE_IDS, ...NO_DUEL_EFFECT_RUNE_IDS].sort((a, b) => a - b);

export interface EquippedRuneEffects {
  spec: FighterSpec;
  /** The selected runes' outgoing effects, installed on the opposing fighter. */
  enemyHooks: KitHooks[];
  selection: number[];
  evidence: RuneEffectEvidence[];
  assumptions: string[];
}

const EQUIPPED = Symbol("combat-rune-equipment");
const OPPOSITION = Symbol("combat-rune-opposition");
const AXIOM_SUBSTITUTIONS = new Set(["Elise", "Jayce", "Nidalee", "Zoe"]);
type RuneSpec = FighterSpec & { [EQUIPPED]?: true; [OPPOSITION]?: true };

const positiveId = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value > 0;

/**
 * A partial selection must fit some legal primary/secondary page. Filler choices
 * below only prove that a complete page is possible; they are never returned or
 * equipped. The complete catalog validator also rejects inconsistent source rows.
 */
export function validateCombatRuneSelection(
  catalog: RuneCatalog,
  value: unknown,
  supportedIds: readonly number[] = SELECTABLE_COMBAT_RUNE_IDS,
): number[] {
  if (!catalog || catalog.schema !== 1 || !Array.isArray(catalog.paths)
    || !Array.isArray(catalog.runes) || !Array.isArray(catalog.shardSlots)
    || !Array.isArray(catalog.shards)) throw new Error("Invalid combat-rune catalog: a complete page layout is required");
  if (!Array.isArray(value) || value.length > 6 || !Array.from(value).every(positiveId)) {
    throw new Error("Combat-rune selection must contain at most six positive integer IDs");
  }
  const selected = [...value] as number[];
  if (new Set(selected).size !== selected.length) throw new Error("Combat-rune selection cannot repeat a rune");
  if (!Array.isArray(supportedIds) || !Array.from(supportedIds).every(positiveId)
    || new Set(supportedIds).size !== supportedIds.length) throw new Error("Combat-rune effect inventory is invalid");
  for (const id of selected) {
    if (!supportedIds.includes(id)) throw new Error(`Rune ${id} has no combat implementation`);
  }
  const records = selected.map((id) => {
    const rune = catalog.runes.find((entry) => entry?.id === id);
    if (!rune) throw new Error(`Rune ${id} is absent from the source catalog`);
    if (!positiveId(rune.pathId) || !Number.isInteger(rune.slot) || rune.slot < 0 || rune.slot > 3) {
      throw new Error(`Invalid combat-rune catalog location for rune ${id}`);
    }
    return rune;
  });
  if (new Set(records.map((rune) => rune.pathId)).size > 2) {
    throw new Error("Combat runes must fit at most two paths");
  }
  if (new Set(records.map((rune) => `${rune.pathId}:${rune.slot}`)).size !== records.length) {
    throw new Error("Combat runes cannot select two runes from the same path row");
  }
  if (records.filter((rune) => rune.slot === 0).length > 1) {
    throw new Error("Combat runes cannot select more than one keystone");
  }

  for (const primary of catalog.paths) {
    if (!primary || !Array.isArray(primary.slots) || primary.slots.length !== 4
      || !Array.isArray(primary.allowedSecondaryPathIds)) continue;
    for (const secondaryId of primary.allowedSecondaryPathIds) {
      const secondary = catalog.paths.find((path) => path?.id === secondaryId);
      if (!secondary || !Array.isArray(secondary.slots) || secondary.slots.length !== 4) continue;
      if (records.some((rune) => rune.pathId !== primary.id && rune.pathId !== secondary.id)) continue;
      const primaryRunes = records.filter((rune) => rune.pathId === primary.id);
      const secondaryRunes = records.filter((rune) => rune.pathId === secondary.id);
      if (secondaryRunes.length > 2 || secondaryRunes.some((rune) => rune.slot === 0)) continue;
      const primaryChoices = primary.slots.map((row, index) =>
        primaryRunes.find((rune) => rune.slot === index)?.id ?? (Array.isArray(row) ? row[0] : undefined));
      const secondaryChoices = secondaryRunes.map((rune) => rune.id);
      const usedRows = new Set(secondaryRunes.map((rune) => rune.slot));
      for (let row = 1; row < 4 && secondaryChoices.length < 2; row++) {
        if (usedRows.has(row)) continue;
        const choices = secondary.slots[row];
        if (Array.isArray(choices) && positiveId(choices[0])) secondaryChoices.push(choices[0]);
      }
      const page = validateRunePage(catalog, {
        primaryPathId: primary.id,
        secondaryPathId: secondary.id,
        primary: primaryChoices,
        secondary: secondaryChoices,
        shards: catalog.shardSlots.map((row) => Array.isArray(row) ? row[0] : undefined),
      });
      if (page.valid) return selected.sort((a, b) => a - b);
    }
  }
  throw new Error("Combat-rune selection cannot extend to a legal source-defined rune page");
}

const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);

/** Freeze the numeric decision, not the caller's mutable source object. */
function checkedRules(catalog: RuneCatalog, value: CombatRuneRules): CombatRuneRules {
  if (!record(value) || value.schema !== 1 || typeof value.dataset !== "string"
    || !/^\d+\.\d+$/.test(value.dataset) || typeof value.patch !== "string"
    || !/^\d+\.\d+$/.test(value.patch) || value.dataset !== catalog.dataset || value.patch !== catalog.patch) {
    throw new Error("Combat-rune rules must identify the source catalog's dataset and patch");
  }
  const lethalTempo = checkedLethalTempoRules(value.lethalTempo);
  const conqueror = checkedConquerorRules(value.conqueror);
  const grasp = checkedGraspRules(value.grasp);
  const bonePlating = checkedBonePlatingRules(value.bonePlating);
  const shieldBash = checkedShieldBashRules(value.shieldBash);
  const overgrowth = checkedOvergrowthRules(value.overgrowth);
  const aftershock = checkedAftershockRules(value.aftershock);
  const fontOfLife = checkedFontOfLifeRules(value.fontOfLife);
  const tasteOfBlood = checkedTasteOfBloodRules(value.tasteOfBlood);
  const scorch = checkedScorchRules(value.scorch);
  const cheapShot = checkedCheapShotRules(value.cheapShot);
  const revitalize = checkedRevitalizeRules(value.revitalize);
  const unflinching = checkedUnflinchingRules(value.unflinching);
  const conditioning = checkedConditioningRules(value.conditioning);
  const gatheringStorm = checkedGatheringStormRules(value.gatheringStorm);
  const absoluteFocus = checkedAbsoluteFocusRules(value.absoluteFocus);
  const transcendence = checkedTranscendenceRules(value.transcendence);
  const manaflowBand = checkedManaflowRules(value.manaflowBand);
  const axiomArcanist = checkedAxiomRules(value.axiomArcanist);
  const nimbusCloak = checkedNimbusRules(value.nimbusCloak);
  const hailOfBlades = checkedHailOfBladesRules(value.hailOfBlades);
  const electrocute = checkedElectrocuteRules(value.electrocute);
  const darkHarvest = checkedDarkHarvestRules(value.darkHarvest);
  const suddenImpact = checkedSuddenImpactRules(value.suddenImpact);
  const celerity = value.celerity;
  if (!record(celerity) || ![celerity.effectiveness, celerity.additiveBonus, celerity.additiveThreshold]
    .every(ratio => typeof ratio === "number" && Number.isFinite(ratio) && ratio > 0 && ratio < 1)) {
    throw new Error("Celerity requires reviewed movement-speed ratios");
  }
  const fleetFootwork = checkedFleetFootworkRules(value.fleetFootwork);
  const pressTheAttack = checkedPressTheAttackRules(value.pressTheAttack);
  const jackOfAllTrades = checkedJackRules(value.jackOfAllTrades);
  const magicalFootwear = checkedFootwearRules(value.magicalFootwear);
  const relentlessHunter = checkedHunterRules(value.relentlessHunter);
  const groups = {
    coupDeGrace: ["healthThreshold", "damageIncrease"],
    cutDown: ["healthThreshold", "damageIncrease"],
    lastStand: ["healthThreshold", "maximumHealthThreshold", "minimumDamageIncrease", "maximumDamageIncrease"],
    secondWind: ["duration", "missingHealthPerSecond", "tickInterval"],
    absorbLife: ["heal"],
    triumph: ["maximumHealthRatio", "missingHealthRatio", "delay", "bonusGold"],
    legendAlacrity: ["baseAttackSpeed", "attackSpeedPerStack", "pointsPerStack", "maxStacks", "championKillPoints"],
    legendHaste: ["baseHaste", "hastePerStack", "pointsPerStack", "maxStacks", "championKillPoints"],
    legendBloodline: ["baseLifeSteal", "lifeStealPerStack", "pointsPerStack", "maxStacks", "championKillPoints", "bonusHealth"],
  } as const;
  for (const [name, keys] of Object.entries(groups)) {
    const group: unknown = value[name as keyof typeof groups];
    if (!record(group)) throw new Error(`Invalid combat-rune rule ${name}`);
    for (const key of keys) {
      const amount = group[key];
      const zeroAllowed = (name === "legendHaste" && key === "baseHaste")
        || (name === "legendBloodline" && key === "baseLifeSteal");
      if (typeof amount !== "number" || !Number.isFinite(amount) || (zeroAllowed ? amount < 0 : amount <= 0)
        || (!["duration", "tickInterval", "heal", "delay", "bonusGold", "pointsPerStack", "maxStacks", "championKillPoints", "baseHaste", "hastePerStack", "bonusHealth"].includes(key) && amount > 1)) {
        throw new Error(`Invalid combat-rune rule ${name}.${key}`);
      }
    }
  }
  const presence: unknown = value.presenceOfMind;
  const presenceAmounts = ["manaRestore", "rangedManaRatio", "energyRestore", "damageCooldown", "takedownResourceRatio", "takedownDelay"] as const;
  if (!record(presence) || presence.modelLevel !== 20 || presence.maximumResourceModel !== "current-at-delivery"
    || presenceAmounts.some(key => typeof presence[key] !== "number" || !Number.isFinite(presence[key]) || (presence[key] as number) <= 0)
    || (presence.rangedManaRatio as number) > 1 || (presence.takedownResourceRatio as number) > 1
    || ![presence.damageCooldown, presence.takedownDelay].every(seconds => {
      const ticks = toTicks(seconds as number);
      return Number.isSafeInteger(ticks) && ticks > 0;
    })
    || !Number.isFinite((presence.manaRestore as number) * (presence.rangedManaRatio as number))
    || !((presence.manaRestore as number) * (presence.rangedManaRatio as number) > 0)) {
    throw new Error("Invalid combat-rune Presence of Mind numeric rules, model level or delivery policy");
  }
  if (value.lastStand.maximumHealthThreshold >= value.lastStand.healthThreshold
    || value.lastStand.minimumDamageIncrease > value.lastStand.maximumDamageIncrease) {
    throw new Error("Invalid combat-rune Last Stand threshold or damage interval");
  }
  if (value.secondWind.missingHealthModel !== "current-at-regeneration-tick"
    || value.secondWind.tickInterval > value.secondWind.duration) {
    throw new Error("Invalid combat-rune Second Wind regeneration model or interval");
  }
  if (value.triumph.missingHealthModel !== "at-native-kill-credit" || !Number.isSafeInteger(value.triumph.bonusGold)) {
    throw new Error("Invalid combat-rune Triumph snapshot model or economic reference");
  }
  for (const name of ["legendAlacrity", "legendHaste", "legendBloodline"] as const) {
    const rule = value[name];
    if (![rule.pointsPerStack, rule.maxStacks, rule.championKillPoints,
      rule.pointsPerStack * rule.maxStacks].every(Number.isSafeInteger)) {
      throw new Error(`Invalid combat-rune ${name} integer point or stack rules`);
    }
  }
  if (!Array.isArray(value.evidence) || value.evidence.length === 0
    || Array.from(value.evidence).some((entry) => !record(entry) || typeof entry.title !== "string"
      || !entry.title.trim() || !positiveId(entry.revid) || typeof entry.text !== "string" || !entry.text.trim())) {
    throw new Error("Combat-rune rules need pinned source evidence");
  }
  return {
    schema: 1, dataset: value.dataset, patch: value.patch,
    coupDeGrace: { ...value.coupDeGrace }, cutDown: { ...value.cutDown },
    lastStand: { ...value.lastStand }, secondWind: { ...value.secondWind },
    absorbLife: { ...value.absorbLife },
    pressTheAttack, fleetFootwork, lethalTempo, conqueror, grasp, bonePlating, shieldBash, overgrowth, aftershock, fontOfLife, tasteOfBlood, scorch, cheapShot, revitalize, unflinching, conditioning, gatheringStorm, absoluteFocus, transcendence, manaflowBand, axiomArcanist, celerity: { ...celerity }, nimbusCloak, hailOfBlades, electrocute, suddenImpact, darkHarvest,
    presenceOfMind: { ...value.presenceOfMind },
    triumph: { ...value.triumph },
    legendAlacrity: { ...value.legendAlacrity },
    legendHaste: { ...value.legendHaste },
    legendBloodline: { ...value.legendBloodline },
    jackOfAllTrades, magicalFootwear, relentlessHunter,
    ...(value.groupOne ? { groupOne: value.groupOne } : {}),
    evidence: value.evidence.map((entry) => ({ ...entry })),
  };
}

function checkedOptions(selection: readonly number[], value: RuneEquipOptions | undefined): RuneEquipOptions {
  if (value === undefined) value = {};
  const known = ["legendPoints", "energizedCharges", "overgrowthDeaths", "heldItems", "adaptiveType", "reviewedAdaptiveBuild", "bountyHunterStacks", "manaflowHistory", "darkHarvestSouls", "matchSeconds", "ultimateHunter", "waterwalkingRiver", "biscuits"];
  if (!record(value) || Object.keys(value).some(key => !known.includes(key))) {
    throw new Error(`Invalid combat-rune options: expected ${known.join(", ")}`);
  }
  const points = value.legendPoints;
  const legend = selection.includes(9104) ? "Legend: Alacrity" : selection.includes(9105) ? "Legend: Haste"
    : selection.includes(9103) ? "Legend: Bloodline" : undefined;
  const result: RuneEquipOptions = {};
  if (legend) {
    if (typeof points !== "number" || !Number.isSafeInteger(points) || points < 0) {
      throw new Error(`${legend} requires explicit nonnegative safe-integer starting legendPoints`);
    }
    result.legendPoints = points;
  } else if (points !== undefined) {
    throw new Error("legendPoints requires selecting Legend: Alacrity (9104), Legend: Haste (9105) or Legend: Bloodline (9103) on the same fighter");
  }
  if (selection.includes(8021)) {
    result.energizedCharges = checkedEnergizedCharges(value.energizedCharges);
  } else if (value.energizedCharges !== undefined) {
    throw new Error("energizedCharges requires selecting Fleet Footwork (8021) on the same fighter");
  }
  if (selection.includes(8451)) {
    result.overgrowthDeaths = checkedOvergrowthDeaths(value.overgrowthDeaths);
  } else if (value.overgrowthDeaths !== undefined) {
    throw new Error("overgrowthDeaths requires selecting Overgrowth (8451) on the same fighter");
  }
  if (usesMatchClock(selection)) {
    result.matchSeconds = checkedMatchSeconds(value.matchSeconds);
  } else if (value.matchSeconds !== undefined) {
    throw new Error(`matchSeconds requires selecting ${MATCH_CLOCK_RUNES} on the same fighter`);
  }
  if (selection.includes(8226)) {
    result.manaflowHistory = checkedManaflowHistory(value.manaflowHistory);
  } else if (value.manaflowHistory !== undefined) {
    throw new Error("manaflowHistory requires selecting Manaflow Band (8226) on the same fighter");
  }
  if (selection.includes(8128)) {
    result.darkHarvestSouls = checkedDarkHarvestSouls(value.darkHarvestSouls);
  } else if (value.darkHarvestSouls !== undefined) {
    throw new Error("darkHarvestSouls requires selecting Dark Harvest (8128) on the same fighter");
  }
  if (selection.includes(8345)) {
    const history = value.biscuits;
    if (!record(history) || typeof history.used !== "number" || !Array.isArray(history.consumeAt)) {
      throw new Error("Biscuit Delivery requires declared starting history and consumption times");
    }
    result.biscuits = { used: history.used, consumeAt: [...history.consumeAt] };
  } else if (value.biscuits !== undefined) {
    throw new Error("biscuits requires selecting Biscuit Delivery (8345) on the same fighter");
  }
  if (selection.includes(8106)) {
    const history = value.ultimateHunter;
    if (!record(history) || typeof history.bounties !== "number" || typeof history.opponentClaimed !== "boolean") {
      throw new Error("Ultimate Hunter requires the starting count and opponent claim");
    }
    result.ultimateHunter = { bounties: history.bounties, opponentClaimed: history.opponentClaimed };
  } else if (value.ultimateHunter !== undefined) {
    throw new Error("ultimateHunter requires selecting Ultimate Hunter (8106) on the same fighter");
  }
  if (value.waterwalkingRiver !== undefined) {
    const river = value.waterwalkingRiver;
    if (!selection.includes(8232)) throw new Error("waterwalkingRiver requires Waterwalking (8232)");
    if (river !== "all" && (!Array.isArray(river) || river.length !== 2
      || !river.every(n => typeof n === "number" && Number.isFinite(n)) || river[0] >= river[1])) {
      throw new Error("Waterwalking requires ordered finite river coordinates or the entire arena");
    }
    result.waterwalkingRiver = river === "all" ? river : [river[0], river[1]];
  }
  // Held items and the adaptive choice inform Jack of All Trades and Magical Footwear; a duel may pass them whatever it selects.
  if (value.heldItems === "build") result.heldItems = "build";
  else if (value.heldItems !== undefined) {
    if (!Array.isArray(value.heldItems) || value.heldItems.some((item) => !record(item) || typeof item.name !== "string" || typeof item.kind !== "string" || !record(item.stats)
      || Object.values(item.stats).some((amount) => typeof amount !== "number" || !Number.isFinite(amount)))) {
      throw new Error("heldItems must list items with a name, kind and finite shop stats");
    }
    result.heldItems = value.heldItems.map((item) => ({ name: item.name, kind: item.kind, stats: { ...item.stats } }));
  }
  if (value.adaptiveType !== undefined) {
    if (value.adaptiveType !== "Physical" && value.adaptiveType !== "Magic") throw new Error("adaptiveType must be Physical or Magic");
    result.adaptiveType = value.adaptiveType;
  }
  if (value.reviewedAdaptiveBuild !== undefined) {
    if (typeof value.reviewedAdaptiveBuild !== "boolean") throw new Error("reviewedAdaptiveBuild must be true or false");
    result.reviewedAdaptiveBuild = value.reviewedAdaptiveBuild;
  }
  if (value.bountyHunterStacks !== undefined) {
    if (!selection.includes(8105)) throw new Error("bountyHunterStacks requires selecting Relentless Hunter (8105) on the same fighter");
    const stacks: unknown = value.bountyHunterStacks;
    if (typeof stacks !== "number" || !Number.isSafeInteger(stacks) || stacks < 0) throw new Error("bountyHunterStacks must be a nonnegative whole number");
    result.bountyHunterStacks = stacks;
  }
  return result;
}

function hasMarker(spec: FighterSpec, marker: typeof EQUIPPED | typeof OPPOSITION): boolean {
  return (spec as RuneSpec)[marker] === true
    || Object.values(spec.forms ?? {}).some((form) => (form as RuneSpec)[marker] === true);
}

/** Preserve a caller's current-form spread (for example its purchased bonus). */
function mapCurrentForms(spec: FighterSpec, change: (form: FighterSpec) => FighterSpec): FighterSpec {
  return mapForms(spec, (form) => change(spec.forms && form.form === spec.form ? spec : form));
}

/**
 * Equip only the requested implemented effects. Their compatible page fillers
 * remain absent, and the source kit and its cyclic form graph remain reusable.
 */
export function equipRuneEffects(
  spec: FighterSpec,
  value: unknown,
  catalog: RuneCatalog,
  sourceRules: CombatRuneRules,
  sourceOptions?: RuneEquipOptions,
): EquippedRuneEffects {
  const requested = validateCombatRuneSelection(catalog, value);
  const substitute = requested.includes(8226) && spec.resourceType !== "Mana";
  const afterManaflow = substitute ? requested.map(id => id === 8226 ? 8224 : id) : requested;
  const nimbus = afterManaflow.includes(8224) && AXIOM_SUBSTITUTIONS.has(spec.championId ?? spec.id);
  const champion = spec.championId ?? spec.id;
  const glacialSubstitution = requested.includes(8351) && (champion === "Yorick" || champion === "yorick");
  const substituted = nimbus ? afterManaflow.map(id => id === 8224 ? 8275 : id) : afterManaflow;
  const selection = (glacialSubstitution ? substituted.map(id => id === 8351 ? 8369 : id) : substituted).sort((a, b) => a - b);
  if (selection.includes(8106) && (champion === "Belveth" || champion === "Samira" || spec.id === "belveth" || spec.id === "samira")) {
    throw new Error("Ultimate Hunter's replacement rune for " + spec.name + " has no manual-duel implementation");
  }
  if (substitute && sourceOptions?.manaflowHistory !== undefined) {
    throw new Error(`Manaflow Band is replaced by Axiom Arcanist for ${spec.name}. Omit the Manaflow starting history for this fighter.`);
  }
  const options = checkedOptions(selection, sourceOptions);
  if (selection.length === 0) return { spec, selection, enemyHooks: [], evidence: [], assumptions: [] };
  if (hasMarker(spec, EQUIPPED)) throw new Error("Combat runes have already been equipped on this fighter");
  const rules = checkedRules(catalog, sourceRules);
  let enemyHooks: KitHooks[] = [];
  const assumptions = new Set<string>([
    "Only the explicitly selected combat rune effects are applied; this is a compatible partial selection, not a complete rune page.",
    "Rune benefits are equipped only on the actual champion body. Owned pets can trigger their owner's effects. Health-threshold amplifiers and Second Wind do not apply to pet or clone recipients.",
    "The plain-stat allocation remains its no-rune reference; actual fights and variant comparisons include the selected effects. Rune-aware allocation and build search remain unfinished.",
  ]);
  if (substitute) assumptions.add(`${spec.name} substitutes Axiom Arcanist for Manaflow Band.`);
  if (glacialSubstitution) assumptions.add("Yorick uses First Strike in place of Glacial Augment.");
  if (nimbus) assumptions.add(`${spec.name} substitutes Nimbus Cloak for Axiom Arcanist.`);
  // The compiled form graph starts with the champion's primary stat line.
  const baseMoveSpeed = Object.values(spec.forms ?? {})[0]?.base.moveSpeed ?? spec.base.moveSpeed;
  const equipped = mapCurrentForms(spec, (form): RuneSpec => {
    const definitions = selection.map((id) => buildRuneEffect(id, form, rules, options));
    for (const definition of definitions) for (const assumption of definition.assumptions) assumptions.add(assumption);
    if (!spec.forms || form.form === spec.form) {
      const increases = definitions.flatMap(definition => definition.enemyDamageIncrease ? [definition.enemyDamageIncrease] : []);
      enemyHooks = [...definitions.flatMap(definition => definition.enemyDamageIncrease ? [] : definition.enemyHooks ?? []),
        ...outgoingRuneHooks(increases)].map(hooks => ({ ...hooks }));
    }
    const runeAbilities = definitions.flatMap(definition => definition.abilities ?? []);
    const ownHooks = definitions.flatMap((definition) => definition.hooks ? [definition.hooks] : []);
    const beforeStart = definitions.flatMap((definition) => definition.beforeStart ? [{ onStart: definition.beforeStart }] : []);
    const hooks = composeHooks(form.hooks, ownHooks, beforeStart, false);
    const outputModifier = ownHooks.find(entry => entry.abilityEffectMultiplier)?.abilityEffectMultiplier;
    if (hooks && outputModifier) hooks.abilityEffectMultiplier = outputModifier;
    const observeDamageHealth = definitions.some(definition => definition.observeDamageHealth);
    const observeDamageControl = definitions.some(definition => definition.observeDamageControl);
    const celerity = definitions.find(definition => definition.celerity)?.celerity;
    return {
      ...form, [EQUIPPED]: true,
      ...(runeAbilities.length ? { abilities: [...form.abilities, ...runeAbilities] } : {}), ...(hooks ? { hooks } : {}), ...(observeDamageControl ? { observeDamageControl: true } : {}),
      ...(observeDamageHealth ? { observeDamageHealth: true } : {}),
      ...(celerity ? { statConversions: { ...form.statConversions, celerity: Object.freeze({ ...celerity, baseMoveSpeed }) } } : {}),
    };
  });
  return {
    spec: equipped, selection: [...selection], enemyHooks,
    evidence: rules.evidence.map((entry) => ({ ...entry })), assumptions: [...assumptions],
  };
}

/** Both selected loadouts affect the correct opposing unit exactly once. */
export function runeMatchupSpecs(you: EquippedRuneEffects, enemy: EquippedRuneEffects): [FighterSpec, FighterSpec] {
  const withOpposition = (spec: FighterSpec, extra: KitHooks[]): FighterSpec => {
    if (extra.length === 0) return spec;
    if (hasMarker(spec, OPPOSITION)) throw new Error("Opposing combat-rune effects have already been applied to this fighter");
    const snapshot = extra.map((hooks) => ({ ...hooks }));
    return mapCurrentForms(spec, (form): RuneSpec => ({
      ...form, [OPPOSITION]: true, hooks: composeHooks(form.hooks, snapshot, [], false)!,
    }));
  };
  return [withOpposition(you.spec, enemy.enemyHooks), withOpposition(enemy.spec, you.enemyHooks)];
}

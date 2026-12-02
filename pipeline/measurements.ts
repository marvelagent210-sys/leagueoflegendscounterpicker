/**
 * In-game measurements (docs/IMPROVEMENT_ROADMAP.md step 2, docs/MEASUREMENTS.md): cases recorded
 * in the game's Practice Tool, each played again in the engine, so that what the model predicts
 * is checked against what the game does. A case without an observation is a planned one: the
 * checker prints what the model predicts for it, for whoever records it.
 *
 * Kinds:
 * - damage: the health a target dummy loses to one cast (or one basic attack) within a window;
 * - firstHit: the seconds from the cast's start to its first damage, read from 60 fps video;
 * - stat: one number of the champion's stat panel (attack damage, attack speed, ...), standing
 *   still before any action;
 * - cooldown: an ability's cooldown in seconds after ability haste, as its tooltip shows it.
 *
 * Both sides are level 20 with every ability at its maximum rank, as the model is. The dummy
 * stands still (zero movement speed), so every skillshot lands, and has the health, armor and
 * magic resistance the case records from the game's stat panel. The caster holds the case's
 * items and shards; the protocol's rune page (docs/MEASUREMENTS.md) has no effect on the numbers
 * measured, so it isn't modeled.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cooldownAfterHaste } from "../engine/rules/timing";
import { startAttack, startCast } from "../engine/sim/actions";
import { cooldownHasteFor } from "../engine/sim/cooldowns";
import { derive } from "../engine/sim/derived";
import { createWorld, step } from "../engine/sim/simulate";
import { DEFAULT_ENVIRONMENT, type Unit } from "../engine/sim/state";
import type { FighterSpec } from "../engine/sim/spec";
import { matchupSpecs } from "../items/equip";
import { equipRuneEffects, runeMatchupSpecs } from "../runes/effects";
import { equipShards, type ShardSelection } from "../runes/shards";
import { datasetDir } from "./config";
import { equipBuild, loadItemCatalog } from "./itemData";
import type { ItemCatalog } from "./items/records";
import { loadFighter } from "./kitData";
import { loadRuneCatalog } from "./runes/catalog";
import type { CombatRuneRules } from "../runes/effectRules";
import { loadCombatRuneRules } from "./runes/effects";
import { loadShardRules } from "./runes/shardRules";
import { findChampion, loadSimData } from "./simData";

export const MEASUREMENTS_FILE = "measurements.json";
const TICKS_PER_SECOND = 30;

export interface Observation {
  value: number;
  recordedBy: string;
  /** ISO date of the recording. */
  recordedAt: string;
  /** Game version shown in the client when recorded, such as 26.21. */
  gameVersion: string;
  /** How it was read: "dummy health before and after", "frames in a 60 fps recording", ... */
  method: string;
  /** A link to the recording or screenshots, when shared. */
  evidence?: string;
}

export interface MeasurementCase {
  id: string;
  kind: MeasurementKind;
  champion: string;
  /** The stat panel's number a stat case reads. */
  stat?: PanelStat;
  /**
   * The kit's ability key (Q, W, E, R, or a stage such as Q2), or "attack" for one basic attack;
   * several joined by "+" ("Q+attack") are done in turn, each once the one before has finished.
   */
  action: string;
  /** What to do in the Practice Tool, in words. */
  steps: string;
  setup: {
    items?: string[];
    /** Combat runes on the caster's page instead of the protocol's (docs/MEASUREMENTS.md), by id. */
    runes?: number[];
    /** Three stat shard ids; the protocol's are 5007, 5010, 5011 (haste, movement, health). */
    shards?: number[];
    /** Gap between the caster's and the dummy's hitboxes, in units: 0 is touching. */
    distance: number;
    target: { hp: number; armor: number; mr: number };
    /** Seconds after the start the damage is counted for (damage). */
    windowSeconds?: number;
  };
  /** The difference allowed: the larger of an absolute amount and a share of the observed value. */
  tolerance: { absolute: number; relative?: number };
  observed?: Observation;
}

export const MEASUREMENT_KINDS = ["damage", "firstHit", "stat", "cooldown"] as const;
export type MeasurementKind = (typeof MEASUREMENT_KINDS)[number];

/** The stat panel's numbers a stat case can read, each as the panel shows it. */
export const PANEL_STATS = ["attackDamage", "abilityPower", "armor", "magicResist", "attackSpeed", "critChance", "moveSpeed", "abilityHaste", "health"] as const;
export type PanelStat = (typeof PANEL_STATS)[number];

export interface MeasurementsFile {
  schema: 1;
  dataset: string;
  cases: MeasurementCase[];
}

export interface CaseResult {
  id: string;
  predicted: number;
  observed?: number;
  /** Observed less predicted. */
  difference?: number;
  allowed?: number;
  ok?: boolean;
}

/** The dataset's measurements, checked for shape: unique ids, known kinds, complete observations. */
export async function loadMeasurements(dataset: string): Promise<MeasurementsFile> {
  const file = JSON.parse(await readFile(path.join(datasetDir(dataset), MEASUREMENTS_FILE), "utf8")) as MeasurementsFile;
  return validateMeasurements(file, dataset);
}

export function validateMeasurements(file: MeasurementsFile, dataset: string): MeasurementsFile {
  const fail = (why: string): never => { throw new Error(`${MEASUREMENTS_FILE}: ${why}`); };
  if (file.schema !== 1 || file.dataset !== dataset || !Array.isArray(file.cases)) fail("schema, dataset or cases differ");
  const ids = new Set<string>();
  for (const entry of file.cases) {
    if (!/^[a-z0-9-]+$/.test(entry.id) || ids.has(entry.id)) fail(`case id "${entry.id}" is malformed or repeated`);
    ids.add(entry.id);
    if (!MEASUREMENT_KINDS.includes(entry.kind)) fail(`${entry.id}: unknown kind ${String(entry.kind)}`);
    if (entry.kind === "stat" && !PANEL_STATS.includes(entry.stat!)) fail(`${entry.id}: a stat case names one of ${PANEL_STATS.join(", ")}`);
    if (entry.kind !== "stat" && entry.stat !== undefined) fail(`${entry.id}: only a stat case names a stat`);
    if (entry.kind === "damage" && !(entry.setup.windowSeconds! > 0)) fail(`${entry.id}: a damage case needs a window`);
    const t = entry.setup.target;
    if (!(t.hp > 0) || !(t.armor >= 0) || !(t.mr >= 0) || !(entry.setup.distance >= 0)) fail(`${entry.id}: the target or distance is invalid`);
    if (!(entry.tolerance.absolute >= 0)) fail(`${entry.id}: the tolerance is invalid`);
    const o = entry.observed;
    if (o && (!Number.isFinite(o.value) || !o.recordedBy || !/^\d{4}-\d{2}-\d{2}/.test(o.recordedAt) || !o.gameVersion || !o.method)) {
      fail(`${entry.id}: an observation needs its value, who recorded it, when, the game version and how`);
    }
  }
  return file;
}

function dummy(target: MeasurementCase["setup"]["target"]): FighterSpec {
  return {
    id: "target-dummy", name: "Target dummy",
    base: {
      hp: target.hp, hpRegen: 0, resource: 0, resourceRegen: 0, armor: target.armor, mr: target.mr, ad: 0,
      attackSpeed: { base: 0.625, ratio: 0.625, bonus: 0 }, windup: { percent: 0.3, modifier: 1 },
      moveSpeed: 0, radius: 65, pathingRadius: 35, critDamageModifier: 1,
    },
    attack: { range: 125, ranged: false, projectile: false },
    abilities: [],
  };
}

export interface MeasurementContext {
  data: Awaited<ReturnType<typeof loadSimData>>;
  items: ItemCatalog;
  shards: { catalog: Awaited<ReturnType<typeof loadRuneCatalog>>; rules: Awaited<ReturnType<typeof loadShardRules>> };
  combat: CombatRuneRules;
}

export async function measurementContext(dataset: string): Promise<MeasurementContext> {
  const data = await loadSimData(dataset);
  const catalog = await loadRuneCatalog(path.join(datasetDir(dataset), "rune-sources"));
  return { data, items: await loadItemCatalog(dataset), shards: { catalog, rules: await loadShardRules(dataset, catalog) }, combat: await loadCombatRuneRules(dataset, catalog) };
}

/** What the engine predicts for a case: the damage in its window, or the seconds to its first hit. */
export async function predict(entry: MeasurementCase, context: MeasurementContext): Promise<number> {
  const champion = findChampion(context.data.champions, entry.champion);
  let spec = (await loadFighter(context.data.dataset, champion)).spec;
  const items = entry.setup.items ?? [];
  if (entry.setup.shards) {
    spec = equipShards(spec, entry.setup.shards as ShardSelection, context.shards.catalog, context.shards.rules, { adaptiveType: champion.adaptiveType, withItems: items.length > 0 }).spec;
  }
  // The case's combat runes, if any: the Practice Tool page with them in place of the protocol's.
  const none = (fighter: FighterSpec) => ({ spec: fighter, selection: [], enemyHooks: [], evidence: [], assumptions: [] });
  const runes = entry.setup.runes?.length ? equipRuneEffects(spec, entry.setup.runes, context.shards.catalog, context.combat, {}) : none(spec);
  const [paged, dummySpec] = runeMatchupSpecs(runes, none(dummy(entry.setup.target)));
  const [self, target] = matchupSpecs(equipBuild(paged, items, context.items), equipBuild(dummySpec, [], context.items));
  // A Practice Tool lane, as measured: no walls, minions, brush or set-up lane (Teemo's mushroom).
  const world = createWorld({
    fighters: [self, target], distance: entry.setup.distance, modes: ["idle", "idle"],
    settings: { log: false, environment: { ...DEFAULT_ENVIRONMENT, walls: false, minions: false, laneSetup: false, brush: false } },
  });
  const idle = () => undefined;
  // Let start-of-fight effects settle before the action.
  step(world, [idle, idle]);
  const caster = world.units[0];
  if (entry.kind === "stat") return panelStat(caster, entry.stat!);
  if (entry.kind === "cooldown") {
    const ability = caster.spec.abilities.find((candidate) => candidate.key === entry.action);
    if (!ability) throw new Error(`${entry.id}: ${champion.name} has no ability ${entry.action} (has ${caster.spec.abilities.map((a) => a.key).join(", ")})`);
    return cooldownAfterHaste(ability.cooldownFor?.(caster) ?? ability.cooldown, cooldownHasteFor(caster, ability));
  }
  const before = world.units[1].totals.damageTaken;
  const start = world.tick;
  const actions = entry.action.split("+").map((part) => part.trim());
  for (const action of actions) {
    if (action === "attack") continue;
    if (!caster.spec.abilities.some((candidate) => candidate.key === action)) {
      throw new Error(`${entry.id}: ${champion.name} has no ability ${action} (has ${caster.spec.abilities.map((a) => a.key).join(", ")})`);
    }
  }
  const act = (action: string) => {
    if (action === "attack") startAttack(world, caster);
    else startCast(world, caster, caster.spec.abilities.find((candidate) => candidate.key === action)!);
  };
  act(actions[0]!);
  let next = 1;
  const limit = start + Math.ceil((entry.setup.windowSeconds ?? 5) * TICKS_PER_SECOND);
  while (world.tick < limit && !world.result) {
    step(world, [idle, idle]);
    // The next action starts once the caster is free again (its cast or attack wind-up done).
    if (next < actions.length && !caster.action) act(actions[next++]!);
    if (entry.kind === "firstHit" && world.units[1].totals.damageTaken > before) return (world.tick - start) / TICKS_PER_SECOND;
  }
  if (entry.kind === "firstHit") throw new Error(`${entry.id}: no damage within ${entry.setup.windowSeconds ?? 5} seconds`);
  return world.units[1].totals.damageTaken - before;
}

/** A stat panel number, as the panel shows it: resistances and damage in total, rates as fractions. */
function panelStat(unit: Unit, stat: PanelStat): number {
  const d = derive(unit);
  switch (stat) {
    case "attackDamage": return d.ad;
    case "abilityPower": return d.ap;
    case "armor": return d.armor.base + d.armor.bonus;
    case "magicResist": return d.mr.base + d.mr.bonus;
    case "attackSpeed": return d.attackSpeed;
    case "critChance": return d.critChance;
    case "moveSpeed": return d.moveSpeed;
    case "abilityHaste": return d.abilityHaste;
    case "health": return d.maxHp;
  }
}

/** Every case's prediction, and for the observed ones whether it is within tolerance. */
export async function checkMeasurements(file: MeasurementsFile, context: MeasurementContext): Promise<CaseResult[]> {
  const results: CaseResult[] = [];
  for (const entry of file.cases) {
    const predicted = await predict(entry, context);
    if (!entry.observed) {
      results.push({ id: entry.id, predicted });
      continue;
    }
    const observed = entry.observed.value;
    const allowed = Math.max(entry.tolerance.absolute, (entry.tolerance.relative ?? 0) * Math.abs(observed));
    const difference = observed - predicted;
    results.push({ id: entry.id, predicted, observed, difference, allowed, ok: Math.abs(difference) <= allowed + 1e-9 });
  }
  return results;
}

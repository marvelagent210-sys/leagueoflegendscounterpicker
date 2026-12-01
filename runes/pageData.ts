/**
 * The stored rune pages (data/<dataset>/rune-pages.json) as the plain-stat duels play them, in
 * the pipeline's simulation worker and in the browser alike, so that a live fight matches the
 * precomputed one. The browser's bundle (web data rune-pages.json) holds the rune catalog, the
 * compiled combat rules and every champion's page; the shards' rules come from the stat-shard
 * bundle (runes/shardData.ts).
 */
import type { FighterSpec } from "../engine/sim/spec";
import type { RuneCatalog } from "./catalog";
import type { CombatRuneRules } from "./effectRules";
import { type EquippedRuneEffects, equipRuneEffects, runeMatchupSpecs } from "./effects";
import { validateRunePage, type RunePage } from "./pages";
import { LATE_GAME, type RuneGameState, runeState } from "./gameState";
import type { StatShardData } from "./shardData";
import { type ShardSelection, equipShards } from "./shards";

export interface RunePageData {
  schema: 1;
  dataset: string;
  patch: string;
  /** The simulation this bundle was exported with, when exported for the browser. */
  simulationFingerprint?: string;
  catalog: RuneCatalog;
  combat: CombatRuneRules;
  pages: Record<string, RunePage>;
  /** The declared game state the runes with history start from (runes/pageState.ts). */
  state: readonly string[];
}

const object = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === "object" && !Array.isArray(value);

/** A bundle read from a file or the network, checked: its identity, and every page legal by the catalog's layout. */
export function validateRunePageData(value: unknown, expectedDataset: string, expectedPatch?: string, expectedFingerprint?: string): RunePageData {
  const fail = (reason: string): never => { throw new Error(`Rune pages: ${reason}`); };
  if (!object(value) || value.schema !== 1 || value.dataset !== expectedDataset) fail("dataset or schema differs");
  const data = value as unknown as RunePageData;
  if (expectedPatch !== undefined && data.patch !== expectedPatch) fail("patch differs");
  if (expectedFingerprint !== undefined && data.simulationFingerprint !== expectedFingerprint) fail("source revision differs");
  if (!object(data.catalog) || data.catalog.dataset !== expectedDataset || data.catalog.patch !== data.patch) fail("catalog identity differs");
  if (!object(data.combat) || data.combat.dataset !== expectedDataset || data.combat.patch !== data.patch) fail("combat rules' identity differs");
  if (!object(data.pages) || !Array.isArray(data.state)) fail("pages and their game state are required");
  for (const [id, page] of Object.entries(data.pages)) {
    const checked = validateRunePage(data.catalog, page);
    if (!checked.valid) fail(`${id}'s page is not legal: ${checked.issues.join("; ")}`);
  }
  return data;
}

/** The runes of a page, keystone first, without its shards. */
export function pageRuneIds(page: RunePage): number[] {
  return [...page.primary, ...page.secondary];
}

/**
 * A plain-stat fighter with its champion's page: the page's shards (or `shards`, a selection
 * that replaces them), then its runes with the stored game state. A champion without a page is
 * left as it is.
 */
export function equipPlainPage(
  spec: FighterSpec,
  champion: { id: string; adaptiveType: "Physical" | "Magic" },
  data: RunePageData,
  shardData: Pick<StatShardData, "catalog" | "rules">,
  shards?: ShardSelection,
  /** The game stage's rune history; the stored results' (late game) by default. */
  state: RuneGameState = LATE_GAME,
): EquippedRuneEffects {
  const page = data.pages[champion.id];
  if (!page) {
    const equipped = shards ? equipShards(spec, shards, shardData.catalog, shardData.rules, { adaptiveType: champion.adaptiveType }) : undefined;
    return { spec: equipped?.spec ?? spec, selection: [], enemyHooks: [], evidence: [], assumptions: equipped?.assumptions ?? [] };
  }
  const withShards = equipShards(spec, shards ?? (page.shards as ShardSelection), shardData.catalog, shardData.rules, { adaptiveType: champion.adaptiveType }).spec;
  const runes = pageRuneIds(page);
  return equipRuneEffects(withShards, runes, data.catalog, data.combat, runeState(data.combat, runes, spec.resourceType, state));
}

/**
 * Both sides' kit variants with their pages (`equip`), each holding the other side's effects on
 * it: the other side's first variant's, as the duel command pairs them.
 */
export function pagedVariants<T extends { spec: FighterSpec }>(
  mine: readonly T[],
  theirs: readonly T[],
  equip: (spec: FighterSpec, side: 0 | 1) => EquippedRuneEffects,
): [T[], T[]] {
  const a = mine.map((variant) => equip(variant.spec, 0));
  const b = theirs.map((variant) => equip(variant.spec, 1));
  if (!a[0] || !b[0]) throw new Error("pagedVariants: a side has no kit");
  return [
    mine.map((variant, i) => ({ ...variant, spec: runeMatchupSpecs(a[i]!, b[0]!)[0] })),
    theirs.map((variant, j) => ({ ...variant, spec: runeMatchupSpecs(a[0]!, b[j]!)[1] })),
  ];
}

/**
 * Each champion's rune page for the stored results (docs/IMPROVEMENT_ROADMAP.md step 6): chosen
 * once per champion, by screen fights against a fixed sample of opponents, each side holding the
 * items and summoner spells the committed build matrix gives it in that pairing.
 *
 * - A page is legal by the source layout (runes/pages.ts) and holds only runes with a duel
 *   implementation or none (runes/effectIds.ts); Guardian, which has neither, is never chosen.
 *   Jack of All Trades and Magical Footwear read the build each side holds when the fight
 *   starts (runes/pageState.ts), Jack with the champion's adaptive type.
 * - The search is greedy. Every keystone is screened first, with its path's first runes that have
 *   a duel effect (startingRunes) and the secondary path that does best with the path's first
 *   keystone, each secondary with its first pair of runes with duel effects (startingPair). Then
 *   the best few keystones' rows are searched one by one, then the secondary path and its two
 *   runes, and the shards slot by slot. The first screen starts every path with runes that work,
 *   so that it ranks the keystones rather than the rows around them: with each row's first rune,
 *   Domination started with four runes without a duel effect and Precision with five that work
 *   (ACCURACY.md, "Real builds and pages in our own fights").
 * - A screen is the loadout search's (pipeline/loadouts/search.ts): the all-in scenarios with one
 *   branch each, one fight each, with health margins, averaged over the sample. The opponents
 *   fight without runes on this first pass.
 * - The runes that need history take the stored game state (runes/pageState.ts).
 * - Pages with purchased-stat adaptive runes or the adaptive shard need every sampled build to
 *   pass the adaptive shard's review (pipeline/runes/itemEligibility.ts); otherwise they're left
 *   out for that champion.
 *
 * The result is the best page the greedy search found within the model, not a proven optimum.
 */
import { SCENARIO_WEIGHTS, runScenarios } from "../../engine/sim/scenarios";
import type { FighterSpec } from "../../engine/sim/spec";
import { matchupSpecs } from "../../items/equip";
import type { RuneCatalog } from "../../runes/catalog";
import { NO_DUEL_EFFECT_RUNE_IDS, MANUAL_COMBAT_RUNE_IDS } from "../../runes/effectIds";
import type { CombatRuneRules } from "../../runes/effectRules";
import { equipRuneEffects, runeMatchupSpecs, type EquippedRuneEffects } from "../../runes/effects";
import { validateRunePage, type RunePage } from "../../runes/pages";
import { storedRuneState } from "../../runes/pageState";
import type { ShardRules } from "../../runes/shardRules";
import { equipShards, type ShardSelection } from "../../runes/shards";
import { type PagesFile, loadStoredPages, pageNeedsReview, pageRunes } from "./storedPages";
import { type LoadoutFighter, equipBuild } from "../itemData";
import type { ItemCatalog } from "../items/records";
import type { SpellCatalog } from "../summoners/records";
import type { AdaptiveItemEligibility } from "./itemEligibility";

export { type PagesFile, loadStoredPages, pageNeedsReview, pageRunes };

/** The opponents every champion's page is screened against: spread across the champion list. */
export const SAMPLE_SIZE = 12;

export function pageSample(ids: readonly string[], self: string, size = SAMPLE_SIZE): string[] {
  const sorted = [...ids].sort();
  const step = sorted.length / size;
  const picked: string[] = [];
  for (let i = 0; i < size; i++) {
    let at = Math.floor(i * step + step / 2);
    while (sorted[at % sorted.length] === self || picked.includes(sorted[at % sorted.length]!)) at++;
    picked.push(sorted[at % sorted.length]!);
  }
  return picked;
}

export interface PageCatalogs {
  runes: RuneCatalog;
  combat: CombatRuneRules;
  shards: ShardRules;
  items: ItemCatalog;
  spells: SpellCatalog;
}

/** One side of a sampled pairing: the champion's kit and what the build matrix gives it there. */
export interface PageFighter {
  spec: FighterSpec;
  adaptiveType: "Physical" | "Magic";
  build: string[];
  spells: string[];
  /** The build's adaptive review, when it passed; undefined when it didn't. */
  eligibility: AdaptiveItemEligibility | undefined;
}

/** Runes a page may hold: implemented in duels or without a duel effect. */
export function pageCandidate(id: number): boolean {
  // Jack of All Trades and Magical Footwear read the build equipped after the page (runes/pageState.ts).
  return (MANUAL_COMBAT_RUNE_IDS as readonly number[]).includes(id) || NO_DUEL_EFFECT_RUNE_IDS.includes(id);
}

/** Whether a rune does anything in a duel: it isn't one of the runes without a duel effect. */
export function hasDuelEffect(id: number): boolean {
  return !NO_DUEL_EFFECT_RUNE_IDS.includes(id);
}

/**
 * A primary path's runes for the keystones' first screen, keystone row first: each row's first
 * rune with a duel effect, or its first rune where none has one (Domination's second row). Undefined
 * when a row has no candidate.
 */
export function startingRunes(rows: readonly (readonly number[])[]): number[] | undefined {
  const runes = rows.map((row) => row.find(hasDuelEffect) ?? row[0]);
  return runes.length === 4 && runes.every((id) => id !== undefined) ? (runes as number[]) : undefined;
}

/** A secondary path's pair for the first screen: its first legal pair of runes with duel effects, or its first pair. */
export function startingPair(rows: readonly (readonly number[])[]): [number, number] | undefined {
  const pairs = secondaryPairs(rows);
  return pairs.find(([x, y]) => hasDuelEffect(x) && hasDuelEffect(y)) ?? pairs[0];
}

/** A side with its page (none: no runes or shards) equipped, before items. */
export function equipPage(side: PageFighter, page: RunePage | undefined, catalogs: PageCatalogs): EquippedRuneEffects {
  if (!page) return { spec: side.spec, selection: [], enemyHooks: [], evidence: [], assumptions: [] };
  if (pageNeedsReview(page) && side.build.length > 0 && !side.eligibility) {
    throw new Error("This page compares purchased AD with AP and the build didn't pass the adaptive review");
  }
  const withShards = equipShards(side.spec, page.shards as ShardSelection, catalogs.runes, catalogs.shards, {
    adaptiveType: side.adaptiveType, withItems: side.build.length > 0,
    ...(side.eligibility ? { adaptiveItemEligibility: side.eligibility } : {}),
  }).spec;
  const runes = pageRunes(page);
  return equipRuneEffects(withShards, runes, catalogs.runes, catalogs.combat, storedRuneState(catalogs.combat, runes, side.spec.resourceType));
}

/** Both sides with their pages, then their items and spells, ready for a fight. */
export function pagedFighters(you: PageFighter, yourPage: RunePage | undefined, enemy: PageFighter, enemyPage: RunePage | undefined, catalogs: PageCatalogs): [LoadoutFighter, LoadoutFighter] {
  const [a, b] = runeMatchupSpecs(equipPage(you, yourPage, catalogs), equipPage(enemy, enemyPage, catalogs));
  const hold = (spec: FighterSpec, side: PageFighter) => equipBuild(spec, side.build, catalogs.items, { spells: { names: side.spells, catalog: catalogs.spells } });
  return [hold(a, you), hold(b, enemy)];
}

/**
 * A page's screen in one pairing: every scenario the rankings play (runScenarios), one branch
 * each, weighted as the rankings weigh them, so the trades, spacing and escapes count as well as
 * the all-ins. The all-ins add each fight's health margin (the chooser's expected health left,
 * less the enemy's), as the loadout search's screen does: many pages win them outright, and the
 * margin tells those apart. A scenario that doesn't apply leaves the weighting.
 */
export function screen(mine: LoadoutFighter, theirs: LoadoutFighter): number {
  const result = runScenarios(...matchupSpecs(mine, theirs), { settings: { maxBranches: 1 } });
  let total = 0, weights = 0;
  for (const scenario of result.scenarios) {
    if (scenario.score === undefined) continue;
    const allIn = scenario.id === "youEngage" || scenario.id === "enemyEngages" || scenario.id === "brawl";
    const margin = allIn && scenario.outcomes.length > 0
      ? scenario.outcomes.reduce((sum, outcome) => sum + outcome.hp[0] - outcome.hp[1], 0) / scenario.outcomes.length : 0;
    total += SCENARIO_WEIGHTS[scenario.id] * (scenario.score + margin);
    weights += SCENARIO_WEIGHTS[scenario.id];
  }
  return weights > 0 ? total / weights : 0;
}

/** Runes on a page without a duel effect: on an exact tie, the page with fewer of them wins. */
function idle(page: RunePage): number {
  return pageRunes(page).filter((id) => !hasDuelEffect(id)).length;
}

/** Each path's candidate runes by row, its allowed secondary paths, and the shard slots. */
interface Layout {
  paths: Map<number, number[][]>;
  secondaries: Map<number, number[]>;
  shardSlots: number[][];
}

function layoutOf(catalog: RuneCatalog): Layout {
  const paths = new Map<number, number[][]>();
  const secondaries = new Map<number, number[]>();
  for (const path of catalog.paths) {
    paths.set(path.id, path.slots.map((row) => row.filter(pageCandidate)));
    secondaries.set(path.id, path.allowedSecondaryPathIds);
  }
  return { paths, secondaries, shardSlots: catalog.shardSlots.map((row) => [...row]) };
}

/** The legal pairs of a secondary path's rows 1-3 (two different rows), in order. */
function secondaryPairs(rows: readonly (readonly number[])[]): Array<[number, number]> {
  const pairs: Array<[number, number]> = [];
  for (let i = 1; i < 4; i++) for (let j = i + 1; j < 4; j++) for (const x of rows[i]!) for (const y of rows[j]!) pairs.push([x, y]);
  return pairs;
}

export interface PageScreen {
  page: RunePage;
  score: number;
}

export interface SearchedPage {
  page: RunePage;
  score: number;
  /** Pages screened, in order, with their average screen. */
  screens: PageScreen[];
  fights: number;
  seconds: number;
  /** With a previous page: whether it was kept, no other page beating it by more than the margin. */
  kept?: boolean;
}

export interface PageSearchOptions {
  /** Keystones whose rows are searched after the first screen. */
  keepKeystones?: number;
  /**
   * The champion's page before (the previous search's): it is screened too, searched from like the
   * best keystones, and kept unless another page beats it by more than `margin`.
   */
  previous?: RunePage;
  /** How much better, in average screen score (-1 to 1), another page must be to replace `previous`. */
  margin?: number;
}

/** The margin a new page must clear to replace the previous one: pages within it are as good, given the screen's noise. */
export const PAGE_MARGIN = 0.02;

/**
 * The champion's page: `sample` holds one pairing per sampled opponent, the champion first.
 * Pages that can't be equipped for this champion (a substitution without a duel implementation,
 * an unreviewed build) are skipped.
 */
export function searchPage(sample: ReadonlyArray<[PageFighter, PageFighter]>, catalogs: PageCatalogs, options: PageSearchOptions = {}): SearchedPage {
  const keep = options.keepKeystones ?? 2;
  const started = performance.now();
  const layout = layoutOf(catalogs.runes);
  const screens: PageScreen[] = [];
  const seen = new Map<string, number>();
  let fights = 0;
  const value = (page: RunePage): number => {
    const key = JSON.stringify(page);
    const known = seen.get(key);
    if (known !== undefined) return known;
    let score = Number.NEGATIVE_INFINITY;
    if (validateRunePage(catalogs.runes, page).valid) {
      try {
        let total = 0;
        for (const [mine, theirs] of sample) {
          total += screen(...pagedFighters(mine, page, theirs, undefined, catalogs));
          fights++;
        }
        score = total / sample.length;
      } catch {
        score = Number.NEGATIVE_INFINITY;
      }
    }
    seen.set(key, score);
    if (Number.isFinite(score)) screens.push({ page, score });
    return score;
  };
  const bestOf = (pages: RunePage[]): { page: RunePage; score: number } | undefined => {
    let found: { page: RunePage; score: number } | undefined;
    for (const page of pages) {
      const score = value(page);
      if (!Number.isFinite(score)) continue;
      const tied = found !== undefined && Math.abs(score - found.score) <= 1e-12;
      if (!found || score > found.score + 1e-12 || (tied && idle(page) < idle(found.page))) found = { page, score };
    }
    return found;
  };
  // Where a sampled build can't take the adaptive shard, the starting pages hold each row's first other shard.
  const unreviewed = sample.some(([mine]) => mine.build.length > 0 && !mine.eligibility);
  const defaultShards = layout.shardSlots.map((row) => (unreviewed ? row.find((id) => id !== 5008) : row[0])!) as [number, number, number];
  // Every keystone, with its path's starting runes and the secondary path that does best with the
  // path's first keystone that can be equipped, each secondary with its starting pair.
  const starts: RunePage[] = [];
  for (const [pathId, rows] of layout.paths) {
    const runes = startingRunes(rows);
    if (!runes) continue;
    const startOf = (keystone: number, secondaryPathId: number, secondary: [number, number]): RunePage => ({
      primaryPathId: pathId, secondaryPathId, primary: [keystone, runes[1]!, runes[2]!, runes[3]!], secondary, shards: defaultShards,
    });
    const secondaries = layout.secondaries.get(pathId)!.flatMap((secondaryId) => {
      const pair = startingPair(layout.paths.get(secondaryId)!);
      return pair ? [[secondaryId, pair] as const] : [];
    });
    let secondary: RunePage | undefined;
    for (const keystone of rows[0]!) {
      secondary = bestOf(secondaries.map(([secondaryId, pair]) => startOf(keystone, secondaryId, pair)))?.page;
      if (secondary) break;
    }
    if (!secondary) continue;
    for (const keystone of rows[0]!) starts.push(startOf(keystone, secondary.secondaryPathId, secondary.secondary as [number, number]));
  }
  const ranked = starts.map((page) => ({ page, score: value(page) })).filter((entry) => Number.isFinite(entry.score)).sort((a, b) => b.score - a.score);
  if (ranked.length === 0) throw new Error("No rune page could be equipped for this champion");
  let overall: { page: RunePage; score: number } = ranked[0]!;
  // The previous page, if it can still be equipped: a start of its own, refined like the others.
  const before = options.previous && validateRunePage(catalogs.runes, options.previous).valid ? { page: options.previous, score: value(options.previous) } : undefined;
  const refined = [...ranked.slice(0, keep), ...(before && Number.isFinite(before.score) ? [before] : [])];
  for (const start of refined) {
    let current = start;
    const rows = layout.paths.get(current.page.primaryPathId)!;
    for (const row of [1, 2, 3] as const) {
      current = bestOf(rows[row]!.map((id) => ({ ...current.page, primary: current.page.primary.map((x, i) => (i === row ? id : x)) as RunePage["primary"] }))) ?? current;
    }
    // The secondary path, each with its starting pair; then that path's pairs.
    current = bestOf(layout.secondaries.get(current.page.primaryPathId)!.flatMap((secondaryId) => {
      const pair = startingPair(layout.paths.get(secondaryId)!);
      return pair ? [{ ...current.page, secondaryPathId: secondaryId, secondary: pair }] : [];
    })) ?? current;
    current = bestOf(secondaryPairs(layout.paths.get(current.page.secondaryPathId)!).map((pair) => ({ ...current.page, secondary: pair }))) ?? current;
    for (const slot of [0, 1, 2] as const) {
      current = bestOf(layout.shardSlots[slot]!.map((id) => ({ ...current.page, shards: current.page.shards.map((x, i) => (i === slot ? id : x)) as RunePage["shards"] }))) ?? current;
    }
    if (current.score > overall.score + 1e-12) overall = current;
  }
  // Pages within the margin are as good as each other: the previous one stays, so a page changes
  // only when another is clearly better, not when the screen's noise reorders near-equal pages.
  const kept = before !== undefined && Number.isFinite(before.score) && overall.score <= before.score + (options.margin ?? PAGE_MARGIN);
  const chosen = kept ? before : overall;
  return { page: chosen.page, score: chosen.score, screens, fights, seconds: (performance.now() - started) / 1000, ...(before ? { kept } : {}) };
}

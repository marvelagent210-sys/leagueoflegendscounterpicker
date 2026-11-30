/**
 * How firmly a ranking of counters holds (docs/IMPROVEMENT_ROADMAP.md step 7): the ranks each
 * pick takes when the scenario weights move, each between half and double the one set, over a
 * fixed, seeded sample of such weights (so the same ranking always shows the same ranges). A pick
 * whose rank stays put is ahead on the fights themselves; one whose range spans its neighbours'
 * ranks is ahead only under some readings of what matters in a lane.
 *
 * The scores are reweighed from the stored scenario scores (blend), so a kit with variants keeps
 * the variant chosen under the weights set (Udyr's rank split may choose another under others).
 */
import { SCENARIOS, type ScenarioId } from "../../engine/sim/scenarios";
import { blend } from "./settings";

export interface StabilityRow {
  id: string;
  scenarios: ReadonlyArray<number | null>;
}

export interface RankStability {
  /** The best and worst ranks the pick takes, 1-based, over the middle 90% of the samples. */
  best: number;
  worst: number;
  /** The share of samples in which the pick stays ahead of the next pick down (1 for the last). */
  aheadOfNext: number;
}

/** Each weight between 1/SPREAD and SPREAD times the one set. */
export const SPREAD = 2;
export const SAMPLES = 400;

/** A small seeded generator (mulberry32): the same samples every time. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The sampled weights around `weights`: each scaled by a factor between 1/spread and spread, log-uniformly. */
export function nearbyWeights(weights: Record<ScenarioId, number>, samples = SAMPLES, spread = SPREAD, seed = 1): Array<Record<ScenarioId, number>> {
  const random = seeded(seed);
  return Array.from({ length: samples }, () => Object.fromEntries(SCENARIOS.map((id) => [id, weights[id] * spread ** (2 * random() - 1)])) as Record<ScenarioId, number>);
}

/**
 * Each row's ranks over the nearby weights, keyed by id. `rows` is the ranking as shown, best
 * first; ties keep their order there.
 */
export function rankStability(rows: readonly StabilityRow[], weights: Record<ScenarioId, number>, samples = SAMPLES, spread = SPREAD): Map<string, RankStability> {
  const n = rows.length;
  const ranks = rows.map(() => [] as number[]);
  const ahead = rows.map(() => 0);
  const order = rows.map((_, i) => i);
  for (const sample of nearbyWeights(weights, samples, spread)) {
    const scores = rows.map((row) => blend([...row.scenarios], sample));
    const sorted = [...order].sort((a, b) => scores[b]! - scores[a]! || a - b);
    sorted.forEach((row, rank) => ranks[row]!.push(rank + 1));
    for (let i = 0; i + 1 < n; i++) if (scores[i]! > scores[i + 1]! || (scores[i] === scores[i + 1])) ahead[i]!++;
  }
  const quantile = (values: number[], q: number) => {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted[Math.min(sorted.length - 1, Math.max(0, Math.round(q * (sorted.length - 1))))]!;
  };
  return new Map(rows.map((row, i) => [row.id, {
    best: quantile(ranks[i]!, 0.05),
    worst: quantile(ranks[i]!, 0.95),
    aheadOfNext: i + 1 < n ? ahead[i]! / samples : 1,
  }]));
}

/** How many of the first `count` picks keep their exact place over the middle 90% of the samples. */
export function settledTop(rows: readonly StabilityRow[], stability: Map<string, RankStability>, count: number): number {
  return rows.slice(0, count).filter((row, i) => {
    const entry = stability.get(row.id);
    return entry !== undefined && entry.best === i + 1 && entry.worst === i + 1;
  }).length;
}

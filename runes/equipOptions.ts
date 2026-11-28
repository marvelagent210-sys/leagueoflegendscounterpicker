export interface ManaflowHistory {
  stacks: number;
  /** Seconds until a stack is ready or, at full stacks, until the next recovery pulse. */
  timerSeconds: number;
}

/** Each fighter supplies the starting history required by their selected runes. */
export interface RuneEquipOptions {
  legendPoints?: number;
  /** Explicit pre-duel Energized history for Fleet Footwork, from 0 through 100. */
  energizedCharges?: number;
  /** Qualifying deaths already absorbed by Overgrowth before the duel. */
  overgrowthDeaths?: number;
  /** Elapsed match time at duel start for Gathering Storm and Conditioning. */
  matchSeconds?: number;
  manaflowHistory?: ManaflowHistory;
  /** Dark Harvest Souls already collected before the duel. */
  darkHarvestSouls?: number;
  biscuits?: { used: number; consumeAt: readonly number[] };
  ultimateHunter?: { bounties: number; opponentClaimed: boolean };
  /** River coordinates on the duel's simulation line. Omitted means dry terrain. */
  waterwalkingRiver?: "all" | readonly [number, number];
}

export const MATCH_CLOCK_RUNES = "Gathering Storm (8236), Conditioning (8429) or Biscuit Delivery (8345)";

export function usesMatchClock(selection: readonly number[] | undefined): boolean {
  return selection?.some(id => id === 8236 || id === 8429 || id === 8345) ?? false;
}

export function checkedMatchSeconds(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error("A match-clock rune requires an explicit finite nonnegative matchSeconds");
  }
  return value;
}

/** An item a fighter holds, as Jack of All Trades and Magical Footwear read it: its name, kind and shop stats. */
export interface HeldItem {
  name: string;
  kind: string;
  stats: Readonly<Record<string, number>>;
}

export interface ManaflowHistory {
  stacks: number;
  /** Seconds until a stack is ready or, at full stacks, until the next recovery pulse. */
  timerSeconds: number;
}

/** Each fighter supplies the starting history required by their selected runes. */
export interface RuneEquipOptions {
  /**
   * The items the fighter holds (after Tear transformations); required by Jack of All Trades and
   * Magical Footwear, [] without items. "build": read at the fight's start from the items equipped
   * on the fighter after the runes (FighterSpec.heldItems), as the build matrices and the page
   * search equip a page before the build they search.
   */
  heldItems?: readonly HeldItem[] | "build";
  /** The champion's adaptive type, for Jack of All Trades' adaptive force; the fighter's own (FighterSpec.adaptiveType, from its champion record) by default. */
  adaptiveType?: "Physical" | "Magic";
  /** The held build passed the adaptive shard's fixed-build review (pipeline/runes/itemEligibility.ts). */
  reviewedAdaptiveBuild?: boolean;
  /** Relentless Hunter's Bounty Hunter stacks before the duel (0 to 5; 5 by default). */
  bountyHunterStacks?: number;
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

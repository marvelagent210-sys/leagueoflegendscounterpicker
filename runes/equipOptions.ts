/** An item a fighter holds, as Jack of All Trades and Magical Footwear read it: its name, kind and shop stats. */
export interface HeldItem {
  name: string;
  kind: string;
  stats: Readonly<Record<string, number>>;
}

/** Each fighter supplies the starting history required by their selected runes. */
export interface RuneEquipOptions {
  /** The items the fighter holds (after Tear transformations); required by Jack of All Trades and Magical Footwear, [] without items. */
  heldItems?: readonly HeldItem[];
  /** The champion's adaptive type, for Jack of All Trades' adaptive force. */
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
}

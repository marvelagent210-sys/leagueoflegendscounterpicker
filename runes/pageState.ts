/**
 * The game state the stored results assume for the runes that need history: mid to late game, to
 * go with the level-20 fight. Each value is a declared assumption, not a measurement.
 */
import type { CombatRuneRules } from "./effectRules";
import type { RuneEquipOptions } from "./equipOptions";

/** Elapsed match time at the duel's start: 25 minutes. */
export const STORED_MATCH_SECONDS = 1500;
/** Dark Harvest Souls collected before the duel. The rune has no cap; ten is a mid-to-late count. */
export const STORED_DARK_HARVEST_SOULS = 10;

/** One entry per assumption, as the docs and the pages file list them. */
export const STORED_STATE_NOTES: readonly string[] = [
  `Match time ${STORED_MATCH_SECONDS / 60} minutes (Gathering Storm, Conditioning, Biscuit Delivery).`,
  "Legend runes at their full stacks.",
  "Fleet Footwork fully Energized (100 charges) at the start.",
  "Overgrowth past its threshold (120 qualifying deaths).",
  "Manaflow Band at full stacks, its recovery pulse due.",
  `Dark Harvest with ${STORED_DARK_HARVEST_SOULS} Souls.`,
  "Biscuit Delivery's biscuits all eaten before the duel.",
  "Ultimate Hunter with all its bounties, this opponent's already claimed.",
  "Relentless Hunter at 5 Bounty Hunter stacks.",
  "No river on the duel's line (Waterwalking).",
];

/**
 * The options a selection takes in the stored results: only those its runes read. `resourceType`
 * is the champion's: Manaflow Band takes its history only where Axiom Arcanist doesn't replace it.
 */
export function storedRuneState(rules: CombatRuneRules, selection: readonly number[], resourceType: string | undefined): RuneEquipOptions {
  const has = (id: number) => selection.includes(id);
  const options: RuneEquipOptions = {};
  const legend = has(9103) ? rules.legendBloodline : has(9104) ? rules.legendAlacrity : has(9105) ? rules.legendHaste : undefined;
  if (legend) options.legendPoints = legend.maxStacks * legend.pointsPerStack;
  if (has(8021)) options.energizedCharges = 100;
  // Jack of All Trades and Magical Footwear read the build equipped after the page.
  if (has(8316) || has(8304)) { options.heldItems = "build"; options.reviewedAdaptiveBuild = true; }
  if (has(8451)) options.overgrowthDeaths = rules.overgrowth.thresholdUnits;
  if (has(8236) || has(8429) || has(8345)) options.matchSeconds = STORED_MATCH_SECONDS;
  if (has(8226) && resourceType === "Mana") options.manaflowHistory = { stacks: rules.manaflowBand.maxMana / rules.manaflowBand.manaPerStack, timerSeconds: 0 };
  if (has(8128)) options.darkHarvestSouls = STORED_DARK_HARVEST_SOULS;
  const groupOne = rules.groupOne;
  if ((has(8345) || has(8106)) && !groupOne) throw new Error("Biscuit Delivery and Ultimate Hunter need the Group 1 rune rules");
  if (has(8345)) options.biscuits = { used: groupOne!.biscuitDelivery.maximum, consumeAt: [] };
  if (has(8106)) options.ultimateHunter = { bounties: groupOne!.ultimateHunter.maximum, opponentClaimed: true };
  if (has(8105)) options.bountyHunterStacks = 5;
  return options;
}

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
 * A game stage's history for the runes that need it: elapsed time and how far each stacking
 * rune has got, as shares of its full count. The stored results play LATE_GAME; the browser's
 * stage presets (web/src/stages.ts) play the others, still at level 20.
 */
export interface RuneGameState {
  matchSeconds: number;
  /** Shares of the full count: Legend stacks, Overgrowth's deaths, Manaflow Band's stacks, Ultimate Hunter's bounties. */
  legendShare: number;
  overgrowthShare: number;
  manaflowShare: number;
  bountyShare: number;
  darkHarvestSouls: number;
  biscuitsEaten: number;
  bountyHunterStacks: number;
}

export const LATE_GAME: RuneGameState = {
  matchSeconds: STORED_MATCH_SECONDS, legendShare: 1, overgrowthShare: 1, manaflowShare: 1, bountyShare: 1,
  darkHarvestSouls: STORED_DARK_HARVEST_SOULS, biscuitsEaten: 3, bountyHunterStacks: 5,
};

/**
 * The options a selection takes in the stored results: only those its runes read. `resourceType`
 * is the champion's: Manaflow Band takes its history only where Axiom Arcanist doesn't replace it.
 */
export function storedRuneState(rules: CombatRuneRules, selection: readonly number[], resourceType: string | undefined): RuneEquipOptions {
  return runeState(rules, selection, resourceType, LATE_GAME);
}

/** The options a selection takes at a game stage's history (LATE_GAME is the stored results'). */
export function runeState(rules: CombatRuneRules, selection: readonly number[], resourceType: string | undefined, state: RuneGameState): RuneEquipOptions {
  const has = (id: number) => selection.includes(id);
  const share = (count: number, part: number) => Math.round(count * Math.min(1, Math.max(0, part)));
  const options: RuneEquipOptions = {};
  const legend = has(9103) ? rules.legendBloodline : has(9104) ? rules.legendAlacrity : has(9105) ? rules.legendHaste : undefined;
  if (legend) options.legendPoints = share(legend.maxStacks, state.legendShare) * legend.pointsPerStack;
  if (has(8021)) options.energizedCharges = 100;
  if (has(8451)) options.overgrowthDeaths = share(rules.overgrowth.thresholdUnits, state.overgrowthShare);
  if (has(8236) || has(8429) || has(8345)) options.matchSeconds = state.matchSeconds;
  if (has(8226) && resourceType === "Mana") options.manaflowHistory = { stacks: share(rules.manaflowBand.maxMana / rules.manaflowBand.manaPerStack, state.manaflowShare), timerSeconds: 0 };
  if (has(8128)) options.darkHarvestSouls = state.darkHarvestSouls;
  const groupOne = rules.groupOne;
  if ((has(8345) || has(8106)) && !groupOne) throw new Error("Biscuit Delivery and Ultimate Hunter need the Group 1 rune rules");
  if (has(8345)) options.biscuits = { used: Math.min(groupOne!.biscuitDelivery.maximum, state.biscuitsEaten), consumeAt: [] };
  if (has(8106)) {
    // This opponent's bounty is one of those claimed, so none claimed means not this one either.
    const bounties = share(groupOne!.ultimateHunter.maximum, state.bountyShare);
    options.ultimateHunter = { bounties, opponentClaimed: bounties > 0 };
  }
  if (has(8105)) options.bountyHunterStacks = state.bountyHunterStacks;
  return options;
}

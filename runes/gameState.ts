/**
 * A game stage's history for the runes that need it (docs/IMPROVEMENT_ROADMAP.md step 9): the
 * browser's stage presets (web/src/stages.ts) play earlier stages at level 20. The stored results
 * play the late game, whose state is pageState.ts's storedRuneState; LATE_GAME reproduces it
 * exactly (tests/web/stages.test.ts), and pageState.ts stays as it is so that the build
 * matrices' stored pairings keep their inputs.
 */
import type { CombatRuneRules } from "./effectRules";
import type { RuneEquipOptions } from "./equipOptions";
import { STORED_DARK_HARVEST_SOULS, STORED_MATCH_SECONDS } from "./pageState";

/**
 * Elapsed time and how far each stacking rune has got, as shares of its full count.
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

/** The options a selection takes at a game stage's history (LATE_GAME is the stored results'). */
export function runeState(rules: CombatRuneRules, selection: readonly number[], resourceType: string | undefined, state: RuneGameState): RuneEquipOptions {
  const has = (id: number) => selection.includes(id);
  const share = (count: number, part: number) => Math.round(count * Math.min(1, Math.max(0, part)));
  const options: RuneEquipOptions = {};
  const legend = has(9103) ? rules.legendBloodline : has(9104) ? rules.legendAlacrity : has(9105) ? rules.legendHaste : undefined;
  if (legend) options.legendPoints = share(legend.maxStacks, state.legendShare) * legend.pointsPerStack;
  if (has(8021)) options.energizedCharges = 100;
  // Jack of All Trades and Magical Footwear read the build equipped after the page.
  if (has(8316) || has(8304)) { options.heldItems = "build"; options.reviewedAdaptiveBuild = true; }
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

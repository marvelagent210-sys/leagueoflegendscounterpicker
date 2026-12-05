/**
 * Game-stage presets (docs/IMPROVEMENT_ROADMAP.md step 9), at level 20 throughout: a stage
 * changes only what the level-20 duel already models, so it is an approximation of an earlier
 * game, not one. The kits read their abilities at level 20 and maximum rank whatever the stage.
 *
 * - The plain-stat gold each side spends: a mid game's two to three items, an early game's one.
 * - The farmed stacks a kit declares (Nasus's Siphoning Strike, Garen's Courage, ...), scaled
 *   down from their level-20 defaults; assumptions that are 0 by default stay 0.
 * - The rune pages' history (runes/pageState.ts): elapsed time, Legend and other stacks, souls.
 *
 * Late game is the stored results' setup. Choosing a stage sets the gold and those stacks in the
 * settings, which can still be changed after; the rune history follows the stage.
 */
import { KITS } from "../../kits/champions/index";
import { LATE_GAME, type RuneGameState } from "../../runes/gameState";
import { DEFAULT_BUDGET } from "../../engine/budget";
import type { AppSettings } from "./settings";

export type StageId = "late" | "mid" | "early";

export interface Stage {
  id: StageId;
  label: string;
  /** What the stage stands for, in words. */
  description: string;
  gold: number;
  /** The share of each farmed stack's level-20 default. */
  stackShare: number;
  runes: RuneGameState;
}

export const STAGES: Readonly<Record<StageId, Stage>> = {
  late: {
    id: "late", label: "Late game", description: "25 minutes in: full builds' worth of gold, stacks farmed, runes at full stacks (the precomputed results).",
    gold: DEFAULT_BUDGET, stackShare: 1, runes: LATE_GAME,
  },
  mid: {
    id: "mid", label: "Mid game", description: "About 15 minutes in: two to three items' worth of gold, half the farmed stacks, runes half stacked.",
    gold: 8000, stackShare: 0.5,
    runes: { matchSeconds: 900, legendShare: 0.5, overgrowthShare: 0.5, manaflowShare: 0.5, bountyShare: 0.4, darkHarvestSouls: 4, biscuitsEaten: 3, bountyHunterStacks: 2 },
  },
  early: {
    id: "early", label: "Early game", description: "About 8 minutes in: one item's worth of gold, a fifth of the farmed stacks, runes barely stacked.",
    gold: 3500, stackShare: 0.2,
    runes: { matchSeconds: 480, legendShare: 0.2, overgrowthShare: 0.2, manaflowShare: 0.3, bountyShare: 0, darkHarvestSouls: 1, biscuitsEaten: 2, bountyHunterStacks: 0 },
  },
};

/** The kit options that count farmed history, scaled with the stage. */
export const FARMED_STACKS: ReadonlyArray<[champion: string, key: string]> = [
  ["AurelionSol", "stardust"], ["Bard", "chimes"], ["Belveth", "lavender"], ["Chogath", "feastStacks"], ["Garen", "courageStacks"],
  ["Kindred", "marks"], ["Nasus", "siphoningStacks"], ["Senna", "mist"], ["Shyvana", "scalemail"], ["Sion", "soulFurnaceHealth"],
  ["Smolder", "dragonPractice"], ["Sona", "accelerando"], ["Swain", "souls"], ["Thresh", "souls"], ["Veigar", "phenomenalEvilStacks"],
];

export function stageOf(settings: AppSettings): Stage {
  return STAGES[settings.stage ?? "late"];
}

/** The settings with a stage chosen: its gold and farmed stacks set, other settings as they were. */
export function withStage(settings: AppSettings, id: StageId): AppSettings {
  const stage = STAGES[id];
  const kitOptions = { ...settings.kitOptions };
  for (const [champion, key] of FARMED_STACKS) {
    const option = KITS[champion]?.options?.[key];
    if (!option) continue;
    const value = Math.round(option.default * stage.stackShare);
    const rest = { ...kitOptions[champion] };
    if (value === option.default) delete rest[key];
    else rest[key] = value;
    if (Object.keys(rest).length) kitOptions[champion] = rest;
    else delete kitOptions[champion];
  }
  return { ...settings, stage: id, gold: stage.gold, kitOptions };
}

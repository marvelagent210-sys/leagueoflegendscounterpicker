import { checkedDarkHarvestSouls } from "../../runes/darkHarvest";
import type { RuneCatalog } from "../../runes/catalog";
import { validateCombatRuneSelection } from "../../runes/effects";
import { MATCH_CLOCK_RUNES, usesMatchClock, type ManaflowHistory } from "../../runes/equipOptions";

/** Explicit partial selections; a missing flag keeps the ordinary duel unchanged. */
export function combatRuneOption(args: readonly string[], flag: string, catalog: RuneCatalog): number[] | undefined {
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length === 0) return undefined;
  if (positions.length !== 1) throw new Error(`${flag} must be given once`);
  const text = args[positions[0]! + 1];
  if (!text || text.startsWith("--")) throw new Error(`${flag} requires comma-separated combat-rune IDs`);
  const values = text.split(",").map((value) => value.trim());
  if (values.length === 0 || values.some((value) => !/^[1-9]\d*$/.test(value))) {
    throw new Error(`${flag} requires comma-separated positive integer combat-rune IDs`);
  }
  return validateCombatRuneSelection(catalog, values.map(Number));
}

/** A side must declare history explicitly; an unused flag is never silently ignored. */
export function legendPointsOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): number | undefined {
  const legend = selection?.includes(9103) ? "Legend: Bloodline (9103)"
    : selection?.includes(9104) ? "Legend: Alacrity (9104)" : selection?.includes(9105) ? "Legend: Haste (9105)" : undefined;
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) {
    if (legend) throw new Error(`${legend} requires ${flag}, including an explicit 0 for no starting points`);
    return undefined;
  }
  if (!legend) throw new Error(`${flag} requires Legend: Bloodline (9103), Legend: Alacrity (9104) or Legend: Haste (9105) on the same side`);
  const value = args[positions[0]! + 1]?.trim();
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) throw new Error(`${flag} requires a nonnegative decimal integer`);
  const points = Number(value);
  if (!Number.isSafeInteger(points)) throw new Error(`${flag} requires a nonnegative safe integer`);
  return points;
}

/** Dark Harvest history belongs to the selected fighter. */
export function darkHarvestSoulsOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): number | undefined {
  const harvest = selection?.includes(8128) === true;
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) {
    if (harvest) throw new Error(`Dark Harvest (8128) requires ${flag}, including an explicit 0 for no starting Souls`);
    return undefined;
  }
  if (!harvest) throw new Error(`${flag} requires Dark Harvest (8128) on the same side`);
  const value = args[positions[0]! + 1]?.trim();
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) throw new Error(`${flag} requires a nonnegative decimal integer`);
  return checkedDarkHarvestSouls(Number(value));
}

/** Fleet's starting charge pool is history, not an automatic full precharge. */
export function energizedChargesOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): number | undefined {
  const fleet = selection?.includes(8021) === true;
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) {
    if (fleet) throw new Error(`Fleet Footwork (8021) requires ${flag}, including an explicit 0 for no starting charges`);
    return undefined;
  }
  if (!fleet) throw new Error(`${flag} requires Fleet Footwork (8021) on the same side`);
  const value = args[positions[0]! + 1];
  // Check the upper bound before converting: 100.000000000000001 rounds to 100 in JavaScript.
  if (!value || !/^(?:(?:0|[1-9]\d?)(?:\.\d+)?|100(?:\.0+)?)$/.test(value)) {
    throw new Error(`${flag} requires a finite decimal charge amount from 0 through 100`);
  }
  return Number(value);
}

/** A manual Overgrowth side declares the prior eligible deaths it has absorbed. */
export function overgrowthDeathsOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): number | undefined {
  const overgrowth = selection?.includes(8451) === true;
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) {
    if (overgrowth) throw new Error(`Overgrowth (8451) requires ${flag}, including an explicit 0 for no starting deaths`);
    return undefined;
  }
  if (!overgrowth) throw new Error(`${flag} requires Overgrowth (8451) on the same side`);
  const value = args[positions[0]! + 1]?.trim();
  if (!value || !/^(0|[1-9]\d*)$/.test(value)) throw new Error(`${flag} requires a nonnegative decimal integer`);
  const deaths = Number(value);
  if (!Number.isSafeInteger(deaths)) throw new Error(`${flag} requires a nonnegative safe integer`);
  return deaths;
}

export function manaflowHistoryOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): ManaflowHistory | undefined {
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) return undefined;
  if (!selection?.includes(8226)) throw new Error(`${flag} requires Manaflow Band (8226) on the same side`);
  const entry = args[positions[0]! + 1]?.trim();
  const match = /^(\d+)\s*,\s*(\d+(?:\.\d*)?|\.\d+)$/.exec(entry ?? "");
  if (!match) throw new Error(`${flag} requires starting stacks and timer seconds, such as 9,0.5`);
  const stacks = Number(match[1]), timerSeconds = Number(match[2]);
  if (!Number.isSafeInteger(stacks) || !Number.isFinite(timerSeconds)) throw new Error(`${flag} requires finite starting values`);
  return { stacks, timerSeconds };
}

/** Both duelists use one declared elapsed match time. */
export function matchSecondsOption(args: readonly string[], selections: readonly (readonly number[] | undefined)[]): number | undefined {
  const flag = "--match-seconds";
  const timedRune = selections.some(usesMatchClock);
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(`${flag} must be given once`);
  if (positions.length === 0) {
    if (timedRune) throw new Error(`A match-clock rune requires ${flag} for elapsed match time (${MATCH_CLOCK_RUNES})`);
    return undefined;
  }
  if (!timedRune) throw new Error(`${flag} requires ${MATCH_CLOCK_RUNES} on either side`);
  const value = args[positions[0]! + 1]?.trim();
  const elapsed = Number(value);
  if (!value || !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) || !Number.isFinite(elapsed)) {
    throw new Error(`${flag} requires finite nonnegative decimal seconds`);
  }
  return elapsed;
}

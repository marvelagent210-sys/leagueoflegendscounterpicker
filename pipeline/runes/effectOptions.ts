import { checkedDarkHarvestSouls } from "../../runes/darkHarvest";
import type { RuneCatalog } from "../../runes/catalog";
import { validateCombatRuneSelection } from "../../runes/effects";
import { MATCH_CLOCK_RUNES, usesMatchClock, type ManaflowHistory, type RuneEquipOptions } from "../../runes/equipOptions";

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

function declaredRuneOption(args: readonly string[], flag: string, chosen: boolean, name: string, optional = false): string | undefined {
  const positions = args.flatMap((value, index) => value === flag ? [index] : []);
  if (positions.length > 1) throw new Error(flag + " must be given once");
  if (positions.length === 0) {
    if (chosen && !optional) throw new Error(name + " requires " + flag);
    return undefined;
  }
  if (!chosen) throw new Error(flag + " requires " + name);
  const value = args[positions[0]! + 1]?.trim();
  if (!value || value.startsWith("--")) throw new Error(flag + " requires a value");
  return value;
}

export function ultimateHunterOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): RuneEquipOptions["ultimateHunter"] {
  const value = declaredRuneOption(args, flag, selection?.includes(8106) === true, "Ultimate Hunter (8106) on the same side");
  if (value === undefined) return undefined;
  const match = /^([0-5]),(new|claimed)$/.exec(value);
  if (!match) throw new Error(flag + " requires a bounty count and new or claimed, such as 0,new");
  return { bounties: Number(match[1]), opponentClaimed: match[2] === "claimed" };
}

export function biscuitsOption(args: readonly string[], flag: string, selection: readonly number[] | undefined): RuneEquipOptions["biscuits"] {
  const value = declaredRuneOption(args, flag, selection?.includes(8345) === true, "Biscuit Delivery (8345) on the same side");
  if (value === undefined) return undefined;
  const [used, ...consumeAt] = value.split(",").map(part => part.trim());
  if (!/^[0-3]$/.test(used ?? "") || !consumeAt.every(part => /^\d+(?:\.\d+)?$/.test(part))) {
    throw new Error(flag + " requires a prior use count followed by optional consumption times, such as 1,0,5");
  }
  return { used: Number(used), consumeAt: consumeAt.map(Number) };
}

export function riverOption(args: readonly string[], selections: readonly (readonly number[] | undefined)[]): RuneEquipOptions["waterwalkingRiver"] {
  const value = declaredRuneOption(args, "--river", selections.some(selection => selection?.includes(8232)), "Waterwalking (8232)", true);
  if (value === undefined || value === "all") return value;
  const match = /^(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)$/.exec(value);
  if (!match) throw new Error("--river requires ordered coordinates, such as -100,300, or all");
  return [Number(match[1]), Number(match[2])];
}

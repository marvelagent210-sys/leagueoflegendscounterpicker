import { toTicks } from "../engine/rules/time";
import type { KitHooks } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";

type Rules = CombatRuneRules["conditioning"];

export function checkedConditioningRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Conditioning requires reviewed rules");
  const { armor, magicResistance, totalRatio, unlockSeconds } = value as Rules;
  if (![armor, magicResistance, totalRatio, unlockSeconds].every(amount => Number.isFinite(amount) && amount > 0)
    || totalRatio >= 1) throw new Error("Conditioning requires valid resistances, multiplier and unlock time");
  return { armor, magicResistance, totalRatio, unlockSeconds };
}

export function checkedMatchSeconds(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error("Conditioning requires an explicit finite nonnegative matchSeconds");
  }
  return value;
}

export function buildConditioning(input: Pick<CombatRuneRules, "conditioning">, elapsed: unknown): {
  beforeStart: NonNullable<KitHooks["onStart"]>; hooks?: KitHooks; assumptions: string[];
} {
  const { armor, magicResistance, totalRatio, unlockSeconds } = checkedConditioningRules(input?.conditioning);
  const elapsedSeconds = checkedMatchSeconds(elapsed);
  const unlockTick = toTicks(Math.max(0, unlockSeconds - elapsedSeconds));
  const resistance = Object.freeze({ armor, mr: magicResistance, totalRatio });
  const activate: NonNullable<KitHooks["onStart"]> = ({ self, world, tick, log }) => {
    if (self.conditioning || tick < unlockTick || world.units[self.side] !== self
      || self.petId !== undefined || self.spec.unitClass === "clone") return;
    self.conditioning = resistance;
    log(`Conditioning activates at ${unlockSeconds} seconds of match time`);
  };
  return {
    beforeStart: activate,
    ...(unlockTick > 0 ? { hooks: { onTickStart: activate } } : {}),
    assumptions: [
      "Conditioning starts from the declared elapsed match time. Its permanent resistance activates at the first native tick at or after twelve minutes, before damage and other combat events.",
      "The model puts Conditioning's base-origin increase in the non-bonus resistance portion and applies the total multiplier to the remaining bonus portion. The reviewed reciprocal formula for Poppy and Malphite and the live resistance classification still need in-game validation.",
    ],
  };
}

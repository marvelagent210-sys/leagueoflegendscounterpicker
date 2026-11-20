/** Revitalize's heal and shield power and conditional increase in a plain-stat duel. */
import { derive } from "../engine/sim/derived";
import type { KitHooks } from "../engine/sim/spec";
import type { Unit, World } from "../engine/sim/state";
import type { CombatRuneRules } from "./effectRules";

type Rules = CombatRuneRules["revitalize"];

export function checkedRevitalizeRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Revitalize requires reviewed rules");
  const rules = value as Rules;
  if (![rules.healShieldPower, rules.healthThreshold, rules.lowHealthIncrease].every(number => Number.isFinite(number) && number > 0 && number < 1)) {
    throw new Error("Revitalize requires valid heal and shield power, health threshold and low-health increase ratios");
  }
  return { ...rules };
}

const championBody = (world: World, unit: Unit) => world.units[unit.side] === unit && unit.petId === undefined && unit.spec.unitClass !== "clone";

export function buildRevitalize(input: Pick<CombatRuneRules, "revitalize">): { hooks: KitHooks; assumptions: string[] } {
  const rules = checkedRevitalizeRules(input?.revitalize);
  const power = 1 + rules.healShieldPower;
  return {
    hooks: {
      healthEffectMultiplier({ world, self, source, target, kind }) {
        if (!championBody(world, source) || !championBody(world, target)) return 1;
        const low = target.hp < derive(target).maxHp * rules.healthThreshold ? rules.lowHealthIncrease : 0;
        if (kind === "vamp") return self === target ? 1 + low : 1;
        if (self !== source) return 1 + low;
        // The source's shield-power recursion applies to the conditional shielding term.
        return kind === "shield" ? power + power * low * power : power * (1 + low);
      },
    },
    assumptions: [
      "Revitalize applies 5% heal and shield power to the owner's ordinary heals and shields. A recipient strictly below 40% health qualifies for the conditional effect. Self-grants apply the rune once, with the documented shield recursion.",
      "Vamp uses only the recipient's below-threshold increase. Native regeneration and direct bonus-health awards use their existing paths. The heal and shield rules use the actual caster and recipient for supported champion-body grants.",
      "Shield grants reach native mitigation and shield observers with their adjusted value. The model preserves a continuing shield's grant scale and handles reviewed exceptions. Summoned recipients, item composition and exact live overflow ordering still need review.",
    ],
  };
}

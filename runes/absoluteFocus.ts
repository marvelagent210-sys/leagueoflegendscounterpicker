import type { FighterSpec } from "../engine/sim/spec";
import type { Unit } from "../engine/sim/state";
import { purchasedAdaptiveType } from "./adaptiveForce";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["absoluteFocus"];
const LABEL = "Absolute Focus";

export function checkedAbsoluteFocusRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Absolute Focus requires reviewed rules");
  }
  const { modelLevel, healthThreshold, adaptiveForce, adRatio, apRatio } = value as Rules;
  if (modelLevel !== 20 || !Number.isFinite(healthThreshold) || healthThreshold <= 0 || healthThreshold >= 1
    || !Number.isFinite(adaptiveForce) || adaptiveForce <= 0 || adRatio !== 0.6 || apRatio !== 1) {
    throw new Error("Absolute Focus requires a valid health threshold, level and adaptive force conversion");
  }
  return { modelLevel, healthThreshold, adaptiveForce, adRatio, apRatio };
}

export function buildAbsoluteFocus(form: FighterSpec, input: Pick<CombatRuneRules, "absoluteFocus">): RuneEffectBuild {
  if (form.adaptiveType !== "Physical" && form.adaptiveType !== "Magic") {
    throw new Error("Absolute Focus requires the champion's explicit adaptive force tie type");
  }
  const { healthThreshold, adaptiveForce, adRatio, apRatio } = checkedAbsoluteFocusRules(input.absoluteFocus);

  function setGrant(owner: Unit, startingEligible?: boolean): void {
    const physical = purchasedAdaptiveType(owner, LABEL) === "Physical";
    owner.absoluteFocus = Object.freeze({
      healthThreshold,
      bonusAd: physical ? adaptiveForce * adRatio : 0,
      ap: physical ? 0 : adaptiveForce * apRatio,
      startingEligible,
    });
  }

  return {
    beforeStart({ self, world, startingHealthShare }) {
      if (self.absoluteFocus || world.units[self.side] !== self || self.petId !== undefined || self.spec.unitClass === "clone") return;
      setGrant(self, startingHealthShare === undefined ? undefined : startingHealthShare > healthThreshold);
    },
    hooks: {
      onFormChanged({ self }) {
        if (self.absoluteFocus) setGrant(self, self.absoluteFocus.startingEligible);
      },
    },
    assumptions: [
      "Absolute Focus checks whether current health is strictly above 70% when the simulator reads combat stats. Its type uses eligible purchases and the champion preference in a tie, with stat shards and champion passives excluded.",
      "Vladimir's Crimson Pact uses the rune's AP without healing him. The duel checks the threshold against the maximum health he would have with the grant. Live feedback and same-frame sampling remain open.",
    ],
  };
}

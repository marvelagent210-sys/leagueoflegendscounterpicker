import { applyEffect } from "../engine/sim/combat";
import { abilityForCooldown, hasteTypeFor } from "../engine/sim/cooldowns";
import type { HookContext } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["transcendence"];
const LABEL = "Transcendence";
const GRANT = "rune:transcendence:8210";

export function checkedTranscendenceRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Transcendence requires reviewed rules");
  }
  const { modelLevel, abilityHaste, remainingCooldownRatio } = value as Rules;
  if (modelLevel !== 20 || !Number.isFinite(abilityHaste) || abilityHaste <= 0 || abilityHaste > 500
    || !Number.isFinite(remainingCooldownRatio) || remainingCooldownRatio <= 0 || remainingCooldownRatio >= 1) {
    throw new Error("Transcendence requires valid global haste, level and cooldown reduction");
  }
  return { modelLevel, abilityHaste, remainingCooldownRatio };
}

export function buildTranscendence(input: Pick<CombatRuneRules, "transcendence">): RuneEffectBuild {
  const { abilityHaste, remainingCooldownRatio } = checkedTranscendenceRules(input.transcendence);
  const champion = ({ self, world }: HookContext): boolean =>
    world.units[self.side] === self && self.petId === undefined && self.spec.unitClass !== "clone";
  return {
    beforeStart(ctx) {
      const { self, tick } = ctx;
      if (!champion(ctx) || self.statuses.some(status => status.memoKey === GRANT)) return;
      self.statuses.push({
        kind: "stat", key: "abilityHaste", value: abilityHaste, source: self.side, ability: LABEL,
        startTick: tick, endTick: Infinity, memoKey: GRANT, persistThroughDeath: true,
      });
    },
    hooks: {
      onKill(ctx) {
        const { self, victim, world, tick, killCredit } = ctx;
        if (!champion(ctx) || !killCredit?.victimIsEnemyChampionBody || !("side" in victim)
          || victim.spec.unitClass === "clone") return;
        let refunded = 0;
        for (const [key, ready] of Object.entries(self.cooldownReady)) {
          if (!Number.isFinite(ready) || ready <= tick) continue;
          const ability = abilityForCooldown(self, key);
          if (!ability || hasteTypeFor(self, ability) !== "basic") continue;
          applyEffect(world, self, self, { type: "refund", ability: key, fraction: remainingCooldownRatio }, { scale: 1 });
          if (self.cooldownReady[key] !== ready) refunded++;
        }
        if (refunded) ctx.log(`Transcendence reduces ${refunded} basic ability cooldown${refunded === 1 ? "" : "s"}`);
      },
    },
    assumptions: [
      "Transcendence supplies 10 global ability haste at level 20. At native kill credit, it cuts running basic ability cooldowns after the champion's own onKill handler.",
      "Direct cuts include eligible static basic timers and use native tick rounding. Exact live ordering and applicability to static, charge and held timers remain open.",
    ],
  };
}

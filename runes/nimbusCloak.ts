import { TICK, toTicks } from "../engine/rules/time";
import { cooldownAfterHaste } from "../engine/rules/timing";
import { cooldownHasteFor } from "../engine/sim/cooldowns";
import type { HookContext } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

const LABEL = "Nimbus Cloak";
const MARK = "rune:nimbus-cloak:";
const BOOST = "rune:nimbus-cloak:speed";

type Rules = CombatRuneRules["nimbusCloak"];

export function checkedNimbusRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Nimbus Cloak requires reviewed rules");
  const { duration, lowBoost, mediumBoost, highBoost, lowMaximum, mediumMaximum } = value as Rules;
  if (!Number.isFinite(duration) || toTicks(duration) < 1 || ![lowBoost, mediumBoost, highBoost, lowMaximum, mediumMaximum].every(Number.isFinite)
    || !(0 < lowBoost && lowBoost < mediumBoost && mediumBoost < highBoost && highBoost < 1)
    || !(0 < lowMaximum && lowMaximum < mediumMaximum)) throw new Error("Nimbus Cloak requires valid cooldown brackets and speed rates");
  return { duration, lowBoost, mediumBoost, highBoost, lowMaximum, mediumMaximum };
}

export function buildNimbusCloak(input: Pick<CombatRuneRules, "nimbusCloak">): RuneEffectBuild {
  const { duration, lowBoost, mediumBoost, highBoost, lowMaximum, mediumMaximum } = checkedNimbusRules(input.nimbusCloak);
  const durationTicks = toTicks(duration);
  function update(ctx: HookContext): void {
    if (ctx.self !== ctx.world.units[ctx.self.side] || ctx.self.spec.unitClass === "clone"
      || !ctx.self.alive || ctx.self.hp <= 0 || ctx.self.fallen || ctx.self.resurrection) return;
    let bonus = 0;
    for (const status of ctx.self.statuses) {
      if (status.kind !== "mark" || !status.key.startsWith(MARK) || status.endTick <= ctx.tick) continue;
      bonus = Math.max(bonus, status.value * (status.endTick - ctx.tick) / durationTicks);
    }
    ctx.buff(BOOST, "moveSpeedPercent", bonus, TICK);
  }
  function grant(ctx: HookContext, seconds: number): void {
    const { self } = ctx;
    if (self !== ctx.world.units[self.side] || self.spec.unitClass === "clone" || !self.alive || self.hp <= 0
      || self.fallen || self.resurrection) return;
    const boost = seconds <= lowMaximum ? lowBoost : seconds <= mediumMaximum ? mediumBoost : highBoost;
    ctx.apply({ type: "mark", key: MARK + boost, duration, value: boost }, true);
    ctx.apply({ type: "state", state: "ghosted", duration }, true);
    update(ctx);
    ctx.log(`${LABEL} grants ${Math.round(boost * 100)}% movement speed`);
  }
  return {
    hooks: {
      onSummonerCast(ctx) {
        const { ability, self } = ctx;
        const seconds = cooldownAfterHaste(ability.cooldownFor?.(self) ?? ability.cooldown, cooldownHasteFor(self, ability));
        grant(ctx, seconds);
      },
      onCast(ctx) {
        if (ctx.self.spec.championId === "Zoe" && ctx.ability.key === "W") grant(ctx, 0);
      },
      onTickStart: update,
    },
    assumptions: [
      "Nimbus Cloak starts at an accepted native summoner cast and uses its effective cooldown. Zoe’s collected Flash uses the low bracket.",
      "Each bracket decays linearly for two seconds on the native tick clock. The strongest current grant supplies speed and active grants supply ghosting.",
      "Teleport, Hexflash and Zoe’s other stolen spell variants need their native cast and channel paths.",
    ],
  };
}

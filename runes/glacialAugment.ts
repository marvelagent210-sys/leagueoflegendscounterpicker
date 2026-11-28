import { applyCC } from "../engine/sim/combat";
import { derive, hasState } from "../engine/sim/derived";
import { TICK_RATE, toTicks } from "../engine/rules/time";
import type { HookContext } from "../engine/sim/spec";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const LABEL = "Glacial Augment";
const KEY = "rune:glacial-augment";
const READY = KEY + ":ready";
const END = KEY + ":end";
const FROM = KEY + ":from";
const TO = KEY + ":to";
const SLOW = KEY + ":slow";

export function buildGlacialAugment(rules: GroupOneRules["glacialAugment"]): RuneEffectBuild {
  const cooldown = toTicks(rules.cooldown);

  function upkeep({ self, enemy, tick, world, memory }: HookContext): void {
    const status = enemy.statuses.find(entry => entry.kind === "cc" && entry.source === self.side && entry.ability === KEY);
    const within = tick < Number(memory[END] ?? 0) && enemy.alive && enemy.hp > 0
      && enemy.x >= Number(memory[FROM]) && enemy.x <= Number(memory[TO]) && !hasState(enemy, "slowImmune");
    if (!within) {
      if (status) enemy.statuses = enemy.statuses.filter(entry => entry !== status);
      return;
    }
    if (status && status.endTick >= tick) status.endTick = tick + 1;
    else applyCC(world, self, enemy, "slow", 1 / TICK_RATE, Number(memory[SLOW]), false, KEY);
  }

  return {
    hooks: {
      onEnemyCCApplied(ctx) {
        const { self, target, source, cc, memory, tick } = ctx;
        if (source !== self || !self.alive || self.hp <= 0 || !target.alive || target.hp <= 0
          || hasState(target, "displacementImmune") || tick < Number(memory[READY] ?? 0)) return;
        const accepted = target.statuses.findLast(status => status.kind === "cc" && status.key === cc
          && status.source === self.side && status.startTick === tick);
        if (!accepted) return;
        const { bonusAd, ap, healShieldPower } = derive(self);
        const direction = self.x === target.x ? (self.side === 0 ? -1 : 1) : Math.sign(self.x - target.x);
        const far = target.x + direction * rules.range;
        memory[FROM] = Math.min(target.x, far);
        memory[TO] = Math.max(target.x, far);
        memory[END] = tick + toTicks(rules.duration) + (accepted.endTick - tick) * rules.carry;
        memory[READY] = tick + cooldown;
        memory[SLOW] = Math.min(1, Math.max(0, rules.slow + rules.bonusAd * bonusAd + rules.ap * ap + rules.healShield * healShieldPower));
        upkeep(ctx);
        ctx.log("Glacial Augment creates a ray");
      },
      onTickStart: upkeep,
      onMovementObserved: upkeep,
    },
    assumptions: [
      "The simulator projects Glacial Augment's owner-facing ray onto its one-dimensional lane. The ray keeps its original bounds and uses the accepted post-tenacity immobilization duration.",
      "Other rays, allied damage reduction and automatic substitutions for all champions without immobilization remain outside the solo implementation.",
    ],
  };
}

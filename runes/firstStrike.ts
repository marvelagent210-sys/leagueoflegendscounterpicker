import { toTicks } from "../engine/rules/time";
import { applyEffect } from "../engine/sim/combat";
import type { Effect, HookContext } from "../engine/sim/spec";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const KEY = "rune:first-strike";
const LABEL = "First Strike";
const INCOMING = KEY + ":incoming";
const READY = KEY + ":ready";
const END = KEY + ":end";
const LANDING = KEY + ":landing";
const GOLD = KEY + ":gold";

export function buildFirstStrike(rules: GroupOneRules["firstStrike"]): RuneEffectBuild {
  const grace = toTicks(rules.grace), cooldown = toTicks(rules.cooldown);
  const delay = toTicks(rules.delay), duration = toTicks(rules.duration);

  function settle({ tick, memory, log }: HookContext): void {
    if (typeof memory[INCOMING] === "number" && tick >= memory[INCOMING] + grace) {
      memory[READY] = memory[INCOMING] + cooldown;
      delete memory[INCOMING];
    }
    if (typeof memory[END] === "number" && tick >= memory[END]) {
      log("First Strike earns " + Number(memory[GOLD] ?? 0).toFixed(2) + " bonus gold");
      delete memory[END];
      delete memory[LANDING];
      delete memory[GOLD];
    }
  }

  return {
    observeDamageHealth: true,
    hooks: {
      onTickStart: settle,
      onCombatActivity(ctx) {
        const { tick, self, enemy, memory, combatActivity: event } = ctx;
        if (event.kind !== "damage" || event.ability === LABEL || !self.alive || self.hp <= 0 || self.fallen
          || event.target.kind !== "champion" || (event.source.kind !== "champion" && event.source.kind !== "pet")) return;
        settle(ctx);
        if (memory[END] !== undefined || tick < Number(memory[READY] ?? 0)) return;
        if (event.target.side === self.side) {
          memory[INCOMING] ??= tick;
          return;
        }
        if (event.source.side !== self.side || event.target.side !== enemy.side) return;
        delete memory[INCOMING];
        memory[READY] = tick + cooldown;
        memory[END] = tick + duration;
        memory[LANDING] = tick + delay;
        memory[GOLD] = 0;
        ctx.log("First Strike triggers and earns " + rules.startGold + " gold");
      },
      onDamageResolved(ctx) {
        const { tick, self, enemy, world, memory, damage } = ctx;
        if (typeof memory[END] !== "number" || tick >= memory[END] || damage.target.kind !== "champion"
          || damage.target.side !== enemy.side || damage.source.side !== self.side
          || (damage.source.kind !== "champion" && damage.source.kind !== "pet") || !enemy.alive || enemy.hp <= 0) return;
        if (damage.abilityName === LABEL) {
          memory[GOLD] = Number(memory[GOLD] ?? 0) + damage.mitigated * (self.spec.attack.ranged ? rules.rangedGold : rules.meleeGold);
          return;
        }
        const effect: Effect = {
          type: "damage", damageType: "true", amount: { base: rules.amp * damage.mitigated },
          label: LABEL, observedDamageKind: "proc", petDamageCategory: "proc", unamplified: true, noLifeSteal: true,
        };
        const landing = Number(memory[LANDING]);
        if (tick < landing) world.scheduled.push({
          tick: landing, owner: self.side, target: enemy.side, scale: 1, persistsAfterDeath: true, effects: [effect],
        });
        else applyEffect(world, self, enemy, effect, { scale: 1 });
      },
    },
    assumptions: [
      "First Strike accepts zero-damage champion activity and grants a 0.25-second grace window after the first incoming contact. An unanswered first contact starts cooldown at its tick.",
      "Bonus true damage is a separate proc based on accepted post-mitigation damage. Damage accrued before the first 0.4-second landing waits for that landing. Gold is reported in the log outside the duel's already-declared purchase budget.",
    ],
  };
}

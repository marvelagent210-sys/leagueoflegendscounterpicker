import { toTicks } from "../engine/rules/time";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const KEY = "rune:stormraiders-surge";
const READY = KEY + ":ready";
const WINDOW = KEY + ":packet:";

export function buildStormraidersSurge(rules: GroupOneRules["stormraidersSurge"]): RuneEffectBuild {
  const window = toTicks(rules.window);
  const cooldown = toTicks(rules.cooldown);
  return {
    observeDamageHealth: true,
    hooks: {
      onDamageResolved(ctx) {
        const { self, enemy, damage, memory, tick } = ctx;
        const health = damage.healthBeforeDamage;
        if (tick < Number(memory[READY] ?? 0) || !health || health.deathState
          || !self.alive || self.hp <= 0 || self.fallen || !enemy.alive || enemy.hp <= 0
          || damage.target.kind !== "champion" || damage.target.side !== enemy.side || damage.source.side !== self.side
          || (damage.source.kind !== "champion" && damage.source.kind !== "pet")) return;

        const key = WINDOW + tick;
        memory[key] = Number(memory[key] ?? 0) + damage.mitigated;
        let total = 0;
        for (const packet of Object.keys(memory)) {
          if (!packet.startsWith(WINDOW)) continue;
          const packetTick = Number(packet.slice(WINDOW.length));
          if (packetTick < tick - window) delete memory[packet];
          else total += Number(memory[packet]);
        }
        if (total < health.maxHp * rules.threshold) return;

        for (const packet of Object.keys(memory)) if (packet.startsWith(WINDOW)) delete memory[packet];
        memory[READY] = tick + cooldown;
        ctx.buff(KEY + ":haste", "moveSpeedPercent", self.spec.attack.ranged ? rules.ranged : rules.melee, rules.duration);
        ctx.buff(KEY + ":resist", "slowResist", rules.slowResist, rules.duration);
        ctx.log("Stormraider's Surge triggers");
      },
    },
    assumptions: [
      "Stormraider's Surge uses a rolling three-second window of accepted post-mitigation damage from the owner and owned pets. Shield absorption contributes. The outgoing packet which reaches the threshold starts the cooldown.",
    ],
  };
}

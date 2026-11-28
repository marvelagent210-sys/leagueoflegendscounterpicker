import { toTicks } from "../engine/rules/time";
import { derive } from "../engine/sim/derived";
import type { HookContext } from "../engine/sim/spec";
import { checkedMatchSeconds, type RuneEquipOptions } from "./equipOptions";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const KEY = "rune:biscuit-delivery";
const USED = KEY + ":used";
const QUEUED = KEY + ":queued";
const CURSOR = KEY + ":cursor";
const END = KEY + ":end";
const RATE = KEY + ":rate";

export function buildBiscuitDelivery(rules: GroupOneRules["biscuitDelivery"], history: RuneEquipOptions["biscuits"], elapsed: number | undefined): RuneEffectBuild {
  const matchSeconds = checkedMatchSeconds(elapsed);
  const earned = (seconds: number) => Math.min(rules.maximum, Math.floor(seconds / rules.awardInterval));
  if (!history || !Number.isSafeInteger(history.used) || history.used < 0 || history.used > earned(matchSeconds)
    || !Array.isArray(history.consumeAt) || history.consumeAt.length > rules.maximum - history.used
    || history.consumeAt.some((seconds, i) => !Number.isFinite(seconds) || seconds < 0 || !Number.isSafeInteger(toTicks(seconds))
      || i > 0 && seconds < history.consumeAt[i - 1]!
      || history.used + i + 1 > earned(matchSeconds + seconds))) {
    throw new Error("Biscuit Delivery requires a valid history and consumption schedule within earned biscuits");
  }
  const { used } = history;
  const schedule = history.consumeAt.map(toTicks);
  const ticks = toTicks(rules.duration);

  function grantHealth(ctx: HookContext, count: number): void {
    ctx.buff(KEY + ":health", "health", count * rules.health, Infinity);
    const status = ctx.self.statuses.find(entry => entry.memoKey === "buff:" + KEY + ":health");
    if (status) status.persistThroughDeath = true;
  }

  return {
    beforeStart(ctx) {
      if (used) grantHealth(ctx, used);
      ctx.memory[USED] = used;
    },
    hooks: {
      onTickStart(ctx) {
        const { self, tick, memory } = ctx;
        if (!self.alive || self.hp <= 0 || self.fallen) return;
        let index = Number(memory[CURSOR] ?? 0);
        while (schedule[index] !== undefined && schedule[index]! <= tick) {
          memory[QUEUED] = Number(memory[QUEUED] ?? 0) + 1;
          index++;
        }
        memory[CURSOR] = index;
        if (tick <= Number(memory[END] ?? -1)) ctx.regenerate(Number(memory[RATE]));
        if (tick < Number(memory[END] ?? 0) || Number(memory[QUEUED] ?? 0) === 0) return;

        const maxHp = derive(self).maxHp;
        const missing = Math.max(0, 1 - self.hp / maxHp);
        const share = Math.min(1, missing / rules.maxAmpAtMissing);
        memory[RATE] = (rules.flatHeal + maxHp * rules.healthRatio) * (1 + share * rules.amp) / ticks;
        memory[END] = tick + ticks;
        memory[QUEUED] = Number(memory[QUEUED]) - 1;
        const consumed = Number(memory[USED]) + 1;
        memory[USED] = consumed;
        grantHealth(ctx, consumed);
        ctx.log("Biscuit Delivery consumes a biscuit");
      },
    },
    assumptions: [
      "Biscuit Delivery uses the shared match clock and the fighter's declared prior use and consumption times. Queued biscuits begin when the previous regeneration ends.",
      "Restoration snapshots health immediately before consumption and regenerates evenly over five seconds. Permanent bonus health leaves current health unchanged at consumption.",
    ],
  };
}

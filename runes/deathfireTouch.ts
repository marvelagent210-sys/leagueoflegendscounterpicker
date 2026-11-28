import { toTicks } from "../engine/rules/time";
import { applyEffect } from "../engine/sim/combat";
import { derive } from "../engine/sim/derived";
import type { HookContext, ResolvedDamageSnapshot } from "../engine/sim/spec";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const KEY = "rune:deathfire-touch";
const START = KEY + ":start";
const END = KEY + ":end";
const NEXT = KEY + ":next";
const LENGTH = KEY + ":length";
const BASE = KEY + ":base";

export function buildDeathfireTouch(rules: GroupOneRules["deathfireTouch"]): RuneEffectBuild {
  const interval = toTicks(rules.interval), empowerAfter = toTicks(rules.empowerAfter);
  function duration(damage: ResolvedDamageSnapshot): number | undefined {
    if (damage.source.kind === "pet") return damage.damageCategory === "area" ? rules.area : rules.persistent;
    if (damage.kind !== "spell" || damage.abilityKey?.startsWith("item:") || damage.abilityKey?.startsWith("summoner:")) return undefined;
    if (damage.persistent || damage.damageCategory === "persistent") return rules.persistent;
    return damage.damageCategory === "area" ? rules.area : rules.spell;
  }

  function pulse({ tick, self, enemy, world, memory }: HookContext): void {
    if (typeof memory[NEXT] !== "number" || tick < memory[NEXT]) return;
    const end = Number(memory[END]);
    if (tick > end || !enemy.alive || enemy.hp <= 0 || enemy.fallen) {
      for (const key of [START, END, NEXT, LENGTH, BASE]) delete memory[key];
      return;
    }
    const damage = Number(memory[BASE]) * (tick > Number(memory[START]) + empowerAfter ? 1 + rules.amp : 1);
    memory[NEXT] = tick + interval;
    applyEffect(world, self, enemy, { type: "damage", damageType: "magic", amount: { base: damage },
      persistent: true, observedDamageKind: "proc", petDamageCategory: "proc", noLifeSteal: true,
      label: "Deathfire Touch" }, { scale: 1 });
  }

  return {
    observeDamageHealth: true,
    hooks: {
      onDamageResolved({ self, enemy, damage, tick, memory }) {
        if (damage.target.kind !== "champion" || damage.target.side !== enemy.side
          || damage.source.side !== self.side || damage.source.kind === "clone" || damage.mitigated <= 0
          || !self.alive || self.hp <= 0 || !enemy.alive || enemy.hp <= 0 || enemy.fallen) return;
        const seconds = duration(damage);
        if (seconds === undefined) return;
        const length = toTicks(seconds);
        if (typeof memory[END] !== "number" || tick >= memory[END]) {
          const stats = derive(self);
          memory[BASE] = rules.damage + rules.bonusAd * stats.bonusAd + rules.ap * stats.ap;
          memory[START] = tick;
          memory[NEXT] = tick + interval;
        } else if (Number(memory[LENGTH]) > length && Number(memory[END]) - tick >= length) return;
        memory[LENGTH] = length;
        memory[END] = tick + length;
      },
      onTickStart: pulse,
    },
    assumptions: [
      "Deathfire Touch snapshots stats when the burn starts and keeps its tick phase and empowerment clock through refreshes. Uninterrupted pulses after three seconds gain 75% damage.",
      "Burn duration follows native single-target, area, persistent and pet classification. Custom damage packets without native spell attribution need individual review.",
    ],
  };
}

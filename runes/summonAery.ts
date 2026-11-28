import { TICK_RATE, toTicks } from "../engine/rules/time";
import { derive } from "../engine/sim/derived";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const KEY = "rune:summon-aery";
const RETURN = KEY + ":return";
const POSITION = KEY + ":position";
const TRAVELED = KEY + ":distance";
const PICKUP = KEY + ":pickup-distance";

export function buildSummonAery(rules: GroupOneRules["summonAery"]): RuneEffectBuild {
  const outbound = toTicks(rules.outbound);
  const linger = toTicks(rules.linger);
  return {
    observeDamageHealth: true,
    hooks: {
      onDamageResolved({ self, enemy, damage, memory, tick, world, log }) {
        if (!self.alive || self.hp <= 0 || self.fallen || !enemy.alive || enemy.hp <= 0 || enemy.fallen
          || damage.target.kind !== "champion" || damage.target.side !== enemy.side || damage.source.side !== self.side
          || damage.source.kind === "clone" || damage.mitigated <= 0 || memory[RETURN] !== undefined) return;
        const directItem = damage.abilityKey?.startsWith("item:") && !damage.persistent;
        if (!(damage.source.kind === "pet" || damage.kind === "basic" || damage.kind === "spell"
          || damage.kind === "default" || directItem)) return;
        if (damage.kind === "proc" && damage.persistent) return;

        const { bonusAd, ap } = derive(self);
        const physical = bonusAd === ap ? self.spec.adaptiveType === "Physical" : bonusAd > ap;
        const base = rules.damage + rules.bonusAd * bonusAd + rules.ap * ap;
        world.scheduled.push({
          tick: tick + outbound, owner: self.side, target: enemy.side, scale: 1, persistsAfterDeath: true,
          effects: [{ type: "damage", damageType: physical ? "physical" : "magic", amount: { base },
            label: "Summon Aery", observedDamageKind: "proc", petDamageCategory: "proc", noLifeSteal: true }],
        });
        memory[RETURN] = tick + outbound + linger;
        log("Summon Aery launches");
      },
      onTickStart({ tick, self, enemy, memory }) {
        if (typeof memory[RETURN] !== "number" || tick < memory[RETURN]) return;
        const from = Number(memory[POSITION] ?? enemy.x), traveled = Number(memory[TRAVELED] ?? 0);
        const gap = self.x - from;
        const pickup = memory[PICKUP] ?? (Math.abs(gap) <= rules.near ? 0 : undefined);
        const speed = rules.returnSpeed + Math.floor(traveled / rules.step) * rules.acceleration
          + Math.floor(Number(pickup ?? 0) / rules.step) * rules.pickupAcceleration;
        const distance = speed / TICK_RATE;
        if (Math.abs(gap) <= distance) {
          delete memory[RETURN];
          delete memory[POSITION];
          delete memory[TRAVELED];
          delete memory[PICKUP];
          return;
        }
        memory[POSITION] = from + Math.sign(gap) * distance;
        memory[TRAVELED] = traveled + distance;
        if (typeof pickup === "number") memory[PICKUP] = pickup + distance;
      },
    },
    assumptions: [
      "Summon Aery models the damage path in solo duels. Aery arrives after 0.45 seconds, lingers for two seconds, and returns along the simulation line. The near-owner acceleration is approximated on each tick.",
      "Aery samples adaptive damage at launch. Ally shields and unique source exceptions such as Ignite require dedicated integration.",
    ],
  };
}

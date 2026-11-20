import { toTicks } from "../engine/rules/time";
import { log } from "../engine/sim/combat";
import { statIsActive } from "../engine/sim/derived";
import type { KitHooks } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";

type Rules = CombatRuneRules["unflinching"];
const CONTROL_END = "rune:unflinching:controlEnd";
const RESISTANCE_END = "rune:unflinching:resistanceEnd";

export function checkedUnflinchingRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Unflinching requires reviewed rules");
  const { armor, magicResistance, linger } = value as Rules;
  if (![armor, magicResistance, linger].every(amount => Number.isFinite(amount) && amount > 0)) {
    throw new Error("Unflinching requires positive resistances and duration");
  }
  return { armor, magicResistance, linger };
}

const qualifies = (cc: string, strength: number): boolean => cc !== "kinematics"
  && ((cc !== "slow" && cc !== "cripple") || strength > 0);

export function buildUnflinching(input: Pick<CombatRuneRules, "unflinching">): { hooks: KitHooks; assumptions: string[] } {
  const { armor, magicResistance, linger } = checkedUnflinchingRules(input?.unflinching);
  const lingerTicks = toTicks(linger);
  const resistance = Object.freeze({ armor, mr: magicResistance });
  return {
    hooks: {
      onHostileControlUpdated({ world, self, applications }) {
        const clear = () => {
          delete self.controlResistance;
          delete self.memory[CONTROL_END];
          delete self.memory[RESISTANCE_END];
        };
        if (!self.alive || self.hp <= 0 || self.fallen || self.resurrection || self.deathDefied) return clear();
        const { tick } = world;
        let controlEnd = -Infinity;
        for (const status of self.statuses) {
          if (status.kind === "cc" && status.hostileChampionControl && status.startTick <= tick && status.endTick > tick
            && qualifies(status.key, status.value) && statIsActive(status, self.statuses)) controlEnd = Math.max(controlEnd, status.endTick);
        }
        let end = Number(self.memory[RESISTANCE_END] ?? -Infinity);
        if (controlEnd > tick) {
          self.memory[CONTROL_END] = controlEnd;
          end = controlEnd + lingerTicks;
        } else if (typeof self.memory[CONTROL_END] === "number") {
          end = Math.min(tick, self.memory[CONTROL_END]) + lingerTicks;
          delete self.memory[CONTROL_END];
        }
        if (applications?.some(({ cc, strength }) => qualifies(cc, strength))) end = Math.max(end, tick + lingerTicks);
        if (end <= tick) return clear();
        self.memory[RESISTANCE_END] = end;
        if (!self.controlResistance) log(world, self.side, `Unflinching gains ${armor} armor and ${magicResistance} magic resistance`);
        self.controlResistance = resistance;
      },
    },
    assumptions: [
      "Unflinching grants flat bonus armor and magic resistance after an accepted hostile champion control packet, through control and for two seconds after its actual end. Native ability, attack, summon and scheduled contacts settle before a new grant. Earlier active resistance still applies.",
      "Accepted drowsy, cripple and displacement follow their native lifetimes. Kinematics and direct channel disruption leave the window alone. Native owned-summon control uses champion owner credit; clone participation and exact ordering across separate live impacts still need review.",
    ],
  };
}

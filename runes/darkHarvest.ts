import { toTicks } from "../engine/rules/time";
import { allocateCastInstance, withCastInstance } from "../engine/sim/castInstance";
import { applyEffect } from "../engine/sim/combat";
import { derive } from "../engine/sim/derived";
import type { FighterSpec, HookContext, ResolvedDamageSnapshot } from "../engine/sim/spec";
import type { Unit } from "../engine/sim/state";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["darkHarvest"];
const LABEL = "Dark Harvest";
const READY = "rune:dark-harvest:ready";
const PENDING = "rune:dark-harvest:pending";
const SOULS = "rune:dark-harvest:souls";

export function checkedDarkHarvestRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Dark Harvest requires reviewed rules");
  const rules = value as Rules;
  if (!(rules.threshold > 0 && rules.threshold < 1)
    || ![rules.baseDamage, rules.soulDamage, rules.bonusAd, rules.ap, rules.minimum].every(n => Number.isFinite(n) && n > 0)
    || ![rules.soulDelay, rules.cooldown, rules.reset].every(n => Number.isSafeInteger(toTicks(n)) && toTicks(n) > 0)
    || !(rules.reset < rules.soulDelay && rules.soulDelay < rules.cooldown)) {
    throw new Error("Dark Harvest requires valid damage, health threshold and timers");
  }
  return { ...rules };
}

export function checkedDarkHarvestSouls(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throw new Error("Dark Harvest requires explicit nonnegative safe-integer starting darkHarvestSouls");
  }
  return value;
}

function living(unit: Unit): boolean {
  return unit.alive && unit.hp > 0 && !unit.fallen && !unit.deathNotified && !unit.deathDefied && !unit.resurrection;
}

function champion(unit: Unit): boolean {
  return unit.petId === undefined && unit.spec.unitClass !== "clone"
    && (unit.spec.targetClass === undefined || unit.spec.targetClass === "champion");
}

function qualifyingPacket(damage: ResolvedDamageSnapshot, minimum: number): boolean {
  if (!Number.isFinite(damage.mitigated) || damage.mitigated <= 0) return false;
  const blaze = damage.source.kind === "champion" && damage.source.fighterId === "brand" && damage.persistent && damage.abilityName === "Blaze";
  if (blaze) return true;
  if (damage.mitigated < minimum) return false;
  return damage.source.kind === "pet" || damage.kind === "basic" || damage.kind === "spell" || damage.kind === "default"
    || damage.source.fighterId === "teemo" && damage.abilitySlot === "E" && damage.kind === "proc";
}

export function buildDarkHarvest(form: FighterSpec, input: Pick<CombatRuneRules, "darkHarvest">, startingSouls: unknown): RuneEffectBuild {
  const rules = checkedDarkHarvestRules(input.darkHarvest);
  const initialSouls = checkedDarkHarvestSouls(startingSouls);
  if (form.adaptiveType !== "Physical" && form.adaptiveType !== "Magic") {
    throw new Error("Dark Harvest requires the champion's explicit adaptive damage tie type");
  }
  // Bound the declared history to exact integer scaling, with room for new Souls.
  if (initialSouls > Math.floor((Number.MAX_SAFE_INTEGER - rules.baseDamage) / rules.soulDamage) - 1) {
    throw new Error("Dark Harvest starting Souls exceed the supported damage range");
  }
  const delay = toTicks(rules.soulDelay), cooldown = toTicks(rules.cooldown), reset = toTicks(rules.reset);

  function collect({ tick, memory, log }: HookContext): void {
    if (typeof memory[PENDING] !== "number" || tick < memory[PENDING]) return;
    delete memory[PENDING];
    memory[SOULS] = Number(memory[SOULS] ?? initialSouls) + 1;
    log("Dark Harvest collects a Soul");
  }

  return {
    observeDamageHealth: true,
    hooks: {
      onTickStart: collect,
      onDamageResolved(ctx) {
        const { world, self, enemy, memory, tick, damage } = ctx;
        if (self !== world.units[self.side] || !champion(self) || !living(self)
          || enemy !== world.units[enemy.side] || !champion(enemy) || !living(enemy)
          || damage.source.side !== self.side || (damage.source.kind !== "champion" && damage.source.kind !== "pet")
          || damage.target.kind !== "champion" || damage.target.side !== enemy.side) return;
        const before = damage.healthBeforeDamage;
        if (!before || before.deathState || !(before.hp > 0 && before.hp < before.maxHp * rules.threshold)
          || !qualifyingPacket(damage, rules.minimum)) return;

        collect(ctx);
        if (memory[PENDING] !== undefined || tick < Number(memory[READY] ?? 0)) return;
        const { bonusAd, ap } = derive(self);
        const physical = bonusAd === ap ? self.spec.adaptiveType === "Physical" : bonusAd > ap;
        const base = rules.baseDamage + Number(memory[SOULS] ?? initialSouls) * rules.soulDamage + rules.bonusAd * bonusAd + rules.ap * ap;
        memory[READY] = tick + cooldown;
        memory[PENDING] = tick + delay;
        ctx.log("Dark Harvest triggers");
        const cast = allocateCastInstance(world, self);
        const deliver = () => applyEffect(world, self, enemy, {
          type: "damage", amount: { base }, damageType: physical ? "physical" : "magic", label: LABEL,
          observedDamageKind: "proc", petDamageCategory: "proc", noLifeSteal: true,
        }, { scale: 1 });
        if (cast === undefined) deliver();
        else withCastInstance(world, self, cast, deliver);
      },
      onKill({ memory, tick, victim, killCredit }) {
        const ready = Number(memory[READY] ?? 0);
        if (ready > tick && "side" in victim && champion(victim) && killCredit?.victimIsEnemyChampionBody) {
          memory[READY] = Math.min(ready, tick + reset);
        }
      },
    },
    assumptions: [
      "Dark Harvest samples the living champion's health before the triggering packet. The minimum qualifying damage is measured after mitigation, including shield absorption. Its bonus damage resolves immediately after the triggering packet while the target survives.",
      "Explicit prior Souls contribute to damage. New Souls are available after 1.75 seconds, rounded up to the next simulation tick. A credited champion takedown shortens any longer remaining cooldown to one second, while a pending Soul still gates activation.",
      "The ordinary champion damage path includes sourced pet damage, Brand Blaze and Teemo Toxic Shot. Clone targets, lethal triggering packets, unclassified custom packets and indirect minion, monster or turret kills need further coverage.",
    ],
  };
}

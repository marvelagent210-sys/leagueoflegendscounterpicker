import { toTicks } from "../engine/rules/time";
import { derive } from "../engine/sim/derived";
import type { HookContext } from "../engine/sim/spec";
import type { Unit } from "../engine/sim/state";
import { itemOrSummonerDamage } from "./damageSources";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";
import type { ManaflowHistory } from "./equipOptions";

type Rules = CombatRuneRules["manaflowBand"];
const LABEL = "Manaflow Band";
const GRANT = "rune:manaflow-band:8226";
const STACKS = GRANT + ":stacks";
const DEADLINE = GRANT + ":deadline";

export function checkedManaflowRules(input: unknown): Rules {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Manaflow Band requires reviewed rules");
  const { manaPerStack, maxMana, cooldown, restoreRatio, restoreInterval } = input as Rules;
  if (!Number.isSafeInteger(manaPerStack) || manaPerStack <= 0 || !Number.isSafeInteger(maxMana)
    || maxMana < manaPerStack || maxMana % manaPerStack !== 0
    || ![cooldown, restoreInterval].every(seconds => Number.isFinite(seconds) && Number.isSafeInteger(toTicks(seconds)) && toTicks(seconds) > 0)
    || !Number.isFinite(restoreRatio) || restoreRatio <= 0 || restoreRatio > 1) {
    throw new Error("Manaflow Band requires a valid mana curve, cooldown and recovery interval");
  }
  return { manaPerStack, maxMana, cooldown, restoreRatio, restoreInterval };
}

export function checkedManaflowHistory(input: unknown): ManaflowHistory {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Manaflow Band requires declared starting stacks and timer seconds (--manaflow-history or --enemy-manaflow-history)");
  }
  const { stacks, timerSeconds } = input as ManaflowHistory;
  if (Object.keys(input).some(key => key !== "stacks" && key !== "timerSeconds")
    || !Number.isSafeInteger(stacks) || stacks < 0 || !Number.isFinite(timerSeconds) || timerSeconds < 0) {
    throw new Error("Manaflow Band requires a nonnegative integer stack count and finite nonnegative timer seconds");
  }
  return { stacks, timerSeconds };
}

export function buildManaflowBand(input: Pick<CombatRuneRules, "manaflowBand">, start: unknown): RuneEffectBuild {
  const { manaPerStack, maxMana, cooldown, restoreRatio, restoreInterval } = checkedManaflowRules(input.manaflowBand);
  const maxStacks = maxMana / manaPerStack;
  const history = checkedManaflowHistory(start);
  const limit = history.stacks === maxStacks ? restoreInterval : cooldown;
  if (history.stacks > maxStacks) throw new Error(`Manaflow Band requires an integer starting stack count from 0 to ${maxStacks}`);
  if (history.timerSeconds > limit) {
    throw new Error(`Manaflow Band requires starting timer seconds from 0 to ${limit} at ${history.stacks} stacks`);
  }
  const cooldownTicks = toTicks(cooldown);
  const intervalTicks = toTicks(restoreInterval);
  const owner = ({ self, world }: HookContext) => self === world.units[self.side] && self.petId === undefined
    && self.spec.unitClass !== "clone";
  const living = (self: Unit) => self.alive && self.hp > 0 && !self.fallen && !self.resurrection;

  function setBonus(ctx: HookContext, stacks: number): void {
    const value = stacks * manaPerStack;
    const previous = ctx.self.statuses.find(status => status.memoKey === GRANT);
    if (previous) previous.value = value;
    else if (value > 0) {
      ctx.self.statuses.push({
        kind: "stat", key: "maxResource", value, source: ctx.self.side, startTick: ctx.tick,
        endTick: Infinity, persistThroughDeath: true, memoKey: GRANT, ability: LABEL,
      });
    }
  }

  function gain(ctx: HookContext): void {
    const { self, memory, tick } = ctx;
    const stacks = memory[STACKS], ready = memory[DEADLINE];
    if (!owner(ctx) || !living(self) || self.spec.resourceType !== "Mana"
      || typeof stacks !== "number" || typeof ready !== "number"
      || stacks >= maxStacks || tick < ready) return;
    const next = stacks + 1;
    memory[STACKS] = next;
    memory[DEADLINE] = tick + (next === maxStacks ? intervalTicks : cooldownTicks);
    setBonus(ctx, next);
    // The live deduction is capped at zero before the grant restores the flat amount.
    self.resource = Math.min(derive(self).maxResource, Math.max(self.resource, manaPerStack));
    ctx.log(`Manaflow Band reaches ${next}/${maxStacks} stacks`);
  }

  return {
    // Resolved damage then names the ability it came from (item:, summoner:).
    observeDamageHealth: true,
    beforeStart(ctx) {
      if (!owner(ctx) || ctx.memory[STACKS] !== undefined) return;
      ctx.memory[STACKS] = history.stacks;
      ctx.memory[DEADLINE] = toTicks(history.timerSeconds);
      setBonus(ctx, history.stacks);
      if (history.stacks > 0 && ctx.self.spec.resourceStart === undefined) ctx.self.resource = derive(ctx.self).maxResource;
    },
    hooks: {
      onDamageResolved(ctx) {
        const damage = ctx.damage;
        if (damage.source.side !== ctx.self.side || damage.target.kind !== "champion"
          || damage.target.side === ctx.self.side || !(damage.mitigated > 0)) return;
        const spell = damage.source.kind === "champion" && damage.kind === "spell" && damage.castInstance !== undefined
          && damage.abilitySlot !== undefined && damage.abilitySlot !== "I" && !itemOrSummonerDamage(damage);
        if (spell || damage.source.kind === "pet") gain(ctx);
      },
      onEnemyDebuffApplied(ctx) {
        if (ctx.target.spec.unitClass !== "clone" && ctx.target.alive && ctx.target.hp > 0
          && (ctx.source === ctx.self || (ctx.source.petId !== undefined && ctx.source.spec.unitClass !== "clone"))) gain(ctx);
      },
      onTickStart(ctx) {
        if (!owner(ctx) || ctx.memory[STACKS] !== maxStacks) return;
        const next = ctx.memory[DEADLINE];
        if (typeof next !== "number" || ctx.tick < next) return;
        // Missed recovery pulses advance the clock without banking mana.
        ctx.memory[DEADLINE] = next + (Math.floor((ctx.tick - next) / intervalTicks) + 1) * intervalTicks;
        if (!living(ctx.self) || ctx.self.spec.resourceType !== "Mana") return;
        const maximum = derive(ctx.self).maxResource;
        const restored = Math.max(0, maximum - ctx.self.resource) * restoreRatio;
        if (restored > 0) {
          ctx.self.resource = Math.min(maximum, ctx.self.resource + restored);
          ctx.log(`Manaflow Band restores ${Number(restored.toFixed(2))} mana`);
        }
      },
    },
    assumptions: [
      "Manaflow Band uses declared starting stacks and the seconds until the next award or recovery pulse. The final stack starts a five-second recovery timer.",
      "Accepted non-innate spell damage, owned pet damage and supported native debuffs can earn a stack. The model observes positive slows, immobilization, damaging DoTs and resistance shred through native delivery.",
      "Item-active and summoner-spell damage is the Damage article's Item class, not ability damage, so it earns no stack; their slows and damage over time still count as debuffs.",
      "The flat stack enters the normal maximum-mana conversion. Mana already at 25 or more is preserved, and the documented floor edge case can raise a smaller pool to 25. Exact live resource conversion and additional debuff tags remain open.",
    ],
  };
}

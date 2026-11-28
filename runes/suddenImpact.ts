import { toTicks } from "../engine/rules/time";
import { applyEffect } from "../engine/sim/combat";
import type { HookContext } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["suddenImpact"];
const LABEL = "Sudden Impact";
const ARMED = "rune:sudden-impact:armed";
const READY = "rune:sudden-impact:ready";
const STEALTH = "rune:sudden-impact:stealth";
const DASH = "rune:sudden-impact:dash";
const CUSTOM_DASHES: Readonly<Record<string, string>> = { Kalista: "Hop", Rengar: "leap", Talon: "Q" };

export function checkedSuddenImpactRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Sudden Impact requires reviewed rules");
  const rules = value as Rules;
  if (rules.modelLevel !== 20 || !Number.isFinite(rules.damage) || rules.damage <= 0
    || ![rules.window, rules.cooldown].every(n => Number.isFinite(n) && toTicks(n) > 0 && Number.isSafeInteger(toTicks(n)))
    || rules.cooldown <= rules.window) throw new Error("Sudden Impact requires valid level-20 damage and timers");
  return { ...rules };
}

function owner({ self, world }: HookContext): boolean {
  return self === world.units[self.side] && self.spec.unitClass !== "clone"
    && self.alive && self.hp > 0 && !self.fallen && !self.resurrection;
}

export function buildSuddenImpact(input: Pick<CombatRuneRules, "suddenImpact">): RuneEffectBuild {
  const rules = checkedSuddenImpactRules(input.suddenImpact);
  const window = toTicks(rules.window), cooldown = toTicks(rules.cooldown);

  function expire({ memory, tick }: HookContext): void {
    const end = Number(memory[ARMED] ?? Infinity);
    if (tick < end) return;
    delete memory[ARMED];
    memory[READY] = end + cooldown;
  }

  function arm(ctx: HookContext, tick = ctx.tick): void {
    expire(ctx);
    if (!owner(ctx) || tick < Number(ctx.memory[READY] ?? 0)) return;
    // An independently qualified movement refreshes an unused ready window.
    ctx.memory[ARMED] = Math.max(Number(ctx.memory[ARMED] ?? 0), tick + window);
    ctx.log(`${LABEL} readies`);
  }

  function observeStealth(ctx: HookContext): void {
    expire(ctx);
    const { self, tick, memory } = ctx;
    const previous = memory[STEALTH];
    if (!owner(ctx)) { delete memory[STEALTH]; return; }
    let end = tick;
    for (const status of self.statuses) {
      if (status.kind === "state" && (status.key === "invisible" || status.key === "camouflage")) end = Math.max(end, status.endTick);
    }
    if (end > tick) memory[STEALTH] = end;
    else if (typeof previous === "number") {
      delete memory[STEALTH];
      arm(ctx, Math.min(tick, previous));
    }
  }

  function noteDash(ctx: HookContext, ability: string, startTick: number): void {
    const key = `${startTick}:${ability}`;
    if (ctx.memory[DASH] === key) return;
    ctx.memory[DASH] = key;
    arm(ctx);
  }

  function observeCustomDash(ctx: HookContext): void {
    const { self, tick } = ctx;
    const id = self.spec.championId ?? self.spec.id;
    const action = self.action;
    if (action?.kind === "dash" && action.startTick === tick && CUSTOM_DASHES[id] === action.ability) {
      noteDash(ctx, action.ability, action.startTick);
    }
  }

  function observeCast(ctx: HookContext): void {
    observeStealth(ctx);
    observeCustomDash(ctx);
  }

  return {
    hooks: {
      onStart: observeStealth,
      onTickStart: observeStealth,
      onCastStart: observeCast,
      onCast: observeCast,
      onAttackWindup: observeStealth,
      onAttackRelease: observeCustomDash,
      onDashStarted(ctx) { noteDash(ctx, ctx.action.ability, ctx.action.startTick); },
      onDashTick(ctx) {
        const id = ctx.self.spec.championId ?? ctx.self.spec.id;
        if (ctx.ability.delivery.kind !== "dash" && CUSTOM_DASHES[id] !== ctx.ability.key) return;
        noteDash(ctx, ctx.action.ability, ctx.action.startTick);
      },
      onBlinkEnd: arm,
      onMovementObserved(ctx) {
        const id = ctx.self.spec.championId ?? ctx.self.spec.id;
        const { body, kind, ability } = ctx.movementEvent;
        // Phase Dive emits its first dash as an immediate kit-owned segment.
        if (id === "Ekko" && body.side === ctx.self.side && body.kind === "champion" && kind === "dash" && ability === "E") arm(ctx);
      },
      onCombatActivity(ctx) {
        const { combatActivity: event, self, world, enemy, tick, memory } = ctx;
        if (event.kind !== "damage" || event.source.side !== self.side || event.source.kind !== "champion"
          || event.target.side === self.side || event.target.kind !== "champion" || !owner(ctx) || !enemy.alive || enemy.hp <= 0) return;
        observeStealth(ctx);
        if (tick >= Number(memory[ARMED] ?? 0)) return;
        delete memory[ARMED];
        memory[READY] = tick + cooldown;
        applyEffect(world, self, enemy, { type: "damage", damageType: "true", amount: { base: rules.damage },
          label: LABEL, observedDamageKind: "proc", petDamageCategory: "proc" }, { scale: 1 });
      },
    },
    assumptions: [
      "Accepted dashes arm before their first movement contact. Blink completion and observed exits from invisibility or camouflage can also ready Sudden Impact.",
      "A separate eligible movement refreshes the unused four-second window. The ten-second cooldown starts on damage or expiry. Accepted zero damage can consume the window.",
      "Unclassified custom movement and stealth transitions between observation phases need separate review. Only damage from the rune owner's champion body consumes the ready window.",
    ],
  };
}

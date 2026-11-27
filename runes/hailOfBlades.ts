import { toTicks } from "../engine/rules/time";
import { derive } from "../engine/sim/derived";
import type { HookContext } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["hailOfBlades"];
const LABEL = "Hail of Blades";
const STAMP = "rune:hail-of-blades:windup";
const CHARGES = "rune:hail-of-blades:charges";
const END = "rune:hail-of-blades:end";
const READY = "rune:hail-of-blades:ready";
const RESETS = "rune:hail-of-blades:resets";
const CANCEL_REFRESH = "rune:hail-of-blades:cancel-refresh";
const SPEED = "rune:hail-of-blades:speed";
const CAP = "rune:hail-of-blades:cap";

// Native keys for verified client attack-reset spell tags and patch-specific exceptions.
const RESET_CASTS = new Map<string, readonly string[]>([
  ["Blitzcrank", ["E"]], ["Camille", ["Q", "Q2"]], ["Darius", ["W"]], ["Fiora", ["E"]],
  ["Garen", ["Q"]], ["Jax", ["W"]], ["Leona", ["Q"]], ["Lucian", ["E"]], ["MonkeyKing", ["Q"]],
  ["Nasus", ["Q"]], ["Renekton", ["W", "Wfury"]], ["Rengar", ["Q", "Q2"]], ["Sett", ["Q", "E"]],
  ["Shyvana", ["Q", "Q2", "Q3"]], ["Sivir", ["W"]], ["Sylas", ["W"]], ["Talon", ["Q", "Qdash"]],
  ["Trundle", ["Q"]], ["Vayne", ["Q"]], ["Volibear", ["Q"]],
  ["XinZhao", ["Q"]], ["Yorick", ["Q"]],
]);
const CAP_EXCEPTIONS = new Set(["Graves", "Jhin", "Zeri"]);
const champion = (ctx: HookContext): string => ctx.self.spec.championId ?? ctx.self.spec.id;
const livingOwner = ({ self, world }: HookContext): boolean =>
  self === world.units[self.side] && self.spec.unitClass !== "clone"
  && self.alive && self.hp > 0 && !self.fallen && !self.resurrection;
const opposingBody = ({ self, enemy, world }: HookContext): boolean =>
  enemy.side !== self.side && enemy === world.units[enemy.side] && enemy.spec.unitClass !== "clone"
  && (enemy.spec.targetClass === undefined || enemy.spec.targetClass === "champion") && enemy.alive && enemy.hp > 0;
const charges = ({ memory }: HookContext): number => Number(memory[CHARGES] ?? 0);

export function checkedHailOfBladesRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Hail of Blades requires reviewed rules");
  const rules = value as Rules;
  const { duration, cooldown, attacks, maxResets, melee, ranged, cap, baseDamage, bonusAd, ap } = rules;
  if (![duration, cooldown, melee, ranged, cap, baseDamage, bonusAd, ap].every(n => Number.isFinite(n) && n > 0)
    || attacks !== 3 || maxResets !== 2 || melee <= ranged || ranged >= 1
    || !Number.isSafeInteger(toTicks(duration)) || !Number.isSafeInteger(toTicks(cooldown))) {
    throw new Error("Hail of Blades requires valid attack limits, timers, speed and damage");
  }
  return { ...rules };
}

export function buildHailOfBlades(input: Pick<CombatRuneRules, "hailOfBlades">): RuneEffectBuild {
  const rules = checkedHailOfBladesRules(input.hailOfBlades);
  const duration = toTicks(rules.duration), cooldown = toTicks(rules.cooldown);

  function setSpeed(ctx: HookContext, active: boolean): void {
    ctx.buff(SPEED, "attackSpeed", active ? (ctx.self.spec.attack.ranged ? rules.ranged : rules.melee) : 0, Infinity);
    ctx.buff(CAP, "attackSpeedCap", active && !CAP_EXCEPTIONS.has(champion(ctx)) ? rules.cap : 0, Infinity);
  }

  function close(ctx: HookContext, end: number): void {
    ctx.memory[READY] = end + cooldown;
    delete ctx.memory[STAMP];
    delete ctx.memory[CHARGES];
    delete ctx.memory[END];
    delete ctx.memory[RESETS];
    delete ctx.memory[CANCEL_REFRESH];
    setSpeed(ctx, false);
  }

  function cancel(ctx: HookContext): void {
    const { memory, tick } = ctx;
    delete memory[STAMP];
    if (charges(ctx) === 0) {
      // The live initial cancellation's brief lockout is unquantified.
      setSpeed(ctx, false);
    } else if (memory[CANCEL_REFRESH] !== true) {
      memory[END] = tick + duration;
      memory[CANCEL_REFRESH] = true;
    }
  }

  function settle(ctx: HookContext): void {
    const { self, memory, tick } = ctx;
    const end = Number(memory[END] ?? Infinity);
    if (tick >= end) close(ctx, end);
    else if (end < Infinity && (!self.alive || self.hp <= 0 || self.fallen || self.resurrection)) close(ctx, tick);
    const stamp = memory[STAMP];
    if (stamp !== undefined && ![self.action, self.pendingAttack].some(action => action?.kind === "windup" && action.startTick === stamp)) cancel(ctx);
  }

  return {
    hooks: {
      onTickStart: settle,
      onFormChanged(ctx) {
        if (charges(ctx) > 0 || ctx.memory[STAMP] !== undefined) setSpeed(ctx, true);
      },
      onAttackWindup(ctx) {
        settle(ctx);
        if (ctx.targetPet || !livingOwner(ctx) || !opposingBody(ctx) || ctx.self.spec.attack.triggersOnAttack === false
          || ctx.tick < Number(ctx.memory[READY] ?? 0)) return;
        ctx.memory[STAMP] = ctx.tick;
        if (charges(ctx) === 0 && champion(ctx) !== "Jhin") setSpeed(ctx, true);
      },
      onAttackWindupCancelled(ctx) {
        if (ctx.memory[STAMP] === ctx.action.startTick) cancel(ctx);
      },
      onAttackRelease(ctx) {
        const { memory, action, procs, tick } = ctx;
        if (memory[STAMP] !== action.startTick) return;
        delete memory[STAMP];
        const first = charges(ctx) === 0;
        if (!ctx.accepted || ctx.targetPet || action.onAttackEffects !== undefined || !livingOwner(ctx) || !opposingBody(ctx)) {
          if (first) setSpeed(ctx, false);
          return;
        }
        const { bonusAd, ap, ad } = derive(ctx.self);
        if (champion(ctx) === "Jhin" && action.baseDamage === undefined) {
          // Whisper's first windup precedes the conversion. Keep the ordinary crit and fourth-shot bonus.
          action.baseDamage = { damageType: "physical", amount: { base: ad }, canCrit: true };
        }
        procs.push({ type: "damage", damageType: "true", amount: { base: rules.baseDamage + rules.bonusAd * bonusAd + rules.ap * ap },
          label: LABEL, petDamageCategory: "proc", observedDamageKind: "proc" });

        const remaining = first ? rules.attacks - 1 : charges(ctx) - 1;
        if (remaining === 0) { close(ctx, tick); return; }
        memory[CHARGES] = remaining;
        if (memory[CANCEL_REFRESH] !== true) memory[END] = tick + duration;
        delete memory[CANCEL_REFRESH];
        if (first) {
          setSpeed(ctx, true);
          ctx.log(`${LABEL} activates`);
        }
      },
      onCast(ctx) {
        if (!livingOwner(ctx) || !RESET_CASTS.get(champion(ctx))?.includes(ctx.ability.key)) return;
        settle(ctx);
        if (charges(ctx) === 0 || Number(ctx.memory[RESETS] ?? 0) >= rules.maxResets) return;
        ctx.memory[CHARGES] = charges(ctx) + 1;
        ctx.memory[RESETS] = Number(ctx.memory[RESETS] ?? 0) + 1;
        ctx.log(`${LABEL} gains an extra attack`);
      },
    },
    assumptions: [
      "Hail of Blades accelerates the first ordinary champion windup and spends an empowered attack on release. True damage is a separate contact proc with bonus AD and AP sampled at release.",
      "A cancelled initial windup leaves the rune ready. One observed cancelled windup per available stack refreshes its duration and prevents the following release from refreshing it again.",
      "Reviewed native cast keys grant up to two extra attacks per window. Unreviewed resets, custom attack replacements, champion clones, and the Yasuo and Yone Q interactions remain outside this model.",
    ],
  };
}

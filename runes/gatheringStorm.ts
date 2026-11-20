import { toTicks } from "../engine/rules/time";
import type { FighterSpec, HookContext } from "../engine/sim/spec";
import type { Status } from "../engine/sim/state";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";
import { checkedMatchSeconds } from "./equipOptions";

type Rules = CombatRuneRules["gatheringStorm"];
const LABEL = "Gathering Storm";
const GRANT = "rune:gathering-storm:8236";
const AWARDED = GRANT + ":intervals";
const NEXT_TICK = GRANT + ":next-tick";

export function checkedGatheringStormRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Gathering Storm requires reviewed rules");
  }
  const { intervalSeconds, forceCoefficient, adRatio, apRatio } = value as Rules;
  if (!Number.isSafeInteger(intervalSeconds) || intervalSeconds <= 0 || !Number.isSafeInteger(toTicks(intervalSeconds))
    || typeof forceCoefficient !== "number" || !Number.isFinite(2 * forceCoefficient) || forceCoefficient <= 0
    || adRatio !== 0.6 || apRatio !== 1) {
    throw new Error("Gathering Storm requires a valid award interval and adaptive force conversion");
  }
  return { intervalSeconds, forceCoefficient, adRatio, apRatio };
}

export function buildGatheringStorm(form: FighterSpec, input: Pick<CombatRuneRules, "gatheringStorm">, elapsed: unknown): RuneEffectBuild {
  if (form.adaptiveType !== "Physical" && form.adaptiveType !== "Magic") {
    throw new Error("Gathering Storm requires the champion's explicit adaptive force tie type");
  }
  const rules = checkedGatheringStormRules(input.gatheringStorm);
  const elapsedSeconds = checkedMatchSeconds(elapsed);
  const { intervalSeconds, forceCoefficient, adRatio, apRatio } = rules;
  // Anchor later awards to one relative tick deadline so rounding cannot accumulate.
  const partialInterval = elapsedSeconds % intervalSeconds;
  const startingIntervals = Math.round((elapsedSeconds - partialInterval) / intervalSeconds);
  if (!Number.isSafeInteger(startingIntervals + 1)) {
    throw new Error("Gathering Storm matchSeconds must allow distinct award intervals");
  }
  const intervalTicks = toTicks(intervalSeconds);
  const firstAwardTick = Math.max(1, toTicks(intervalSeconds - partialInterval));
  const owner = ({ self, world }: HookContext) =>
    world.units[self.side] === self && self.petId === undefined && self.spec.unitClass !== "clone";
  const active = ({ self }: HookContext) => self.statuses.find(status => status.memoKey === GRANT);

  function setStats({ self, memory }: HookContext, status: Status, force: number): void {
    const ad = memory["rune-shards:purchased-ad"] ?? self.spec.bonus?.ad ?? 0;
    const ap = memory["rune-shards:purchased-ap"] ?? self.spec.bonus?.ap ?? 0;
    const tie = self.spec.adaptiveType;
    if (typeof ad !== "number" || !Number.isFinite(ad) || typeof ap !== "number" || !Number.isFinite(ap)
      || (tie !== "Physical" && tie !== "Magic")) {
      throw new Error("Gathering Storm needs finite plain-stat purchases and an explicit adaptive force tie type");
    }
    const physical = ad > ap || (ad === ap && tie === "Physical");
    status.key = physical ? "AD" : "AP";
    status.value = force * (physical ? adRatio : apRatio);
  }

  function forceFor(intervals: number): number {
    const force = forceCoefficient * intervals * (intervals + 1);
    if (!Number.isSafeInteger(intervals) || !Number.isFinite(force)) {
      throw new Error("Gathering Storm adaptive force exceeds the supported numeric range");
    }
    return force;
  }

  function award(ctx: HookContext, intervals: number): void {
    const force = forceFor(intervals);
    const previous = active(ctx);
    const status: Status = previous ?? {
      kind: "stat", key: "AD", source: ctx.self.side, startTick: ctx.tick, endTick: Infinity,
      value: 0, memoKey: GRANT, ability: LABEL, persistThroughDeath: true,
    };
    setStats(ctx, status, force);
    if (!previous) ctx.self.statuses.push(status);
    ctx.memory[AWARDED] = intervals;
    ctx.memory[NEXT_TICK] = firstAwardTick + (intervals - startingIntervals) * intervalTicks;
    ctx.log(`Gathering Storm reaches ${force} adaptive force at ${intervals * intervalSeconds} seconds of match time`);
  }

  return {
    beforeStart(ctx) {
      if (startingIntervals > 0 && owner(ctx) && ctx.memory[AWARDED] === undefined) award(ctx, startingIntervals);
    },
    hooks: {
      onTickStart(ctx) {
        const nextTick = Number(ctx.memory[NEXT_TICK] ?? firstAwardTick);
        if (ctx.tick < nextTick || !owner(ctx)) return;
        const intervals = startingIntervals + 1 + Math.floor((ctx.tick - firstAwardTick) / intervalTicks);
        award(ctx, intervals);
      },
      onFormChanged(ctx) {
        const intervals = ctx.memory[AWARDED];
        if (typeof intervals !== "number" || !owner(ctx)) return;
        const status = active(ctx);
        if (status) setStats(ctx, status, forceFor(intervals));
      },
    },
    assumptions: [
      "Gathering Storm uses the declared match time. The total grows every ten minutes and is available before native combat events on the first eligible tick.",
      "Adaptive type compares purchased AD and AP at each award and form change. Equal purchases use the current champion adaptive type. Stat shards and champion passive stats are excluded from the comparison. Exact live conversion timing remains unmeasured.",
    ],
  };
}

import { IMMOBILIZING, type CCType } from "../engine/rules/crowdControl";
import { toTicks } from "../engine/rules/time";
import { canSee } from "../engine/sim/combat";
import type { HookContext } from "../engine/sim/spec";
import type { Status } from "../engine/sim/state";
import { purchasedAdaptiveType } from "./adaptiveForce";
import type { RuneEquipOptions } from "./equipOptions";
import type { RuneEffectBuild } from "./effectRuntime";
import type { GroupOneRules } from "./groupOneRules";

const ULTIMATE = "rune:ultimate-hunter";
const BOUNTIES = ULTIMATE + ":bounties";
const CLAIMED = ULTIMATE + ":claimed";

export function buildUltimateHunter(rules: GroupOneRules["ultimateHunter"], history: RuneEquipOptions["ultimateHunter"]): RuneEffectBuild {
  if (!history || !Number.isInteger(history.bounties) || history.bounties < 0 || history.bounties > rules.maximum
    || typeof history.opponentClaimed !== "boolean" || history.opponentClaimed && history.bounties === 0
    || !history.opponentClaimed && history.bounties === rules.maximum) {
    throw new Error("Ultimate Hunter requires a valid starting bounty count and whether the opponent has already been claimed");
  }
  const { bounties, opponentClaimed } = history;
  function award(ctx: HookContext): void {
    ctx.buff(ULTIMATE, "ultimateAbilityHaste", rules.base + Number(ctx.memory[BOUNTIES]) * rules.perBounty, Infinity);
    const status = ctx.self.statuses.find(status => status.memoKey === "buff:" + ULTIMATE);
    if (status) status.persistThroughDeath = true;
  }
  return {
    beforeStart(ctx) {
      ctx.memory[BOUNTIES] = bounties;
      ctx.memory[CLAIMED] = opponentClaimed;
      award(ctx);
    },
    hooks: {
      onKill(ctx) {
        if (ctx.memory[CLAIMED] || !ctx.killCredit?.victimIsEnemyChampionBody
          || ctx.victim !== ctx.world.units[1 - ctx.self.side]) return;
        ctx.memory[CLAIMED] = true;
        ctx.memory[BOUNTIES] = Math.min(rules.maximum, Number(ctx.memory[BOUNTIES]) + 1);
        award(ctx);
        ctx.log("Ultimate Hunter earns a bounty");
      },
    },
    assumptions: ["Ultimate Hunter uses a declared starting bounty count and opponent claim. Haste applies to the owning champion's ultimate cooldown and recharge through native ability classification."],
  };
}

const APPROACH = "rune:approach-velocity";
const OBSERVED = APPROACH + ":seen:";
const movementImpairment = (key: string): boolean => key === "slow" || key === "ground" || IMMOBILIZING.has(key as CCType);
const visibleClaim = (status: Status) => OBSERVED + status.key + ":" + status.startTick;

export function buildApproachVelocity(rules: GroupOneRules["approachVelocity"]): RuneEffectBuild {
  function update(ctx: HookContext): void {
    const { self, enemy, tick, memory } = ctx;
    const direction = self.facing ?? (self.side === 0 ? 1 : -1);
    const distance = enemy.x - self.x;
    const active = enemy.statuses.filter(status => status.kind === "cc" && status.endTick > tick && movementImpairment(status.key));
    for (const key of Object.keys(memory)) {
      if (key.startsWith(OBSERVED) && !active.some(status => visibleClaim(status) === key)) delete memory[key];
    }
    const facingEnemy = distance * direction >= 0 && self.alive && self.hp > 0 && enemy.alive && enemy.hp > 0;
    const enhanced = facingEnemy && active.some(status => status.source === self.side && memory[visibleClaim(status)] === true);
    const nearby = facingEnemy && active.length > 0 && Math.abs(distance) <= rules.range && canSee(enemy, self);
    ctx.buff(APPROACH, "moveSpeedMultiplier", enhanced ? rules.own : nearby ? rules.other : 0, Infinity);
  }
  return {
    hooks: {
      onTickStart: update,
      onMovementObserved: update,
      onCombatActivity(ctx) {
        const { self, enemy, combatActivity: event } = ctx;
        if (event.kind !== "cc" || !event.cc || !movementImpairment(event.cc) || event.target.side !== enemy.side
          || event.target.kind !== "champion") return;
        if (event.source.side === self.side && canSee(enemy, self)) {
          const applied = enemy.statuses.find(status => status.kind === "cc" && status.source === self.side
            && status.key === event.cc && status.startTick === event.tick && status.endTick > event.tick);
          if (applied) ctx.memory[visibleClaim(applied)] = true;
        }
        update(ctx);
      },
    },
    assumptions: ["Approach Velocity checks facing and native visibility on the simulator's line. Owned visible-at-application movement impairment gives the larger bonus. The model updates on contacts, movement and tick start."],
  };
}

const WATER = "rune:waterwalking";
const IN_WATER = WATER + ":active";
const EXIT = WATER + ":exit";

export function buildWaterwalking(rules: GroupOneRules["waterwalking"], river: RuneEquipOptions["waterwalkingRiver"]): RuneEffectBuild {
  function update(ctx: HookContext): void {
    const { self, tick, memory } = ctx;
    const here = Boolean(self.alive && self.hp > 0 && (river === "all" || river && self.x >= river[0] && self.x <= river[1]));
    if (here) {
      memory[IN_WATER] = true;
      delete memory[EXIT];
      const ad = purchasedAdaptiveType(self, "Waterwalking") === "Physical";
      ctx.buff(WATER + ":adaptive", ad ? "AD" : "AP", rules.force * (ad ? 0.6 : 1), Infinity);
      ctx.buff(WATER + ":speed", "moveSpeedFlat", rules.movement, Infinity);
      return;
    }
    if (memory[IN_WATER]) {
      delete memory[IN_WATER];
      memory[EXIT] = tick;
      ctx.buff(WATER + ":adaptive", "AD", 0, 0);
    }
    if (typeof memory[EXIT] === "number") {
      const remaining = Math.max(0, 1 - (tick - memory[EXIT]) / toTicks(1));
      ctx.buff(WATER + ":speed", "moveSpeedFlat", rules.movement * remaining, Infinity);
      if (remaining === 0) delete memory[EXIT];
    }
  }
  return {
    beforeStart: update,
    hooks: { onTickStart: update, onMovementObserved: update, onFormChanged: update },
    assumptions: ["Waterwalking uses an explicit river interval in simulator coordinates, or the entire arena. Adaptive force ends on exit and flat movement speed decays over one second."],
  };
}

export function buildCosmicInsight(rules: GroupOneRules["cosmicInsight"]): RuneEffectBuild {
  return {
    beforeStart(ctx) {
      ctx.buff("rune:cosmic-insight:summoner", "summonerSpellHaste", rules.summoner, Infinity);
      ctx.buff("rune:cosmic-insight:item", "itemHaste", rules.item, Infinity);
      for (const status of ctx.self.statuses) {
        if (status.memoKey?.startsWith("buff:rune:cosmic-insight:")) status.persistThroughDeath = true;
      }
    },
    assumptions: ["Cosmic Insight applies summoner haste and haste to items' native active cooldowns. Item-specific passive timers still require their own item-haste integration."],
  };
}

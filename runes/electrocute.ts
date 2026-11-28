import type { CCType } from "../engine/rules/crowdControl";
import { toTicks } from "../engine/rules/time";
import { currentCastInstance } from "../engine/sim/castInstance";
import { derive } from "../engine/sim/derived";
import type { CombatIdentity, HookContext } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["electrocute"];
const LABEL = "Electrocute";
const CLAIM = "rune:electrocute:cast:";
const COUNT = "rune:electrocute:count";
const END = "rune:electrocute:end";
const READY = "rune:electrocute:ready";
const EXCLUDED_CONTROL = new Set<CCType>(["blind", "cripple", "drowsy", "kinematics", "nearsight", "stasis"]);

export function checkedElectrocuteRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Electrocute requires reviewed rules");
  const rules = value as Rules;
  if (rules.modelLevel !== 20 || rules.stacks !== 3 || ![rules.baseDamage, rules.bonusAd, rules.ap].every(n => Number.isFinite(n) && n > 0)
    || ![rules.window, rules.delay, rules.cooldown].every(n => Number.isFinite(n) && toTicks(n) > 0 && Number.isSafeInteger(toTicks(n)))
    || !(rules.delay < rules.window && rules.window < rules.cooldown)) throw new Error("Electrocute requires valid level-20 damage and timers");
  return { ...rules };
}

function opposingChampion({ self, enemy, world }: HookContext): boolean {
  return self === world.units[self.side] && self.spec.unitClass !== "clone"
    && enemy.side !== self.side && enemy === world.units[enemy.side]
    && enemy.spec.unitClass !== "clone" && (enemy.spec.targetClass === undefined || enemy.spec.targetClass === "champion")
    && enemy.alive && enemy.hp > 0;
}

function ownedSource(ctx: HookContext, source: CombatIdentity): boolean {
  return source.side === ctx.self.side && (source.kind === "champion" || source.kind === "pet");
}

export function buildElectrocute(input: Pick<CombatRuneRules, "electrocute">): RuneEffectBuild {
  const rules = checkedElectrocuteRules(input.electrocute);
  const window = toTicks(rules.window), delay = toTicks(rules.delay), cooldown = toTicks(rules.cooldown);

  function gain(ctx: HookContext, id: number | undefined, special?: "suppression"): void {
    const { world, self, enemy, memory, tick } = ctx;
    if (id === undefined || !opposingChampion(ctx)) return;
    const key = CLAIM + id + (special ? ":" + special : "");
    if (memory[key] === true) return;
    memory[key] = true; // A late tick of the same cast cannot acquire a new stack.
    if (tick < Number(memory[READY] ?? 0)) return;

    if (tick >= Number(memory[END] ?? 0)) {
      memory[END] = tick + window;
      memory[COUNT] = 0;
    }
    const count = Number(memory[COUNT]) + 1;
    memory[COUNT] = count;
    if (count < rules.stacks) return;

    delete memory[COUNT];
    delete memory[END];
    memory[READY] = tick + cooldown;
    const { bonusAd, ap } = derive(self);
    const fromAd = rules.bonusAd * bonusAd, fromAp = rules.ap * ap;
    world.scheduled.push({
      tick: tick + delay, owner: self.side, target: enemy.side, scale: 1, persistsAfterDeath: true,
      effects: [{ type: "damage", damageType: fromAd > fromAp ? "physical" : "magic",
        amount: { base: rules.baseDamage + fromAd + fromAp }, label: LABEL, observedDamageKind: "proc", petDamageCategory: "proc" }],
    });
    ctx.log(`${LABEL} triggers`);
  }

  return {
    hooks: {
      onDamageResolved(ctx) {
        const { damage } = ctx;
        if (!ownedSource(ctx, damage.source) || damage.target.kind !== "champion" || damage.target.side !== ctx.enemy.side) return;
        if (damage.kind === "basic" || damage.kind === "spell" || damage.kind === "default"
          || damage.source.kind === "pet" && (damage.kind === "proc" || damage.kind === "pet")) gain(ctx, damage.castInstance);
      },
      onCombatActivity(ctx) {
        const { combatActivity: event } = ctx;
        if (event.kind !== "cc" || !event.cc || EXCLUDED_CONTROL.has(event.cc)
          || event.cc === "slow" && !(Number(event.ccStrength) > 0)
          || !ownedSource(ctx, event.source) || event.target.kind !== "champion" || event.target.side !== ctx.enemy.side) return;
        const ambessaR = (ctx.self.spec.championId ?? ctx.self.spec.id) === "Ambessa" && event.ability === "R";
        if (ambessaR && event.cc === "stun") return;
        // Ambessa's ultimate gets one claim for suppression and a second for the delayed hit.
        gain(ctx, event.castInstance, ambessaR && event.cc === "suppression" ? "suppression" : undefined);
      },
      onEnemyDebuffApplied(ctx) {
        if (ctx.debuffKind === "control" || ctx.source.spec.unitClass === "clone"
          || ctx.source !== ctx.self && ctx.source.petId === undefined) return;
        gain(ctx, currentCastInstance(ctx.world, ctx.source));
      },
    },
    assumptions: [
      "Electrocute counts distinct native cast IDs on the opposing champion. It starts a non-refreshing three-second window and starts cooldown at the third stack.",
      "Ambessa's ultimate suppression has a separate stack from its delayed damage. Other custom multi-hit exceptions and unbound sources need direct evidence.",
      "The lightning samples damage and type at the third stack. The separate proc uses ordinary mitigation on delivery and can resolve after its owner dies.",
    ],
  };
}

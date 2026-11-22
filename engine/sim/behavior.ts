/**
 * How units decide what to do.
 *
 * A behavior maps what a unit can see to its next command. Fights split into copies on
 * uncertain skillshots, so a behavior keeps any state of its own in `unit.memory`.
 *
 * Perception: a unit learns of anything its enemy starts (an attack windup, a cast, a
 * missile, a ground area) only `reactionTime` after it starts. Positions, health, cooldowns
 * and statuses are always known. In a branch where a skillshot misses, the unit sidestepped
 * it, so it doesn't count it as a threat.
 *
 * The default behavior is generated from the kit (PLAN.md section 4.4): close the gap, lead
 * with crowd control, use damage on cooldown, weave attack resets between attacks, save
 * defensive tools for the threats they answer (a spell shield for a stun, a dodge for
 * attacks, untargetability for a big hit, a dash for a decisive skillshot), cleanse long
 * crowd control, and finish with executes. What it does with them depends on its mode
 * (state.ts).
 */
import { CC_RULES, type CCType, IMMOBILIZING } from "../rules/crowdControl";
import { effectiveResist, mitigate } from "../rules/damage";
import { absorbWithShields, averageCritFactor, type Shield } from "../rules/defense";
import { toTicks } from "../rules/time";
import { EPSILON, attackRange, attackTiming, canCast, canStartAttack, canStartAttackOnPet, empowerStatus, heldInPlace, heldUntil, inAttackRange, inReach, missileArrivalTicks, targetRange } from "./actions";
import { abilityEffectMultiplier, canTarget, contactGap, edgeDistance, isUntargetable } from "./combat";
import { canAttack, canMove, ccTypes, derive, evaluate } from "./derived";
import { abilityOf } from "./forms";
import { hitChance } from "./hitModel";
import type { AbilitySpec, AttackSplit, Effect, Formula, StateType } from "./spec";
import { type Action, type Aim, type AttackHitOptions, type Mode, type Pet, type Side, type Unit, type World, other } from "./state";

export type Command =
  /** A basic attack on the enemy champion, or on a pet (by id). */
  | { kind: "attack"; pet?: number }
  /** `dodge`: the missile or area (by id) a dash or blink is cast to get out of. `aim`: where a location-targeted dash or field goes. */
  | { kind: "cast"; ability: string; dodge?: number; aim?: Aim }
  /** Walk toward the enemy (1), away from it (-1), or stop (0). */
  | { kind: "move"; direction: -1 | 0 | 1 };

/** Something the enemy started that will reach this unit. */
export interface Threat {
  /** "attack" or the enemy ability's key. */
  source: string;
  ability?: AbilitySpec;
  /** Ticks until it lands. */
  eta: number;
  /** The missile or area, when it is one. */
  id?: number;
  /** Unit-targeted, or a basic attack: untargetability drops it. */
  targeted: boolean;
  projectile: boolean;
  /** A skillshot the unit could dash out of. */
  skillshot: boolean;
  /** A basic attack, or an ability that strikes like one (dodges and blocks stop it). */
  attackLike: boolean;
  spellShieldable: boolean;
  immobilizes: boolean;
  cc: boolean;
  /** Damage before mitigation. */
  damage: number;
  /**
   * For areas: where they land, as positions on the line (the unit can walk out), and the
   * bands within that hit differently (a sweet spot, a handle), by where the center is.
   */
  area?: { from: number; to: number; bands?: Array<{ from: number; to: number; damage: number; cc: boolean }> };
  /** An attack expected from the enemy's attack rhythm rather than seen starting. */
  predicted?: boolean;
  /** A dash the enemy is starting or making. */
  dash?: boolean;
}

export interface View {
  world: World;
  self: Unit;
  enemy: Unit;
  mode: Mode;
  /** Edge-to-edge distance. */
  distance: number;
  threats: Threat[];
}

export type Behavior = (view: View) => Command | undefined;

// ---------------------------------------------------------------------------------------
// What an ability is for

/** States that answer a specific threat, so the default behavior saves them for one. */
const DEFENSIVE_STATES: ReadonlySet<StateType> = new Set<StateType>([
  "untargetable",
  "invulnerable",
  "stasis",
  "spellShield",
  "parry",
  "dodgeAttacks",
  "blockAttacks",
  "projectileBlock",
  "ccImmune",
  "minimumHealth",
  "antiDash",
]);

export interface Traits {
  damage: boolean;
  cc: boolean;
  immobilizes: boolean;
  /** A dash or blink toward the enemy. */
  engage: boolean;
  /** A dash or blink away from the enemy. */
  escape: boolean;
  /** Defensive states it gives the caster, with their duration in ticks. */
  defenses: Map<StateType, number>;
  /** The defensive states come up as the cast starts, not when it ends (Riposte). */
  defensesAtStart: boolean;
  /** Duration in ticks of a projectile wall it puts up (0 if none). */
  projectileWall: number;
  /** Shields, heals and damage reduction for the caster. */
  sustain: boolean;
  /** Stat buffs, empowered attacks and attack resets. */
  buff: boolean;
  /** Bonus movement speed: a way to close the gap. */
  haste: boolean;
  resetsAttack: boolean;
  execute?: Formula;
  cleanse: boolean;
}

function flatten(effects: Effect[]): Effect[] {
  return effects.flatMap((e) => (e.type === "delayed" ? flatten(e.effects) : [e]));
}

function immobilizing(effect: Effect): boolean {
  return (effect.type === "cc" && IMMOBILIZING.has(effect.cc)) || effect.type === "displace";
}

/** Effects an ability has on the enemy: on hit, while channeling and on completion. */
export function enemyEffects(ability: AbilitySpec): Effect[] {
  return flatten([...(ability.onHit ?? []), ...(ability.channel?.onTick ?? []), ...(ability.channel?.onComplete ?? [])]);
}

const traitCache = new WeakMap<AbilitySpec, Traits>();

export function traitsOf(ability: AbilitySpec): Traits {
  const cached = traitCache.get(ability);
  if (cached) return cached;
  const onEnemy = enemyEffects(ability);
  const onSelf = flatten([...(ability.onSelf ?? []), ...(ability.onCastStart ?? [])]);
  const d = ability.delivery;
  const moves = d.kind === "dash" || d.kind === "blink";
  const defenses = new Map<StateType, number>();
  let projectileWall = 0;
  for (const e of onSelf) {
    if (e.type === "state" && DEFENSIVE_STATES.has(e.state)) defenses.set(e.state, Math.max(defenses.get(e.state) ?? 0, toTicks(e.duration)));
    if (e.type === "projectileWall") projectileWall = Math.max(projectileWall, toTicks(e.duration));
  }
  const execute = onEnemy.find((e): e is Extract<Effect, { type: "execute" }> => e.type === "execute");
  // Kits whose hooks do the damage or crowd control say so with roles.
  const roles = new Set(ability.roles ?? []);
  const traits: Traits = {
    damage: roles.has("damage") || onEnemy.some((e) => e.type === "damage" || e.type === "dot"),
    cc: roles.has("cc") || onEnemy.some((e) => e.type === "cc" || e.type === "displace"),
    immobilizes: onEnemy.some(immobilizing),
    engage: moves && d.direction !== "away",
    escape: moves && d.direction === "away",
    defenses,
    defensesAtStart: (ability.onCastStart ?? []).some((e) => e.type === "state" && DEFENSIVE_STATES.has(e.state)),
    projectileWall,
    sustain: onSelf.some((e) => e.type === "shield" || e.type === "heal" || (e.type === "state" && e.state === "damageReduction")),
    buff: onSelf.some((e) => e.type === "stat" || e.type === "empower" || e.type === "resetAttack" || (e.type === "state" && e.state === "tenacity")),
    resetsAttack: onSelf.some((e) => e.type === "resetAttack" || (e.type === "empower" && e.resetAttack === true)),
    haste: onSelf.some((e) => e.type === "stat" && (e.stat === "moveSpeedPercent" || e.stat === "moveSpeedFlat")),
    ...(execute ? { execute: execute.threshold } : {}),
    cleanse: onSelf.some((e) => e.type === "cleanse"),
  };
  traitCache.set(ability, traits);
  return traits;
}

/** Abilities saved for the threats they answer instead of being used on cooldown. */
function reactive(ability: AbilitySpec, traits: Traits): boolean {
  if (ability.roles) return ability.roles.includes("defense") && !ability.roles.includes("damage") && !ability.roles.includes("cc");
  return traits.defenses.size > 0 || traits.projectileWall > 0 || traits.cleanse;
}

// ---------------------------------------------------------------------------------------
// Perception

function damageOf(effects: Effect[], caster: Unit, target: Unit, scale = 1, attackCritChance?: number, ability?: AbilitySpec): number {
  let total = 0;
  for (const e of effects) {
    if (e.type === "damage") {
      const raw = Math.max(e.amountFor?.(caster, target) ?? evaluate(e.amount, caster, target), e.minimum ? evaluate(e.minimum, caster, target) : 0);
      // Attack snapshots also govern their critical on-hits. Ability forecasts retain
      // their existing estimates; only attackThreat supplies a critical chance here.
      total += raw * abilityEffectMultiplier(caster, target, e, ability)
        * (e.canCrit && attackCritChance !== undefined ? averageCritFactor(attackCritChance, e.critMultiplier ?? derive(caster).critDamage) : 1);
    }
    else if (e.type === "dot") total += evaluate(e.total, caster, target) * abilityEffectMultiplier(caster, target, e, ability);
  }
  return total * scale;
}

/** A threat from an ability: `main` for its hit, which carries what the kit's hooks add (`estimate`). */
function abilityThreat(ability: AbilitySpec, eta: number, caster: Unit, target: Unit, effects: Effect[], id?: number, scale = 1, main = false): Threat {
  const d = ability.delivery;
  return {
    source: ability.key,
    ability,
    eta: eta + (main && ability.estimate && ability.estimateDelay ? toTicks(Math.max(0, ability.estimateDelay(caster, target))) : 0),
    ...(id !== undefined ? { id } : {}),
    targeted: d.kind === "target",
    projectile: ability.flags?.projectile ?? ((d.kind === "target" && d.missileSpeed !== undefined) || ((d.kind === "line" || d.kind === "circle") && d.speed !== undefined)),
    skillshot: d.kind === "line" || d.kind === "circle",
    attackLike: ability.flags?.parry === true,
    spellShieldable: ability.flags?.spellShield !== false,
    immobilizes: effects.some(immobilizing),
    cc: effects.some((e) => e.type === "cc" || e.type === "displace"),
    damage: damageOf(effects, caster, target, scale, undefined, ability)
      + (main && ability.estimate ? ability.estimate(caster, target) * scale : 0),
  };
}

function attackThreat(attacker: Unit, target: Unit, eta: number, bonusOnHit: Effect[], id?: number, snapshot: AttackHitOptions & { split?: AttackSplit } = {}): Threat {
  const d = derive(attacker);
  const chance = snapshot.critChance ?? d.critChance;
  const split = snapshot.split;
  const attackShare = split ? Math.max(0, split.physical) + Math.max(0, split.magic) + Math.max(0, split.true ?? 0) : 1;
  const effects = [...(snapshot.attackOnHitReplacement ?? attacker.spec.attack.onHit ?? []), ...bonusOnHit, ...(attacker.spec.attack.beforeDamage ?? [])];
  return {
    source: "attack",
    eta,
    ...(id !== undefined ? { id } : {}),
    targeted: true,
    projectile: attacker.spec.attack.projectile && Boolean(snapshot.missileSpeed ?? attacker.spec.attack.missileSpeed),
    skillshot: false,
    attackLike: true,
    spellShieldable: snapshot.spellShield === true,
    immobilizes: effects.some(immobilizing),
    cc: effects.some((e) => e.type === "cc" || e.type === "displace"),
    damage: d.ad * (snapshot.baseDamageScale ?? 1) * averageCritFactor(chance, snapshot.critMultiplier ?? d.critDamage) * attackShare + (snapshot.bonusPhysical ? evaluate(snapshot.bonusPhysical, attacker, target, chance) : 0) + (attacker.spec.attack.bonusPhysicalFor?.(attacker, target, snapshot) ?? 0) + damageOf(effects, attacker, target, 1, chance),
  };
}

/** Ticks a missile fired now from `from` takes to reach `to`'s hitbox. */
function travelTicks(from: Unit, to: Unit, speed: number | undefined): number {
  if (!speed) return 0;
  return Math.max(0, Math.ceil(Math.max(0, Math.abs(to.x - from.x) - to.spec.base.radius) / (speed / 30) - EPSILON));
}

/** Threats the unit has had time to notice. */
/** Where an area lands on the line: `near` to `far` units in front of `x`, toward `toward`, with its bands. */
function areaOnLine(
  x: number,
  toward: number,
  near: number,
  far: number,
  bands: Array<{ from: number; to: number; onHit: Effect[] }> | undefined,
  caster: Unit,
  target: Unit,
  centered = false,
): NonNullable<Threat["area"]> {
  const dir = x <= toward ? 1 : -1;
  const span = (a: number, b: number) => ({ from: Math.min(x + dir * a, x + dir * b), to: Math.max(x + dir * a, x + dir * b) });
  // An area that goes by the center is, for the hitbox, smaller by its radius on each side.
  const inset = centered ? target.spec.base.radius : 0;
  const whole = span(near, far);
  return {
    from: whole.from + inset,
    to: whole.to - inset,
    ...(bands
      ? { bands: bands.map((b) => ({ ...span(b.from, b.to), damage: damageOf(b.onHit, caster, target), cc: b.onHit.some((e) => e.type === "cc" || e.type === "displace") })) }
      : {}),
  };
}

export function threatsTo(world: World, side: Side): Threat[] {
  const self = world.units[side];
  const enemy = world.units[other(side)];
  const seenBy = world.tick - toTicks(world.settings.reactionTime);
  const threats: Threat[] = [];
  const announceCompletion = (root: AbilitySpec, remaining: number) => {
    const packet = abilityOf(enemy, root.channel?.completionThreat);
    if (!packet) return;
    const delivery = packet.delivery;
    const speed = delivery.kind === "target" ? delivery.missileSpeed : delivery.kind === "line" ? delivery.speed : undefined;
    threats.push(abilityThreat(packet, Math.max(0, remaining) + travelTicks(enemy, self, speed), enemy, self, packet.onHit ?? [], undefined, 1, true));
  };
  // A cast held under an overlay dash still lands when the dash ends.
  const actions: Action[] = [];
  for (let action = enemy.action; action; action = action.kind === "cast" || action.kind === "dash" ? action.resume : undefined) actions.push(action);
  for (const action of new Set([...actions, enemy.pendingAttack])) {
    if (!action || action.startTick > seenBy) continue;
    const ability = "ability" in action ? abilityOf(enemy, action.ability) : undefined;
    const now = world.tick;
    if (action.kind === "windup") {
      if (action.pet !== undefined) continue;
      threats.push(attackThreat(enemy, self, action.launchTick - now + travelTicks(enemy, self, action.missileSpeed ?? enemy.spec.attack.missileSpeed), action.onHit, undefined, action));
    } else if (action.kind === "cast" && ability) {
      if (enemy.memory[`failedCast:${ability.key}`]) continue;
      if (ability.deliveryAtCastStart) continue;
      if (ability.deliveryDuringCastAt !== undefined && action.delivered) continue;
      const d = ability.delivery;
      // Where it lands can't be seen yet (Abyssal Dive's indicator).
      if (d.kind === "circle" && d.hidden !== undefined && action.startTick + toTicks(d.hidden) > seenBy) continue;
      const travel =
        d.kind === "line"
          ? travelTicks(enemy, self, d.speed)
          : d.kind === "target"
            ? travelTicks(enemy, self, d.missileSpeed)
            : d.kind === "circle" || d.kind === "area"
              ? toTicks(d.kind === "circle" ? Math.max(0, d.delayFor?.(enemy, self, action.aim) ?? d.delay) : d.delay) + (d.kind === "circle" ? (d.flight !== undefined ? toTicks(d.flight) : d.speed ? toTicks(Math.min(Math.abs(enemy.x - self.x), d.range) / d.speed) : 0) : 0)
              : d.kind === "dash"
                ? d.time !== undefined
                  ? toTicks(d.time)
                  : Math.ceil((d.distanceFor?.(enemy) ?? d.distance) / ((d.speedFor?.(enemy) ?? d.speed) / 30))
                : 0;
      const deliveryTick = ability.deliveryDuringCastAt === undefined ? action.endTick : action.startTick + toTicks(ability.deliveryDuringCastAt);
      const threat = abilityThreat(ability, Math.max(deliveryTick - now, 0) + travel, enemy, self, ability.onHit ?? [], undefined, 1, true);
      if (d.kind === "dash" && d.direction !== "away") threat.dash = true;
      // Where the area will land, as far as can be told now.
      if (d.kind === "area") {
        const toward = ability.castDirection === "start" ? enemy.x + Number(enemy.memory[`castDirection:${ability.key}`] ?? (self.x >= enemy.x ? 1 : -1)) : self.x;
        threat.area = areaOnLine(enemy.x, toward, d.near, d.far, d.bands, enemy, self, d.centered);
      }
      if (ability.castThreat !== false && ((ability.onHit?.length ?? 0) > 0 || (!ability.channel?.completionThreat && (ability.estimate || !ability.channel?.onComplete?.length)))) threats.push(threat);
      // A cast that begins a channel announces its final packet now. Its damage is
      // still due after the channel, independently of any initial on-hit packet.
      if (ability.channel?.onComplete?.length) {
        threats.push(abilityThreat(ability, Math.max(action.endTick - now, 0) + toTicks(ability.channel.duration), enemy, self, ability.channel.onComplete));
      }
      if (ability.channel?.completionThreat) announceCompletion(ability, action.endTick - now + toTicks(ability.channel.duration));
    } else if (action.kind === "channel" && ability?.channel) {
      if (ability.channel.onTick && action.nextTick < action.endTick) threats.push(abilityThreat(ability, action.nextTick - now, enemy, self, ability.channel.onTick));
      if (ability.channel.onComplete) threats.push(abilityThreat(ability, action.endTick - now, enemy, self, ability.channel.onComplete));
      if (ability.channel.completionThreat) announceCompletion(ability, action.endTick - now);
    } else if (action.kind === "dash" && ability && ability.delivery.kind === "dash" && ability.delivery.direction !== "away") {
      threats.push({ ...abilityThreat(ability, action.endTick - now, enemy, self, ability.onHit ?? [], undefined, 1, true), dash: true });
    }
  }
  // An enemy attacking on its rhythm: its next attack can be seen coming, even when windups are quicker than reactions.
  if (!threats.some((t) => t.source === "attack") && enemy.alive && !enemy.action && !enemy.pendingAttack && canAttack(enemy) && inAttackRange(enemy, self)) {
    const windup = attackTiming(enemy).windup;
    const eta = Math.max(0, enemy.attackReadyTick - world.tick) + windup + travelTicks(enemy, self, enemy.spec.attack.missileSpeed);
    threats.push({ ...attackThreat(enemy, self, eta, []), predicted: true });
  }
  for (const m of world.missiles) {
    if (m.perceptionHidden || m.owner !== enemy.side || m.pet !== undefined || m.seenTick > seenBy || (!m.connects && m.impactTick === undefined)) continue;
    const eta = m.impactTick === undefined ? missileArrivalTicks(m, Math.max(0, Math.abs(self.x - m.x) - self.spec.base.radius)) : Math.max(0, m.impactTick - world.tick);
    if (m.attack) {
      if (!m.homing && (m.hitTargets?.includes(self.side) || m.direction * (self.x - m.x) + self.spec.base.radius + (m.radius ?? 0) < -EPSILON || Math.abs(self.x - m.x) - self.spec.base.radius - (m.radius ?? 0) > m.travelLeft + EPSILON)) continue;
      const attack = attackThreat(enemy, self, eta, m.attack.bonusOnHit, m.id, m.attack);
      threats.push({ ...attack, damage: attack.damage * m.scale, projectile: m.projectile, targeted: m.homing, skillshot: !m.homing });
    }
    else {
      const ability = abilityOf(enemy, m.source);
      if (ability) threats.push({ ...abilityThreat(ability, eta, enemy, self, m.onHit, m.id, m.scale, true), projectile: m.projectile, ...(m.impactTick !== undefined ? { targeted: m.homing, skillshot: !m.homing } : {}) });
    }
  }
  for (const z of world.zones) {
    if (z.owner !== enemy.side || z.kind !== "delayedArea" || z.seenTick > seenBy || !z.connects) continue;
    const ability = abilityOf(enemy, z.ability);
    if (!ability) continue;
    const flight = world.missiles.find((missile) => missile.landingZone?.id === z.id);
    const eta = flight ? missileArrivalTicks(flight, flight.travelLeft) + (flight.landingZone?.delayTicks ?? 0) : z.endTick - world.tick;
    const threat = abilityThreat(ability, eta, enemy, self, z.onHit ?? [], z.id, z.scale ?? 1, true);
    if (flight) threat.projectile = flight.projectile;
    if (ability.delivery.kind === "area") {
      // Where it will land: areas that follow their caster are where it is now.
      if (z.follow) threat.area = areaOnLine(enemy.x, self.x, z.follow.near, z.follow.far, z.follow.bands, enemy, self, z.centered);
      else {
        const bands = z.bands?.map((b) => ({ from: Math.min(b.from, b.to), to: Math.max(b.from, b.to), damage: damageOf(b.onHit, enemy, self), cc: b.onHit.some((e) => e.type === "cc" || e.type === "displace") }));
        const inset = z.centered ? self.spec.base.radius : 0;
        threat.area = { from: z.x - z.radius + inset, to: z.x + z.radius - inset, ...(bands ? { bands } : {}) };
      }
    }
    threats.push(threat);
  }
  return threats;
}

export function perceive(world: World, side: Side): View {
  const self = world.units[side];
  const enemy = world.units[other(side)];
  return { world, self, enemy, mode: world.modes[side], distance: edgeDistance(self, enemy), threats: threatsTo(world, side) };
}

/** Damage after the target's resistances and the caster's penetration, for deciding whether a hit kills. */
export function expectedDamage(effects: Effect[], caster: Unit, target: Unit, afterShields = false, ability?: AbilitySpec): number {
  const c = derive(caster);
  const t = derive(target);
  const resistance = {
    physical: effectiveResist(t.armor, t.armorReduction, { flat: c.lethality, percent: c.armorPen, bonusPercent: c.bonusArmorPen }),
    magic: effectiveResist(t.mr, t.mrReduction, { flat: c.magicPen, percent: c.magicPenPercent }),
    true: 0,
  };
  const criticalArmor = c.criticalBonusArmorIgnore > 0
    ? effectiveResist(t.armor, t.armorReduction, { flat: c.lethality, percent: c.armorPen, bonusPercent: c.bonusArmorPen, bonusIgnoreAdditive: c.criticalBonusArmorIgnore })
    : resistance.physical;
  // Copies only: estimating a finisher must never spend the real shields.
  const shields: Shield[] = afterShields ? target.statuses.filter((s) => s.kind === "shield").map((s) => ({ amount: s.value, type: s.shieldType ?? "normal", endTick: s.endTick, ...(s.priority ? { priority: true } : {}) })) : [];
  let total = 0;
  for (const e of effects) {
    if (e.type !== "damage" && e.type !== "dot") continue;
    let raw = e.type === "damage" ? e.amountFor?.(caster, target) ?? evaluate(e.amount, caster, target) : evaluate(e.total, caster, target);
    if (e.type === "damage") {
      if (e.minimum) raw = Math.max(raw, evaluate(e.minimum, caster, target));
    }
    raw *= abilityEffectMultiplier(caster, target, e, ability);
    const typed = e.damageType === "physical" ? t.physicalReduction : e.damageType === "magic" ? t.magicReduction : [];
    const modifiers = { dealt: c.damageDealt, received: [...t.damageReduction, ...typed] };
    const critical = e.type === "damage" && e.canCrit;
    const multiplier = e.type === "damage" ? e.critMultiplier ?? c.critDamage : 1;
    const chance = Math.min(1, Math.max(0, c.critChance));
    const amount = critical && e.damageType === "physical" && criticalArmor !== resistance.physical
      ? (1 - chance) * mitigate(raw, e.damageType, resistance.physical, modifiers) + chance * mitigate(raw * multiplier, e.damageType, criticalArmor, modifiers)
      : mitigate(raw * (critical ? averageCritFactor(chance, multiplier) : 1), e.damageType, resistance[e.damageType], modifiers);
    total += afterShields ? absorbWithShields(amount, e.damageType, shields) : amount;
  }
  return total;
}

// ---------------------------------------------------------------------------------------
// Reactions

function big(view: View, threat: Threat): boolean {
  return threat.immobilizes || threat.damage >= view.world.settings.decisiveDamage * derive(view.self).maxHp || threat.damage >= view.self.hp;
}

function answers(view: View, state: StateType, t: Threat): boolean {
  // Only dodges and blocks are spent on attacks that are expected but not yet seen.
  if (t.predicted && state !== "dodgeAttacks" && state !== "blockAttacks") return false;
  switch (state) {
    case "spellShield":
      return t.spellShieldable && big(view, t);
    case "parry":
      return t.ability !== undefined ? big(view, t) : t.immobilizes || t.damage >= view.self.hp;
    case "untargetable":
    case "invulnerable":
    case "stasis":
      return t.ability !== undefined ? big(view, t) : t.damage >= view.self.hp;
    case "dodgeAttacks":
    case "blockAttacks":
      return t.attackLike;
    case "projectileBlock":
      return t.projectile;
    case "ccImmune":
      return t.immobilizes;
    case "minimumHealth":
      return t.damage >= view.self.hp;
    case "antiDash":
      return t.dash === true;
    default:
      return false;
  }
}

/** Share of maximum health below which death-prevention abilities are used without a visible threat. */
const LOW_HEALTH = 0.15;
/**
 * The share of its health below which a defensive shield or heal (an ability kept for
 * reactions, roles "defense", whose effect is sustain) goes up in combat: no reaction answers
 * steady damage with one (Kai'Sa's Killer Instinct was never cast).
 */
export const DEFENSIVE_SUSTAIN = 0.5;

/**
 * Ticks the worst crowd control on the unit still lasts, counting only types that stop it from
 * acting, and with `cleanse` only those it removes (as applyEffect's cleanse does).
 */
function disabledFor(unit: Unit, tick: number, cleanse?: Extract<Effect, { type: "cleanse" }>): number {
  let longest = 0;
  for (const s of unit.statuses) {
    if (s.kind !== "cc" || !IMMOBILIZING.has(s.key as CCType)) continue;
    if (cleanse && !((cleanse.types ? cleanse.types.includes(s.key as CCType) : s.key !== "stasis" && s.key !== "kinematics") && (!s.sticky || cleanse.sticky === true))) continue;
    longest = Math.max(longest, s.endTick - tick);
  }
  return longest;
}

/** The cleanse an ability gives its caster, if any. */
function cleanseOf(ability: AbilitySpec): Extract<Effect, { type: "cleanse" }> | undefined {
  return flatten([...(ability.onSelf ?? []), ...(ability.onCastStart ?? [])]).find((e): e is Extract<Effect, { type: "cleanse" }> => e.type === "cleanse");
}

/**
 * Walks out of an area that is about to land, when it can make it: away past its far edge,
 * or in past its near edge when there is room between the area and its caster.
 */
/** How much an area's hit is worth avoiding: crowd control first, then damage. */
function harm(damage: number, cc: boolean): number {
  return (cc ? 1e6 : 0) + damage;
}

/**
 * Walks out of an area about to land, or failing that out of its worst part into a milder
 * one (out of a sweet spot, into a handle): the reachable spot where its hit is mildest.
 */
function sidestep(view: View): Command | undefined {
  const { self, enemy } = view;
  if (!canMove(self) || (self.action && self.action.kind !== "windup")) return undefined;
  const speed = derive(self).moveSpeed / 30;
  const r = self.spec.base.radius;
  const away = self.x >= enemy.x ? 1 : -1;
  // The closest the unit can stand to the enemy: champions don't walk through each other.
  const closest = enemy.x + away * (enemy.spec.base.pathingRadius + self.spec.base.pathingRadius);
  for (const t of view.threats) {
    // Any area worth avoiding: it hurts or disables.
    const area = t.area;
    if (!area || (t.damage <= 0 && !t.cc)) continue;
    const harmAt = (x: number) => {
      // The area hits the hitbox; its bands go by where the center is.
      if (x + r < area.from || x - r > area.to) return 0;
      const band = area.bands?.find((b) => x >= b.from - EPSILON && x <= b.to + EPSILON);
      return band ? harm(band.damage, band.cc) : harm(t.damage, t.cc);
    };
    const here = harmAt(self.x);
    if (here <= 0) continue;
    const reach = speed * (t.eta - 1);
    const spots = [area.from - r - 1, area.to + r + 1, ...(area.bands ?? []).flatMap((b) => [b.from - 1, b.to + 1])];
    let best: number | undefined;
    let bestHarm = here;
    for (const x of spots) {
      if (Math.abs(x - self.x) > reach || (x - closest) * away < 0) continue;
      const h = harmAt(x);
      if (h < bestHarm - EPSILON || (best !== undefined && Math.abs(h - bestHarm) <= EPSILON && Math.abs(x - self.x) < Math.abs(best - self.x))) {
        best = x;
        bestHarm = h;
      }
    }
    if (best !== undefined) return { kind: "move", direction: (best - self.x) * away > 0 ? -1 : 1 };
  }
  return undefined;
}

/** Whether a defense answers specific enemy tools: crowd control (cleanses, immunity to it) or dashes. */
function answersSomething(traits: Traits): boolean {
  return traits.cleanse || traits.defenses.has("ccImmune") || traits.defenses.has("antiDash");
}

/** Whether the enemy's kit has something a defense answers (answersSomething). */
function enemyHasAnswered(view: View, traits: Traits): boolean {
  return view.enemy.spec.abilities.some((a) => {
    const t = traitsOf(a);
    return ((traits.cleanse || traits.defenses.has("ccImmune")) && t.cc) || (traits.defenses.has("antiDash") && (t.engage || t.escape));
  });
}

/** Uses a defensive tool, a cleanse or a dash when something it answers is about to land. */
export function react(view: View): Command | undefined {
  const step = sidestep(view);
  if (step) return step;
  const { world, self } = view;
  const low = self.hp < LOW_HEALTH * derive(self).maxHp && inCombat(view);
  for (const ability of self.spec.abilities) {
    if (!canCast(world, self, ability)) continue;
    const traits = traitsOf(ability);
    // A minimum health threshold also goes up when health runs low under steady damage.
    if (low && traits.defenses.has("minimumHealth")) return { kind: "cast", ability: ability.key };
    if (traits.sustain && reactive(ability, traits) && inCombat(view) && self.hp < DEFENSIVE_SUSTAIN * derive(self).maxHp) return { kind: "cast", ability: ability.key };
    // One kept for crowd control or dashes that also buffs (Ragnarok's attack damage, Steadfast
    // Presence's resistances) goes up within attack range for the buff when the enemy has
    // nothing it answers, or once the holder is below half health, rather than kept to the end.
    if (traits.buff && reactive(ability, traits) && answersSomething(traits) && inAttackRange(self, view.enemy) && (!enemyHasAnswered(view, traits) || self.hp < DEFENSIVE_SUSTAIN * derive(self).maxHp)) return { kind: "cast", ability: ability.key };
    const activation = traits.defensesAtStart ? 0 : toTicks(ability.castTimeFor?.(self) ?? ability.castTime);
    // It must be up before the threat lands and still up when it does.
    const inWindow = (t: Threat, duration: number) => t.eta > activation && t.eta < activation + duration;
    // A cleanse is spent on crowd control it removes (Cleanse leaves knock-ups).
    if (traits.cleanse && disabledFor(self, world.tick, cleanseOf(ability)) >= 15) return { kind: "cast", ability: ability.key };
    for (const [state, duration] of traits.defenses) {
      if (view.threats.some((t) => inWindow(t, duration) && answers(view, state, t))) return { kind: "cast", ability: ability.key };
    }
    if (traits.projectileWall && view.threats.some((t) => inWindow(t, traits.projectileWall) && t.projectile && (t.ability !== undefined || t.damage >= self.hp))) {
      return { kind: "cast", ability: ability.key };
    }
    if (traits.engage || traits.escape) {
      if (traits.engage && view.mode === "flee") continue;
      const shot = view.threats.find((t) => t.skillshot && t.id !== undefined && t.eta > activation && big(view, t));
      if (shot?.id !== undefined) return { kind: "cast", ability: ability.key, dodge: shot.id };
    }
  }
  return undefined;
}

// ---------------------------------------------------------------------------------------
// Playing the mode

/** The enemy's center-to-center reach with its basic attack. */
function enemyAttackReach(view: View): number {
  return attackRange(view.enemy, view.self) + view.self.spec.base.radius + view.enemy.spec.base.radius;
}

function inCombat(view: View): boolean {
  return Math.abs(view.self.x - view.enemy.x) <= enemyAttackReach(view) + 150 || view.threats.length > 0;
}

/** A skillshot's chance to hit the enemy if cast now (1 for other deliveries). */
function throwChance(view: View, ability: AbilitySpec): number {
  const { world, self, enemy } = view;
  const d = ability.delivery;
  if (d.kind !== "line" && d.kind !== "circle") return 1;
  const travel = d.kind === "line" ? travelTicks(self, enemy, d.speed) / 30 : Math.max(0, d.delayFor?.(self, enemy) ?? d.delay) + (d.flight ?? (d.speed ? Math.min(Math.abs(self.x - enemy.x), d.range) / d.speed : 0));
  const timeToLand = (ability.deliveryAtCastStart ? 0 : (ability.castTimeFor?.(self) ?? ability.castTime)) + travel;
  const chance = hitChance(
    { timeToLand, reach: d.kind === "line" ? d.width / 2 : d.radius },
    { radius: enemy.spec.base.radius, moveSpeed: derive(enemy).moveSpeed, heldInPlace: heldInPlace(enemy, world.tick + toTicks(timeToLand)), heldFor: Math.max(0, heldUntil(enemy) - world.tick) / 30, hasEscape: false },
    world.settings.reactionTime,
    world.settings.hitSpread,
  );
  return chance;
}

/** Seconds of cast time from which a damage skillshot waits, as crowd control does, until it is likely to hit. */
export const LONG_CAST = 0.5;

/** Whether a crowd-control skillshot is worth throwing now: the enemy is likely to be hit. */
function worthThrowing(view: View, ability: AbilitySpec): boolean {
  return throwChance(view, ability) >= 0.35;
}

/** How far past a targeted finisher's range the champion steps in to use it, in seconds of walking. */
const FINISH_STEP = 1;

/**
 * The share of its maximum health below which a champion that is also behind (a smaller share
 * of its health left than the enemy) casts a ready finisher that won't kill: holding it for the
 * kill pays only if the holder outlasts the enemy, and its damage is worth more spent now than
 * carried to a death (Veigar's Primordial Burst against a tank it can't bring low enough first,
 * which a burst can kill from 40% in half a second).
 */
export const LAST_STAND = 0.5;

/** Edge-to-edge distance within which a movement speed boost is spent to close the gap. */
const HASTE_REACH = 900;

interface OffenseOptions {
  /** Ultimates are kept out of short trades. */
  ultimates: boolean;
  /** Gap closers: off when kiting. */
  engage: boolean;
}

/**
 * Whether an ability would land while the enemy can't be hit (untargetable, in stasis or
 * invulnerable: swallowed by Devour, in Glory in Death's stasis), so it is better kept.
 */
function wasted(view: View, ability: AbilitySpec): boolean {
  const { world, self, enemy } = view;
  const d = ability.delivery;
  if (d.kind === "self" || ((d.kind === "dash" || d.kind === "blink") && d.hitRadius === undefined)) return false;
  const travel =
    d.kind === "line" ? travelTicks(self, enemy, d.speed) : d.kind === "target" ? travelTicks(self, enemy, d.missileSpeed) : d.kind === "circle" || d.kind === "area" ? toTicks(d.kind === "circle" ? Math.max(0, d.delayFor?.(self, enemy) ?? d.delay) : d.delay) + (d.kind === "circle" ? (d.flight !== undefined ? toTicks(d.flight) : d.speed ? toTicks(Math.min(Math.abs(self.x - enemy.x), d.range) / d.speed) : 0) : 0) : 0;
  const lands = world.tick + (ability.deliveryAtCastStart ? 0 : toTicks(ability.castTimeFor?.(self) ?? ability.castTime)) + travel;
  return enemy.statuses.some((s) => s.endTick > lands && (s.key === "stasis" || (s.kind === "state" && (s.key === "untargetable" || s.key === "invulnerable"))));
}

/**
 * Offensive casts and attacks, best first: executes, crowd control, damage, gap closers, buffs.
 * With `only`, just casts of the abilities it admits (those usable while busy).
 */
function offense(view: View, options: OffenseOptions, only?: (ability: AbilitySpec) => boolean): Command | undefined {
  const { world, self, enemy } = view;
  if (!enemy.alive) return undefined;
  const eligible = (a: AbilitySpec) => {
    if (only && !only(a)) return false;
    const traits = traitsOf(a);
    if (reactive(a, traits) || (!options.ultimates && a.slot === "R") || wasted(view, a)) return false;
    // Pure escapes are saved for getting away.
    return !(traits.escape && !traits.damage && !traits.cc);
  };
  const usable = self.spec.abilities.filter((a) => eligible(a) && canCast(world, self, a));
  // A targeted finisher that would kill just out of range (a champion spacing at a longer attack range) is worth a step in.
  let closeIn = false;
  for (const ability of self.spec.abilities) {
    if (only && !only(ability)) continue;
    const threshold = traitsOf(ability).execute;
    const finisher = ability.roles?.includes("finisher");
    if (!threshold && !finisher) continue;
    const ready = usable.includes(ability) && inReach(ability, self, enemy);
    const d = ability.delivery;
    const step =
      !ready &&
      options.engage &&
      d.kind === "target" &&
      eligible(ability) &&
      canCast(world, self, ability, true) &&
      Math.abs(self.x - enemy.x) <= targetRange(d, self, enemy) + FINISH_STEP * derive(self).moveSpeed;
    if (!ready && !step) continue;
    const kills = threshold
      ? enemy.hp <= evaluate(threshold, self, enemy) + expectedDamage(ability.onHit ?? [], self, enemy, true, ability)
      : expectedDamage(enemyEffects(ability), self, enemy, true, ability) >= enemy.hp;
    // Low on health and behind, a finisher that won't kill is cast for its damage rather than held to the end.
    const share = self.hp / derive(self).maxHp;
    const lastStand = ready && !threshold && share <= LAST_STAND && share < enemy.hp / derive(enemy).maxHp && expectedDamage(enemyEffects(ability), self, enemy, true, ability) > 0;
    if (!kills && !lastStand) continue;
    if (ready) return { kind: "cast", ability: ability.key };
    closeIn = true;
  }
  if (closeIn && canMove(self) && !self.action) return { kind: "move", direction: 1 };
  const rank = (a: AbilitySpec) => {
    const t = traitsOf(a);
    return t.immobilizes ? 0 : t.cc ? 1 : t.damage ? 2 : t.engage ? 3 : 4;
  };
  for (const ability of [...usable].sort((a, b) => rank(a) - rank(b))) {
    if (ability.roles?.includes("finisher")) continue;
    const traits = traitsOf(ability);
    const d = ability.delivery;
    if (traits.engage) {
      if (!options.engage) continue;
      if (traits.damage || traits.cc) {
        if (inReach(ability, self, enemy)) return { kind: "cast", ability: ability.key };
        continue;
      }
      // A gap closer: worth it when out of attack range and the dash brings the enemy into it.
      const reach = (d.kind === "dash" || d.kind === "blink" ? d.distance : 0) + attackRange(self, view.enemy);
      if (!inAttackRange(self, enemy) && view.distance <= reach) return { kind: "cast", ability: ability.key };
      continue;
    }
    if (traits.cc || traits.damage) {
      if (!inReach(ability, self, enemy)) continue;
      if (traits.cc && !worthThrowing(view, ability)) continue;
      // A damage skillshot with a long cast (LONG_CAST) waits until it is likely to land, as
      // crowd control does, rather than give up its attacks for a likely miss (Trueshot
      // Barrage's second, which an alert enemy sidesteps 97% of the time).
      if ((ability.castTimeFor?.(self) ?? ability.castTime) >= LONG_CAST && !worthThrowing(view, ability)) continue;
      return { kind: "cast", ability: ability.key };
    }
    if (traits.sustain) {
      if (inCombat(view) && self.hp < derive(self).maxHp * 0.9) return { kind: "cast", ability: ability.key };
      continue;
    }
    if (traits.haste && options.engage && !inAttackRange(self, enemy) && view.distance <= HASTE_REACH) return { kind: "cast", ability: ability.key };
    if (traits.buff || ability.roles?.includes("buff")) {
      if (!inAttackRange(self, enemy) || empowerStatus(self)?.key === ability.key) continue;
      // Attack resets go between attacks; other buffs before the next one.
      if (traits.resetsAttack ? self.attackReadyTick > world.tick + 1 : self.attackReadyTick <= world.tick + 1) return { kind: "cast", ability: ability.key };
    }
  }
  if (only) return undefined;
  const urgent = petTarget(view, true);
  if (urgent) return { kind: "attack", pet: urgent.id };
  if (canStartAttack(world, self) && !outrunsWindup(view)) return { kind: "attack" };
  if (!inAttackRange(self, enemy) || !canTarget(enemy, self)) {
    const pet = petTarget(view, false);
    if (pet) return { kind: "attack", pet: pet.id };
  }
  return undefined;
}

/**
 * An enemy pet worth a basic attack now: one its kit marks urgent (`urgent`), or else the
 * closest pet in reach (for when the enemy champion can't be attacked).
 */
function petTarget(view: View, urgentOnly: boolean): Pet | undefined {
  const { world, self } = view;
  let best: Pet | undefined;
  for (const pet of world.pets) {
    if (pet.owner === self.side || !canStartAttackOnPet(world, self, pet)) continue;
    if (urgentOnly && !pet.spec.urgent?.(pet, self, world)) continue;
    if (!best || Math.abs(pet.x - self.x) < Math.abs(best.x - self.x)) best = pet;
  }
  return best;
}

/**
 * Whether an enemy that out-ranges this unit will step back now, as spacing has a champion do
 * between its attacks: free to walk, its attack not ready, and not yet at its own range.
 */
function kitingBack(view: View): boolean {
  const { world, self, enemy } = view;
  const range = attackRange(enemy, self);
  return range > attackRange(self, enemy) + 50 && enemy.attackReadyTick > world.tick + 1 && view.distance < range - 25 - EPSILON;
}

/**
 * Edge-to-edge units the enemy will open up during this unit's windup if it walks away: one
 * walking away already, one about to step back between its attacks (kitingBack), or a feared
 * one, which keeps walking away until the fear ends.
 */
function escapeDuringWindup(view: View): number {
  const { world, self, enemy } = view;
  const windup = attackTiming(self).windup / 30;
  const fear = !enemy.forced && ccTypes(enemy).has("fear") ? enemy.statuses.findLast((s) => s.kind === "cc" && s.key === "fear") : undefined;
  if (fear) return enemy.moved === -1 ? derive(enemy).moveSpeed * Math.min(windup, Math.max(0, (fear.endTick - world.tick) / 30)) : 0;
  if (!canMove(enemy)) return 0;
  // Read as it stood when the tick's decisions began, so neither side's turn to decide first
  // changes what the other sees: an action the enemy started this tick doesn't count yet.
  const action = enemy.action && enemy.action.startTick < world.tick ? enemy.action : undefined;
  // (An attack started this tick was ready before it, so the enemy wasn't then kiting back.)
  if (enemy.action && !action) return enemy.moved === -1 || (enemy.action.kind !== "windup" && kitingBack(view)) ? derive(enemy).moveSpeed * windup : 0;
  // A kiter's own attack or short cast holds it in place first; it steps back once that ends.
  const busy = action === undefined ? 0 : action.kind === "windup" ? action.launchTick - world.tick : action.kind === "cast" ? action.endTick - world.tick : Number.POSITIVE_INFINITY;
  if (action !== undefined ? !kitingBack(view) : enemy.moved !== -1 && !kitingBack(view)) return 0;
  return derive(enemy).moveSpeed * Math.max(0, windup - Math.max(0, busy) / 30);
}

/** Whether an enemy walking away would leave attack range before the windup ends (cancelling it). */
function outrunsWindup(view: View): boolean {
  const gap = escapeDuringWindup(view);
  return gap > 0 && view.distance + gap > attackRange(view.self, view.enemy) + EPSILON;
}

/**
 * A champion's command, held to the attack discipline every behavior keeps, the default's and
 * the kits' own: a basic attack on the enemy champion that would walk out of range during the
 * windup is cancelled for nothing (cancelOutOfRange), so the unit walks as the default spaces
 * instead (closing in, except when kiting), unless it is already touching the enemy. Kits' own
 * behaviors start attacks whenever they can
 * (Braum's against a Rakan stepping back between attacks cancelled 71 in a fight).
 */
export function disciplined(view: View, command: Command | undefined): Command | undefined {
  if (command?.kind !== "attack" || command.pet !== undefined) return command;
  // An attack it can't start yet (on cooldown, out of range) would leave a free unit standing
  // still: it spaces instead, kiting or closing in (Caitlyn and Renata stood in a melee enemy's
  // reach between their attacks).
  if (!view.self.action && view.mode !== "idle" && !canStartAttack(view.world, view.self)) return spacing(view, view.mode === "kite");
  if (!outrunsWindup(view)) return command;
  // Already touching it, the unit can't get any closer: the attack is the best it has.
  if (contactGap(view.self, view.enemy) <= EPSILON) return command;
  return spacing(view, view.mode === "kite");
}

/** Walking: melee stay on the enemy; units that out-range it step back between attacks. */
function spacing(view: View, kite: boolean): Command {
  const { world, self, enemy } = view;
  const range = attackRange(self, view.enemy);
  // An enemy only targetable from up close (Hallowed Mist): go in.
  if (isUntargetable(enemy, self) && !isUntargetable(enemy)) return { kind: "move", direction: 1 };
  // Chasing: get close enough that the next windup completes before the enemy walks out of range.
  if (view.distance > range + EPSILON || (!kite && outrunsWindup(view))) return { kind: "move", direction: 1 };
  const outranges = range > attackRange(enemy, self) + 50;
  if ((kite || outranges) && self.attackReadyTick > world.tick + 1 && view.distance < range - 25 - EPSILON) return { kind: "move", direction: -1 };
  return { kind: "move", direction: 0 };
}

function escapeCommand(view: View): Command | undefined {
  const { world, self, enemy } = view;
  for (const ability of self.spec.abilities) {
    const traits = traitsOf(ability);
    if (traits.escape && canCast(world, self, ability)) return { kind: "cast", ability: ability.key };
  }
  // Peel with crowd control that lands.
  for (const ability of self.spec.abilities) {
    const traits = traitsOf(ability);
    if (traits.cc && !traits.engage && canCast(world, self, ability) && inReach(ability, self, enemy) && worthThrowing(view, ability)) return { kind: "cast", ability: ability.key };
  }
  return undefined;
}

function trade(view: View): Command | undefined {
  const { world, self } = view;
  const memory = self.memory;
  if (memory.tradeStart === undefined && inCombat(view) && view.distance <= attackRange(self, view.enemy) + 50) memory.tradeStart = world.tick;
  if (!memory.tradeDone && typeof memory.tradeStart === "number") {
    const timeUp = world.tick - memory.tradeStart >= toTicks(world.settings.tradeSeconds);
    const burstLeft = self.spec.abilities.some((a) => {
      const traits = traitsOf(a);
      return a.slot !== "R" && (traits.damage || traits.cc) && !reactive(a, traits) && canCast(world, self, a);
    });
    // One attack after the burst, then out.
    const attacked = self.attackReadyTick > world.tick && self.action?.kind !== "windup" && !self.pendingAttack;
    if (timeUp || (!burstLeft && attacked)) memory.tradeDone = true;
  }
  if (memory.tradeDone) return { kind: "move", direction: -1 };
  return offense(view, { ultimates: false, engage: true }) ?? spacing(view, false);
}

export const defaultBehavior: Behavior = (view) => {
  const { self, mode } = view;
  if (mode === "idle" || !self.alive) return undefined;
  const action = self.action;
  // canCast admits only the explicit overlays that may defend during another action.
  const reaction = react(view);
  if (reaction) return reaction;
  // Abilities usable at any time (summoner spells), during the unit's own casts, channels, dashes and windups.
  if (action && mode !== "flee" && self.spec.abilities.some((a) => a.anytime)) {
    const instant = offense(view, { ultimates: mode !== "trade" && mode !== "hold", engage: mode !== "kite" }, (a) => a.anytime === true);
    if (instant) return instant;
  }
  if (action && action.kind !== "windup") {
    // Busy: only walking, during casts and channels that allow it.
    const ability = "ability" in action ? abilityOf(self, action.ability) : undefined;
    const walks = (action.kind === "cast" && ability?.moveWhileCasting) || (action.kind === "channel" && ability?.channel?.mobile);
    if (!walks) return undefined;
    // Kiting, it spaces as between attacks rather than walking in (Vladimir charging Tides of Blood).
    if (mode === "kite") return spacing(view, true);
    return { kind: "move", direction: mode === "flee" || self.memory.tradeDone ? -1 : 1 };
  }
  if (action?.kind === "windup") return undefined;
  if (ccTypes(self).size > 0 && !canAct(self)) return undefined;
  switch (mode) {
    case "fight":
      return offense(view, { ultimates: true, engage: true }) ?? spacing(view, false);
    case "trade":
      return trade(view);
    case "hold": {
      const command = offense(view, { ultimates: false, engage: true });
      if (command) return command;
      const move = spacing(view, false);
      // Don't walk after the enemy.
      return move.kind === "move" && move.direction === 1 ? { kind: "move", direction: 0 } : move;
    }
    case "kite": {
      if (view.distance < attackRange(view.enemy, view.self) + 25) {
        const escape = escapeCommand(view);
        if (escape) return escape;
      }
      return offense(view, { ultimates: true, engage: false }) ?? spacing(view, true);
    }
    case "flee":
      if (view.distance <= attackRange(view.enemy, view.self) + 300) {
        const escape = escapeCommand(view);
        if (escape) return escape;
      }
      return { kind: "move", direction: -1 };
  }
  return undefined;
};

/**
 * Whether crowd control leaves the unit any choice at all: crowd control that stops both its
 * attacks and its abilities leaves none, but a root stops only walking (the wiki's crowd control
 * table, CC_RULES: a rooted champion attacks and casts all but movement abilities).
 */
function canAct(unit: Unit): boolean {
  for (const type of ccTypes(unit)) {
    const rule = CC_RULES[type];
    if ((rule.attacking === "disabled" || rule.attacking === "uncontrollable") && rule.abilities === "disabled") return false;
  }
  return true;
}

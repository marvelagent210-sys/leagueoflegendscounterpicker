/**
 * Mel: every instance of her damage stores Overwhelm on the enemy, and once the store would
 * finish it the next one does; her ability casts load her next attack with blazing projectiles.
 * Radiant Barrage rains ten bolts and comes back sooner when one hits, Solar Snare roots for
 * longer the farther its orb flew, Rebuttal's nova shields her, destroys enemy projectiles and
 * sends bolts back at their source, and Golden Eclipse blasts an Overwhelmed enemy.
 */
import type { KitModule } from "../../engine/kits/compile";
import { effectiveResist, resistMultiplier } from "../../engine/rules/damage";
import { canCast } from "../../engine/sim/actions";
import { type Behavior, defaultBehavior } from "../../engine/sim/behavior";
import { applyEffect } from "../../engine/sim/combat";
import { derive, evaluate } from "../../engine/sim/derived";
import type { AbilitySpec, Effect, Formula, HookContext } from "../../engine/sim/spec";
import type { Missile, Unit, World } from "../../engine/sim/state";
import { seriesAt, ticks } from "./util";

const OVERWHELM = "mel:overwhelm";

const mel: KitModule = {
  champion: "Mel",
  build(kit) {
    const p = kit.ability("Searing Brilliance");
    const q = kit.ability("Radiant Barrage");
    const w = kit.ability("Rebuttal");
    const e = kit.ability("Solar Snare");
    const r = kit.ability("Golden Eclipse");

    // Overwhelm: each damage instance stacks it for 5 s; the store is 80 (+ 10% AP) and 5 (+ 0.75% AP) more per stack (at Golden Eclipse rank 3); once it exceeds the enemy's health and shields after mitigation, the next stack deals it.
    const overwhelmWords = "Mel's basic attacks and abilities apply a stack of Overwhelm for each instance of damage they deal to enemies for 5 seconds, refreshing on subsequent applications and stacking infinitely.";
    const overwhelmSeconds = p.quoted(overwhelmWords, 0);
    const storeWords = "Store 50 / 60 / 70 / 80 (based on Golden Eclipse's rank) (+ 10% AP) magic damage on the affected enemy with the first stack";
    const firstStore: Formula = { base: seriesAt(p.seriesIn("Overwhelm: Store 50 / 60 / 70 / 80"), 3, false), ratios: { AP: p.quoted(storeWords, 4) / 100 } };
    const perStackWords = "For each stack, store an additional 2 / 3 / 4 / 5 (based on Golden Eclipse's rank) (+ 0.75% AP) magic damage on the target.";
    const perStack: Formula = { base: seriesAt(p.seriesIn("For each stack, store an additional"), 3, false), ratios: { AP: p.quoted(perStackWords, 4) / 100 } };
    p.quote("If the total post-mitigation damage stored exceeds the target's current health and shields, the next stack applied against them will consume them all to deal the stored damage.");
    // Searing Brilliance: each cast gives 3 stacks (5 s, up to 9); her next attack fires that many projectiles of 4 – 30 by level (+ 4% AP).
    const brillianceWords = "Mel's ability casts each generate 3 stacks of Searing Brilliance for 5 seconds, refreshing on subsequent casts and stacking up to 9 times.";
    const perCast = p.quoted(brillianceWords, 0);
    const brillianceSeconds = p.quoted(brillianceWords, 1);
    const maxBrilliance = p.quoted(brillianceWords, 2);
    const blazeWords = "Each projectile deals 4 – 30 (based on level) (+ 4% AP) magic damage";
    const blaze: Formula = { base: p.levelValue(blazeWords, 0), ratios: { AP: p.quoted(blazeWords, 2) / 100 } };

    // Radiant Barrage: ten bolts at a point within 950 over 0.5 s: 60 (+ 25% AP), then 26 (+ 9% AP) each; when one hits a champion, its cooldown is 1 s shorter (0.5 – 1 by level).
    const volleyWords = "Mel launches a barrage of luminous bolts at the target location over 0.5 seconds which distribute evenly in the area.";
    const volleySeconds = q.quoted(volleyWords, 0);
    const bolts = q.number("Number of Bolts");
    const firstWords = "with the first explosion dealing 60 (+ 25% AP) magic damage";
    const firstBolt: Formula = { base: q.quoted(firstWords, 0), ratios: { AP: q.quoted(firstWords, 1) / 100 } };
    const laterBolt = q.formula("Magic Damage per Subsequent Explosion");
    q.formula("Maximum Magic Damage");
    q.quote("= 200 + 50 = 250 units");
    const refund = q.levelValue("Radiant Barrage's current cooldown is reduced by 0.5 – 1 (based on level) seconds");
    q.quote("if at least one bolt has hit an enemy champion");
    kit.assume("Radiant Barrage's bolts all land on an enemy caught in their 250 area, each one a damage instance; its cooldown refund applies once the last one lands.");

    // Rebuttal: a 400-radius nova for 0.75 s destroys enemy projectiles touching it; Mel gets a 210 (+ 50% AP) shield and 30% (10 – 30 by level) (+ 4% per 100 AP) movement speed for 2 s.
    // Each destroyed projectile becomes a bolt (up to 7 per source) that homes back once the nova ends: 75 (+ 10% AP), then 25 (+ 5% AP) each.
    const novaWords = "Mel unleashes a refraction nova within her surrounding area that lasts 0.75 seconds, expanding within the duration.";
    const novaSeconds = w.quoted(novaWords, 0);
    const nova = w.field("effectRadius");
    w.quote("The nova destroys all hostile non-turret projectiles that collide with it");
    const buffWords = "Mel and allies that come into contact with it are granted a shield and 10 – 30 (based on level)% (+ 4% per 100 AP) bonus movement speed, both lasting 2 seconds.";
    const rebuttalSpeed: Formula = { base: w.levelValue(buffWords, 0) / 100, ratios: { AP: w.quoted(buffWords, 2) / 100 / 100 } };
    const buffSeconds = w.quoted(buffWords, 4);
    const boltWords = "The nova additionally harnesses each hostile projectile that collides with it as a bolt, up to a maximum of 7 times per source.";
    const maxBolts = w.quoted(boltWords, 0);
    w.quote("After the nova's expiration, the number of bolts respective to each enemy homes to them, with each bolt dealing magic damage, reduced for subsequent hits.");
    const firstReturn = w.formula("Initial Bolt Magic Damage"), laterReturn = w.formula("Subsequent Bolt Reduced Damage");
    w.formula("Maximum Total Magic Damage");
    const boltSpeed = w.field("speed");
    w.quote("Spell shield will block all applicable bolts that hit the user from the same cast instance of Rebuttal.");
    kit.assume("Rebuttal's nova is taken at its full 400 radius for its whole 0.75 seconds (the wiki says it expands quickly over the first 0.25 seconds, without its sizes). It catches the enemy champion's projectiles, not its pets'. The bolts home back from Mel at 3000 speed as one projectile, one damage instance per bolt.");

    // Solar Snare: an orb (1000, 1100) for 240 (+ 70% AP) that roots for 1 s, up to 2.2 s the farther it flew.
    e.quote("Enemies hit by the orb are dealt magic damage and rooted for a duration. The root duration is increased based on distance the orb travelled.");
    const rootMin = e.number("Minimum Root Duration"), rootMax = e.number("Maximum Root Duration");
    const snareRange = e.field("range");
    kit.assume("Solar Snare's root grows linearly with the orb's travel, from its minimum at Mel to its maximum at the orb's 1000 range (the wiki gives only the two ends).");
    kit.assume("Solar Snare's field of radiation around its orb is left out (its damage is small next to the orb's).");

    // Golden Eclipse: a blast on an Overwhelmed enemy for 275 (+ 30% AP) (+ 10 (+ 4% AP) per stack).
    const eclipse: Formula = r.formulaPart("Magic Damage", ["AP"]);
    const eclipseWords = "Magic Damage: 125 / 200 / 275 (+ 30% AP) (+ 4 / 7 / 10 (+ 4% AP) per Overwhelm stack on the target)";
    const eclipsePerStack: Formula = { base: r.quoted(eclipseWords, 6), ratios: { AP: r.quoted(eclipseWords, 7) / 100 } };
    r.quote("An enemy champion affected by Overwhelm is required to cast this ability.");

    const overwhelmOn = (enemy: Unit, self: Unit) => enemy.statuses.find((s) => s.kind === "mark" && s.key === OVERWHELM && s.source === self.side && s.endTick > 0);
    const stored = (self: Unit, stacks: number, target: Unit) => (stacks <= 0 ? 0 : evaluate(firstStore, self, target) + (stacks - 1) * evaluate(perStack, self, target));
    const magicShare = (self: Unit, target: Unit) => {
      const s = derive(self);
      const t = derive(target);
      return resistMultiplier(effectiveResist(t.mr, t.mrReduction, { flat: s.magicPen, percent: s.magicPenPercent }));
    };
    const shieldsOf = (unit: Unit) => unit.statuses.reduce((sum, s) => (s.kind === "shield" ? sum + s.value : sum), 0);

    const qSpec: AbilitySpec = {
      key: "Q", name: q.name, slot: "Q", cooldown: q.cooldown(), cost: q.cost(), castTime: q.castTime(),
      delivery: { kind: "circle", range: q.field("targetRange"), radius: q.field("effectRadius", "Explosion radius") + 50, delay: 0.25 },
      onHit: [
        { type: "damage", damageType: "magic", amount: firstBolt, label: q.name },
        ...Array.from({ length: Math.max(0, bolts - 1) }, (_, i): Effect => ({ type: "delayed", delay: ((i + 1) * volleySeconds) / bolts, effects: [{ type: "damage", damageType: "magic", amount: laterBolt, label: q.name }] })),
      ],
      flags: { projectile: true, spellShield: true },
      roles: ["damage"],
    };
    const wSpec: AbilitySpec = {
      key: "W", name: w.name, slot: "W", cooldown: w.cooldown(), cost: w.cost(), castTime: w.castTime(),
      delivery: { kind: "self" },
      onSelf: [{ type: "shield", amount: w.formula("Shield"), duration: buffSeconds }, { type: "stat", stat: "moveSpeedPercent", amount: rebuttalSpeed, duration: buffSeconds }],
      roles: ["defense"],
    };
    // The bolts Rebuttal sends back; the damage rides on the projectile, by the number caught.
    const boltSpec: AbilitySpec = {
      key: "W2", name: `${w.name} (bolts)`, slot: "other", activation: "internal", cooldown: 0, castTime: 0, budgetExcluded: true,
      delivery: { kind: "target", range: 50000 }, onHit: [], flags: { projectile: true, spellShield: true },
    };
    const eSpec: AbilitySpec = {
      key: "E", name: e.name, slot: "E", cooldown: e.cooldown(), cost: e.cost(), castTime: e.castTime(),
      delivery: { kind: "line", range: e.field("range"), width: 2 * e.field("effectRadius", "Orb radius"), speed: e.field("speed") },
      onHit: [{ type: "damage", damageType: "magic", amount: e.formula("Orb Magic Damage") }, { type: "cc", cc: "root", duration: rootMax }],
      flags: { projectile: true, spellShield: true },
      roles: ["damage", "cc"],
    };
    const rSpec: AbilitySpec = {
      key: "R", name: r.name, slot: "R", cooldown: r.cooldown(), cost: r.cost(), castTime: r.castTime(),
      usable: (unit, world) => overwhelmOn(world.units[1 - unit.side]!, unit) !== undefined,
      delivery: { kind: "target", range: 50000 },
      onHit: [{ type: "damage", damageType: "magic", amount: eclipse, label: r.name }],
      flags: { spellShield: true },
      decisive: true,
      roles: ["damage"],
    };

    // A damage instance on the enemy: Overwhelm stacks, or finishes it.
    const overwhelm = (ctx: HookContext) => {
      const enemy = ctx.enemy;
      if (!enemy.alive || enemy.petId !== undefined) return;
      const mark = overwhelmOn(enemy, ctx.self);
      const stacks = mark?.value ?? 0;
      if (stacks > 0 && stored(ctx.self, stacks, enemy) * magicShare(ctx.self, enemy) > enemy.hp + shieldsOf(enemy)) {
        enemy.statuses = enemy.statuses.filter((s) => s !== mark);
        applyEffect(ctx.world, ctx.self, enemy, { type: "damage", damageType: "magic", amount: { base: stored(ctx.self, stacks, enemy) }, label: "Overwhelm" }, { scale: 1 });
        return;
      }
      enemy.statuses = enemy.statuses.filter((s) => s !== mark);
      ctx.apply({ type: "mark", key: OVERWHELM, duration: overwhelmSeconds, value: stacks + 1 });
    };
    // A projectile touching Rebuttal's nova: destroyed, and one more bolt to send back (up to 7).
    const absorb = (ctx: HookContext, missile: Missile) => {
      ctx.world.missiles = ctx.world.missiles.filter((m) => m !== missile);
      ctx.memory["mel:bolts"] = Math.min(maxBolts, Number(ctx.memory["mel:bolts"] ?? 0) + 1);
    };
    // The nova has ended: the caught bolts home to the enemy.
    const sendBolts = (ctx: HookContext) => {
      const count = Number(ctx.memory["mel:bolts"] ?? 0);
      delete ctx.memory["mel:bolts"];
      if (count <= 0 || !ctx.enemy.alive) return;
      const onHit: Effect[] = Array.from({ length: count }, (_, i): Effect => ({ type: "damage", damageType: "magic", amount: i === 0 ? firstReturn : laterReturn, label: boltSpec.name }));
      ctx.world.missiles.push({ id: ctx.world.nextId++, owner: ctx.self.side, source: boltSpec.key, seenTick: ctx.tick, x: ctx.self.x, perTick: boltSpeed / 30, homing: true, direction: ctx.enemy.x >= ctx.self.x ? 1 : -1, travelLeft: Number.POSITIVE_INFINITY, projectile: true, connects: true, scale: 1, onHit });
    };
    const incoming = (world: World, self: Unit) =>
      world.missiles.filter((m) => m.owner !== self.side && m.projectile && !m.ended && m.pet === undefined && Math.sign(self.x - m.x) === m.direction);

    const behavior: Behavior = (view) => {
      const { self, world } = view;
      // Rebuttal when an enemy projectile is about to arrive.
      if (view.mode !== "idle" && canCast(world, self, wSpec)) {
        const soon = incoming(world, self).some((m) => (Math.abs(m.x - self.x) - nova) / Math.max(1, m.perTick * 30) <= 0.25);
        if (soon) return { kind: "cast", ability: "W" };
      }
      return defaultBehavior(view);
    };

    return {
      abilities: [qSpec, wSpec, boltSpec, eSpec, rSpec],
      behavior,
      hooks: {
        onCast(ctx) {
          // Every cast loads Searing Brilliance.
          ctx.memory["mel:brilliance"] = Math.min(maxBrilliance, Number(ctx.memory["mel:brilliance"] ?? 0) + perCast);
          ctx.memory["mel:brillianceUntil"] = ctx.tick + ticks(brillianceSeconds);
          if (ctx.ability.key === "W") ctx.memory["mel:rebuttalFrom"] = ctx.tick;
          if (ctx.ability.key === "E") ctx.memory["mel:snareFrom"] = ctx.self.x;
        },
        onAbilityHit(ctx) {
          if (ctx.ability.key === "Q" && ctx.enemy.petId === undefined) ctx.memory["mel:refundAt"] = ctx.tick + ticks(volleySeconds);
        },
        onAbilityContact(ctx) {
          // Solar Snare's root, by how far the orb flew.
          if (ctx.ability.key === "E") {
            const flown = Math.abs(ctx.enemy.x - Number(ctx.memory["mel:snareFrom"] ?? ctx.self.x));
            const root = rootMin + (rootMax - rootMin) * Math.min(1, flown / snareRange);
            return ctx.effects.map((effect) => (effect.type === "cc" && effect.cc === "root" ? { ...effect, duration: root } : effect));
          }
          // Golden Eclipse grows with the Overwhelm stacks.
          if (ctx.ability.key !== "R" || ctx.enemy.petId !== undefined) return undefined;
          const stacks = overwhelmOn(ctx.enemy, ctx.self)?.value ?? 0;
          return [{ type: "damage", damageType: "magic", amount: { base: evaluate(eclipse, ctx.self, ctx.enemy) + stacks * evaluate(eclipsePerStack, ctx.self, ctx.enemy) }, label: r.name }];
        },
        onAttackHit(ctx) {
          if (ctx.blocked || ctx.enemy.petId !== undefined) return;
          // Searing Brilliance's projectiles, one damage instance each.
          const loaded = ctx.tick < Number(ctx.memory["mel:brillianceUntil"] ?? -1) ? Number(ctx.memory["mel:brilliance"] ?? 0) : 0;
          ctx.memory["mel:brilliance"] = 0;
          for (let i = 0; i < loaded; i++) applyEffect(ctx.world, ctx.self, ctx.enemy, { type: "damage", damageType: "magic", amount: blaze, label: `${p.name} (projectile)` }, { scale: 1 });
        },
        onDamageDealt(ctx) {
          if (ctx.ability === "Overwhelm" || ctx.persistent || ctx.mitigated <= 0) return;
          overwhelm(ctx);
        },
        onTick(ctx) {
          const self = ctx.self;
          // Radiant Barrage's refund, once its last bolt has landed.
          const refundAt = ctx.memory["mel:refundAt"];
          if (refundAt !== undefined && ctx.tick >= Number(refundAt)) {
            delete ctx.memory["mel:refundAt"];
            const ready = Number(self.cooldownReady.Q ?? 0);
            if (ready > ctx.tick) self.cooldownReady.Q = Math.max(ctx.tick, ready - ticks(refund));
          }
          const from = ctx.memory["mel:rebuttalFrom"];
          if (from === undefined) return;
          if ((ctx.tick - Number(from)) / 30 > novaSeconds) {
            delete ctx.memory["mel:rebuttalFrom"];
            sendBolts(ctx);
            return;
          }
          // Projectiles that reach the nova during this tick's flight.
          for (const missile of incoming(ctx.world, self)) {
            if (Math.abs(missile.x - self.x) - nova - (missile.radius ?? 0) <= missile.perTick) absorb(ctx, missile);
          }
        },
      },
      budget: {
        damage(self, target) {
          const haste = 1 + derive(self).abilityHaste / 100;
          const casts = haste / qSpec.cooldown + haste / eSpec.cooldown;
          return { magic: casts * perCast * evaluate(blaze, self, target) + evaluate(firstStore, self, target) / 10 };
        },
      },
    };
  },
};

export default mel;

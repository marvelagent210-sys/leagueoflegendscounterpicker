import { toTicks } from "../engine/rules/time";
import { allocateCastInstance } from "../engine/sim/castInstance";
import { derive } from "../engine/sim/derived";
import type { AbilitySpec, Effect, HookContext } from "../engine/sim/spec";
import type { GroupOneRules } from "./groupOneRules";
import type { RuneEffectBuild } from "./effectRuntime";

const KEY = "rune:arcane-comet";
const READY = KEY + ":ready";
const DELAYED = KEY + ":zone";
export function buildArcaneComet(rules: GroupOneRules["arcaneComet"]): RuneEffectBuild {
  const flight = toTicks(rules.delay);
  const cooldown = toTicks(rules.cooldown);
  const ability: AbilitySpec = {
    key: KEY, name: "Arcane Comet", slot: "other", cooldown: 0, castTime: 0, activation: "internal",
    usable: () => false, persistsAfterDeath: true, countsAsCast: false, budgetExcluded: true,
    flags: { projectile: true, spellShield: true, procDamageOnly: true },
    delivery: { kind: "area", near: -rules.radius, far: rules.radius, delay: rules.delay, anchor: "ground", centered: true },
  };

  function launch({ world, self, enemy, tick, memory, log }: HookContext): void {
    const { bonusAd, ap } = derive(self);
    const adDamage = rules.bonusAd * bonusAd, apDamage = rules.ap * ap;
    const distance = Math.abs(enemy.x - self.x);
    const damage: Effect = {
      type: "damage", damageType: adDamage > apDamage ? "physical" : "magic",
      amount: { base: (rules.damage + adDamage + apDamage) * (1 + rules.amp * Math.min(1, distance / rules.range)) },
      label: ability.name, observedDamageKind: "proc", petDamageCategory: "area", noLifeSteal: true,
    };
    const id = world.nextId++;
    const castInstance = allocateCastInstance(world, self);
    world.zones.push({
      id, owner: self.side, kind: "delayedArea", ability: KEY, castInstance,
      x: enemy.x, radius: rules.radius, centered: true, seenTick: tick, startTick: tick,
      endTick: tick + flight, connects: true, onHit: [damage],
      memory: { origin: self.x },
    });
    memory[DELAYED] = id;
    memory[READY] = tick + cooldown;
    log("Arcane Comet launches");
  }

  return {
    abilities: [ability],
    observeDamageHealth: true,
    hooks: {
      onDamageResolved(ctx) {
        const { self, enemy, damage, memory } = ctx;
        if (!self.alive || !enemy.alive || self.hp <= 0 || enemy.hp <= 0 || self.fallen || enemy.fallen
          || damage.target.kind !== "champion" || damage.target.side !== enemy.side
          || damage.source.side !== self.side || damage.mitigated <= 0
          || !(damage.source.kind === "pet" || damage.source.kind === "champion" && damage.kind === "spell")
          || damage.abilityKey?.startsWith("item:") || damage.abilityKey?.startsWith("summoner:")
          || ctx.tick < Number(memory[READY] ?? 0)) return;
        launch(ctx);
      },
      onTickStart({ world, self, tick, memory }) {
        const pending = memory[DELAYED];
        if (typeof pending !== "number") return;
        const zone = world.zones.find(entry => entry.id === pending);
        if (!zone || typeof zone.memory?.origin !== "number") {
          delete memory[DELAYED];
          return;
        }
        const from = zone.memory.origin, distance = Math.abs(zone.x - from);
        if (tick < zone.startTick + (distance === 0 ? flight : 1)) return;
        delete memory[DELAYED];
        world.missiles.push({
          id: world.nextId++, source: KEY, owner: self.side, seenTick: zone.seenTick, x: from,
          direction: zone.x >= from ? 1 : -1, perTick: distance / flight, travelLeft: distance,
          homing: false, projectile: true, connects: false, scale: 1, onHit: [],
          landingZone: { id: zone.id, delayTicks: 0 },
        });
      },
    },
    assumptions: [
      "Arcane Comet fixes its destination at the victim's position on launch and applies distance scaling continuously up to 750 units. The impact checks the victim's current center, spell shields, and native projectile defenses.",
      "The damage formula and type are sampled at launch. Equal AD and AP damage contributions use magic damage. The 26.09 cooldown refund removal applies.",
    ],
  };
}

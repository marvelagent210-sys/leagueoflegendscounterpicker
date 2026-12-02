import { toTicks } from "../../engine/rules/time";
import { derive, evaluate } from "../../engine/sim/derived";
import type { Formula } from "../../engine/sim/spec";
import type { ItemModule } from "../equip";
import { attacks, triggers } from "../hints";
import { memo, ownStatus, setStat, until } from "../runtime";
import { applyFrom } from "./shared";

export const Heartsteel: ItemModule = {
  item: "Heartsteel",
  options: { stacked: { label: "Bonus health Colossal Consumption gave before the fight", default: 0 } },
  build(item, _fighter, options) {
    const meal = item.effect("Colossal Consumption");
    const range = meal.quoted("While within 700 units of an enemy champion, generate a stack on them each second, stacking up to 3 times.");
    const maxStacks = meal.quoted("While within 700 units of an enemy champion, generate a stack on them each second, stacking up to 3 times.", 1);
    const words = "consume them all to deal 70 (+ 6% maximum health) bonus physical damage on-hit and grant you permanent bonus health equal to 10% of that amount (30 second cooldown per target).";
    const amount: Formula = { base: meal.quoted(words), ratios: { maxHP: meal.quoted(words, 1) / 100 } };
    const growth = meal.quoted(words, 2) / 100;
    const cooldown = meal.quoted(words, 3);
    const lifeSteal = item.tagged("OnHitAppliesLifeSteal");
    // Goliath: 3% bigger per 1,000 maximum health, to 30% at 10,000 (wiki "Unit size": "+3% per 1000 maximum health, maximum 30%").
    const goliath = item.effect("Goliath");
    goliath.quote("Gain 0% – 30% (based on maximum health) increased size.");
    const bySize = goliath.series("increased size");
    if (bySize.kind !== "variable" || bySize.variable !== "maximum health") throw new Error(`${item.name}: Goliath's size should depend on maximum health`);
    const topSize = Number(bySize.values.at(-1)) / 100;
    const sizePerHealth = topSize / Number(bySize.points.at(-1));
    item.assume(`Goliath: ${topSize * 100}% bigger at ${Number(bySize.points.at(-1))} maximum health, evenly below it, from maximum health at the fight's start (base, bought, and Colossal Consumption's stacks before the fight); it scales the holder's gameplay radius. Health gained during the fight doesn't grow it, and kits' fixed reach numbers don't follow it.`);
    const stacks = memo(item.name, "stacks");
    const nextStack = memo(item.name, "nextStack");
    const ready = memo(item.name, "ready");
    const health = memo(item.name, "health");
    item.assume("Colossal Consumption stacks while the enemy is within 700 units of the holder's edge; the permanent health it gives is pre-mitigation damage's 10%.");
    // Its stacks take three seconds; then the next attack.
    const procs = (self: Parameters<typeof attacks>[0]) => (attacks(self) > 0 ? triggers(cooldown, maxStacks + 0.5 / attacks(self)) : 0);
    return {
      budget: {
        damage: (self, enemy) => ({ physical: evaluate(amount, self, enemy) * procs(self) }),
        stats: () => (options.stacked ? [{ stat: "health", value: options.stacked }] : []),
      },
      hooks: {
        onStart(ctx) {
          if (options.stacked) setStat(ctx.self, health, "health", options.stacked, ctx.tick);
        },
        onTick(ctx) {
          if (ctx.tick < until(ctx.self, ready)) return;
          const near = Math.abs(ctx.enemy.x - ctx.self.x) - ctx.self.spec.base.radius <= range;
          if (!near) {
            delete ctx.self.memory[nextStack];
            return;
          }
          if (ctx.self.memory[nextStack] === undefined) ctx.self.memory[nextStack] = ctx.tick + toTicks(1);
          if (ctx.tick >= until(ctx.self, nextStack)) {
            ctx.self.memory[stacks] = Math.min(maxStacks, Number(ctx.self.memory[stacks] ?? 0) + 1);
            ctx.self.memory[nextStack] = ctx.tick + toTicks(1);
          }
        },
        onAttackHit(ctx) {
          if (ctx.blocked || Number(ctx.self.memory[stacks] ?? 0) < maxStacks) return;
          delete ctx.self.memory[stacks];
          ctx.self.memory[ready] = ctx.tick + toTicks(cooldown);
          const dealt = evaluate(amount, ctx.self, ctx.enemy) * ctx.scale;
          applyFrom(ctx, item.label, { type: "damage", damageType: "physical", amount: { base: dealt }, label: item.label, ...(lifeSteal ? { lifesteal: derive(ctx.self).lifeSteal } : {}) });
          const gained = (ownStatus(ctx.self, health)?.value ?? 0) + growth * dealt;
          setStat(ctx.self, health, "health", gained, ctx.tick);
          ctx.self.hp += growth * dealt;
        },
      },
      // Colossal Consumption's health from before the fight (its hook gives it at the start) counts too.
      size: (maxHealth) => Math.min(topSize, (maxHealth + (options.stacked ?? 0)) * sizePerHealth),
    };
  },
};

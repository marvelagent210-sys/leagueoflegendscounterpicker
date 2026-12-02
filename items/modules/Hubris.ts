import type { ItemModule } from "../equip";

/**
 * Hubris's Eminence: a takedown grants "15 (melee) / 10 (ranged) (+ 3 (melee) / 2 (ranged) per
 * stack) bonus attack damage for 90 seconds", and each takedown a permanent stack. A duel is
 * taken as fought soon after one: the bonus active, from the stacks of a level-20 full build
 * (chosen 2 December 2026, with the project owner: 10 by default).
 */
export const Hubris: ItemModule = {
  item: "Hubris",
  options: {
    stacks: { label: "Eminence stacks from takedowns before the fight", default: 10 },
    active: { label: "Eminence's bonus active (a takedown within the last 90 seconds): 1, or 0 for none", default: 1 },
  },
  build(item, fighter, options) {
    const eminence = item.effect("Eminence");
    const words = "grants you 15 (melee) / 10 (ranged) (+ 3 (melee) / 2 (ranged) per stack) bonus attack damage for 90 seconds.";
    const base = eminence.meleeRanged(words, 0), perStack = eminence.meleeRanged(words, 1);
    const seconds = eminence.quoted(words, 4);
    const stacks = Math.max(0, Math.round(options.stacks ?? 0));
    const active = (options.active ?? 1) > 0;
    const pick = (pair: { melee: number; ranged: number }) => (fighter.ranged ? pair.ranged : pair.melee);
    item.assume(active
      ? `Eminence: a takedown within ${seconds} seconds before the fight, with ${stacks} stacks: ${pick(base) + pick(perStack) * stacks} bonus AD for the whole fight.`
      : "Eminence: no takedown within its 90 seconds before the fight, so no bonus AD.");
    return {
      ...(active ? { bonus: { ad: pick(base) + pick(perStack) * stacks } } : {}),
      unmodeled: [],
    };
  },
};

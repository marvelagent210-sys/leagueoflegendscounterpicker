/**
 * Items whose effects can't act in a duel, each with why: they work through allies, a
 * takedown (which ends the duel), other enemies, or things a duel doesn't have.
 */
import type { ItemModule } from "../equip";

const ALLIES = "it works through allied champions, which a duel doesn't have.";
const TAKEDOWN = "a takedown ends the duel.";

/** `pets`: the effect would act in a duel, on the enemy's pets, and isn't modeled: a gap, not nothing. */
function outside(item: string, reasons: Record<string, string>, pets = false): ItemModule {
  return {
    item,
    build(data) {
      for (const effect of data.record.effects) if (!((effect.name ?? effect.slot) in reasons)) throw new Error(`${item}: no reason given for ${effect.name ?? effect.slot}`);
      const notes = Object.entries(reasons).map(([effect, why]) => `${effect}: ${why}`);
      return pets ? { unmodeled: notes } : { noDuelEffect: notes };
    },
  };
}

export const OUTSIDE_DUELS: ItemModule[] = [
  outside("Ardent Censer", { Sanctify: ALLIES }),
  outside("Echoes of Helia", { "Soul Siphon": ALLIES }),
  outside("Moonstone Renewer", { "Starlit Grace": ALLIES }),
  outside("Staff of Flowing Water", { Rapids: ALLIES }),
  outside("Knight's Vow", { Sacrifice: ALLIES, Pledge: ALLIES }),
  outside("Axiom Arc", { Flux: TAKEDOWN }),
  outside("Cryptbloom", { "Life From Death": TAKEDOWN }),
  outside("Runaan's Hurricane", { "Wind's Fury": "its bolts go to enemies other than the target, which in a duel can only be pets, and the wiki gives their reach only for old versions." }, true),
];

/** Effects implemented for explicit, partial manual-duel selections. */
export const MANUAL_COMBAT_RUNE_IDS = [8005, 8008, 8009, 8010, 8014, 8017, 8021, 8105, 8106, 8112, 8126, 8128, 8139, 8143, 8210, 8214, 8224, 8226, 8229, 8230, 8232, 8233, 8234, 8236, 8237, 8242, 8275, 8299, 8304, 8316, 8345, 8347, 8351, 8369, 8401, 8410, 8429, 8437, 8439, 8444, 8451, 8453, 8463, 8473, 8992, 9101, 9103, 9104, 9105, 9111, 9923] as const;

/**
 * Runes whose effects act only outside a one-against-one duel, each with the words of its pinned
 * wiki template that show it (checked when the catalog is built) and why a duel never reaches
 * them. Selecting one in a manual duel is allowed and changes nothing.
 */
export const NO_DUEL_EFFECT_RUNES: Readonly<Record<number, { name: string; quote: string; reason: string }>> = {
  8135: { name: "Treasure Hunter", quote: "per unique takedown, up to {{g|{{ap|(50*5)+(20*10)}}}} at 5 unique takedowns.", reason: "it gives gold for takedowns; a duel's builds are bought before it starts, and its one takedown ends it" },
  8137: { name: "Sixth Sense", quote: "Upon moving near an un-tracked enemy {{tip|ward}}, it is automatically tracked", reason: "it tracks and reveals wards, and a duel has none" },
  8140: { name: "Grisly Mementos", quote: "Gain 6 [[trinket haste]] per ''Memento'' stack", reason: "it gives trinket haste, and a duel has no trinkets" },
  8141: { name: "Deep Ward", quote: "placed in the enemy jungle are considered ''Deep''", reason: "it strengthens wards, and a duel has none" },
  8306: { name: "Hextech Flashtraption", quote: "entering combat with an enemy {{tip|champion}} will put ''Hexflash'' on {{sti|cooldown}} for 10 seconds.", reason: "Hexflash is a two-second channel that combat with an enemy champion cancels, and a duel is that combat throughout" },
  8321: { name: "Cash Back", quote: "Upon purchasing a [[Legendary item]], you are automatically refunded {{fd|7.5}}% of its total {{g|gold}} cost.", reason: "it refunds gold on purchases; a duel's builds are bought before it starts" },
  8352: { name: "Time Warp Tonic", quote: "Upon consuming a potion ({{ii|Health Potion|icononly=true}}{{ii|Refillable Potion|icononly=true}})", reason: "it strengthens potions, and a duel's fighters carry none" },
  8360: { name: "Unsealed Spellbook", quote: "being [[combat status|out-of-combat]] for 5 seconds, you can swap one of your equipped [[summoner spell]]s", reason: "it swaps summoner spells after five seconds out of combat; a duel's summoner spells are chosen before it starts (the loadout search), and a swapped-in spell is one of those choices" },
  8446: { name: "Demolish", quote: "Basic attacks {{tip|on-hit}} against {{tip|turrets}} apply a stack of ''Demolish''", reason: "it damages turrets, and a duel has none" },
};
/**
 * Runes whose adaptive force or damage compares purchased bonus AD with AP (spec.bonus), as the
 * adaptive shard does: Conqueror, Waterwalking, Absolute Focus, Gathering Storm and Jack of All
 * Trades. With items they need the adaptive shard's reviewed fixed build, as passive AD or AP of
 * some items (Rabadon's Deathcap, Overlord's Bloodmail, ...) is not in those purchases. The other
 * adaptive runes compare the live derived stats, item passives included.
 */
export const PURCHASED_ADAPTIVE_RUNE_IDS: readonly number[] = [8010, 8232, 8233, 8236, 8316];
/** Runes that read the held items: Magical Footwear and Jack of All Trades. */
export const HELD_ITEM_RUNE_IDS: readonly number[] = [8304, 8316];
export const NO_DUEL_EFFECT_RUNE_IDS = Object.keys(NO_DUEL_EFFECT_RUNES).map(Number) as readonly number[];

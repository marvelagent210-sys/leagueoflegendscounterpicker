/** Combat runes that read a fighter's item build. */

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

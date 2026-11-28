/** Damage classes the rune descriptions name. */
import type { ResolvedDamageSnapshot } from "../engine/sim/spec";

/**
 * Damage from an item active or a summoner spell. The pinned Damage article (revision 4084890)
 * calls its class "Item": "Despite the name, this includes [[summoner spell]] damage against
 * champions, in addition to [[item]] abilities." So it is not ability damage, even though both
 * are cast as abilities here (`item:` and `summoner:` keys).
 */
export function itemOrSummonerDamage(damage: Pick<ResolvedDamageSnapshot, "abilityKey">): boolean {
  return damage.abilityKey?.startsWith("item:") === true || damage.abilityKey?.startsWith("summoner:") === true;
}

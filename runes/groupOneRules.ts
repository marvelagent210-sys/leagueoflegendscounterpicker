/** Rules from the reviewed normal-mode patch sources for the next manual-duel batch. */
export interface GroupOneRules {
  arcaneComet: { damage: number; bonusAd: number; ap: number; cooldown: number; delay: number; radius: number; range: number; amp: number };
  stormraidersSurge: { threshold: number; window: number; duration: number; melee: number; ranged: number; slowResist: number; cooldown: number };
  ultimateHunter: { base: number; perBounty: number; maximum: number };
  approachVelocity: { other: number; own: number; range: number };
  waterwalking: { movement: number; force: number };
  cosmicInsight: { summoner: number; item: number };
  summonAery: { damage: number; bonusAd: number; ap: number; outbound: number; linger: number; returnSpeed: number; near: number; step: number; acceleration: number; pickupAcceleration: number };
  biscuitDelivery: { awardInterval: number; maximum: number; health: number; flatHeal: number; healthRatio: number; duration: number; maxAmpAtMissing: number; amp: number };
  firstStrike: { duration: number; grace: number; delay: number; amp: number; startGold: number; meleeGold: number; rangedGold: number; cooldown: number };
  glacialAugment: { duration: number; carry: number; range: number; slow: number; bonusAd: number; ap: number; healShield: number; cooldown: number };
  deathfireTouch: { damage: number; bonusAd: number; ap: number; interval: number; empowerAfter: number; amp: number; spell: number; area: number; persistent: number };
}

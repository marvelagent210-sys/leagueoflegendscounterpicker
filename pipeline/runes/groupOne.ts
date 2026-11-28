import type { GroupOneRules } from "../../runes/groupOneRules";

type Amounts = Readonly<Record<string, number>>;

/** Current Wiki formulas and client amounts for each manually supported effect. */
export const groupOneBase = {
  "Arcane Comet": { DamageBase: 15, DamageMax: 100, ADRatio: 0.10, APRatio: 0.05, RechargeTime: 20, RechargeTimeMin: 8, MaxRange: 750, MaxDamageAmp: 1 },
  "Summon Aery": { DamageBase: 10, DamageMax: 50, DamageADRatio: 0.10, DamageAPRatio: 0.05, ShieldDuration: 2.5 },
  "Deathfire Touch": { Level1DamageTOOLTIP: 3, "{2156e250}": 12, ADRatio: 0.07, APRatio: 0.025, TicksPerSecond: 2, TimeToAmp: 3,
    DamageMultiplier: 0.75, Duration: 4, AoEDuration: 2, DotDuration: 1 },
  "Stormraider's Surge": { DamageThreshold: 0.25, Window: 3, Duration: 4, HasteMax: 0.48, RangedEffectiveness: 0.75,
    SlowResist: 0.5, MinCooldown: 10, MaxCooldown: 20 },
  "Glacial Augment": { SlowZoneDuration: 3, SlowZoneLength: 700, SlowZoneWidth: 80, SlowZoneSlowBase: 20, CCCarryOverRatio: 100,
    SlowZoneSlowbADRatio: 0.07, SlowZoneSlowAPRatio: 0.06, SlowZoneSlowHealShieldRatio: 90, Cooldown: 25 },
  "First Strike": { Duration: 3, GraceWindow: 0.25, DamageAmp: 0.07, GoldProcBonus: 10, GoldPercentBonus: 0.5,
    GoldPercentBonusRanged: 0.35, TooltipOnlyCooldownStartAmount: 25, TooltipOnlyCooldownEndAmount: 15 },
  "Ultimate Hunter": { StartingUltAH: 6, AdditionalUltAH: 5 },
  "Approach Velocity": { MovementSpeedPercentBonus: 0.15, ActivationDistance: 1000 },
  "Cosmic Insight": { SummonerHaste: 18, ItemHaste: 10 },
  "Biscuit Delivery": { BiscuitMinuteInterval: 2, SwapOverMinute: 6, PermanentHP: 30, HealthHealPercent: 0.015,
    FlatHeal: 20, DurationOfEffect: 5, MaximumHealIncrease: 1, "{936e8fc2}": 0.3 },
  "Waterwalking": { MovementSpeed: 10, MinAdaptive: 13, MaxAdaptive: 30 },
} as const satisfies Record<string, Amounts>;

type Name = keyof typeof groupOneBase;
const wiki: Record<Name, { template: string[]; article: string[] }> = {
  "Arcane Comet": { template: ["lands after {{rutngt|0.8}}", "140 radius upon impact", "0 to 100 by 5|0 to 750", "20 - (20-8)/17*(x-1)", "damage type defaults to {{as|magic damage}}"],
    article: ["can be blocked by {{tip|spell shield|spell shields}}", "is a {{tip|projectile}} and can be intercepted", "Dealing forms of ability damage no longer reduces"] },
  "Summon Aery": { template: ["over {{fd|0.45}} seconds", "10 + (40/17)*(x-1)", "2 seconds|Slightly less", "600 at level 11+", "+10 speed per 51 units", "+2000 speed per 51 units traveled after coming within 200 units"],
    article: ["is not blocked by {{tip|projectile}}-blocking effects", "special cased to trigger on the application of the first tick of"] },
  "Deathfire Touch": { template: ["((12/2)-(3/2))/17", "every {{fd|0.5}} seconds", "increased{{ft|by 75%", "damage}}: 4 seconds", "damage}}: 2 seconds", "damage}}: 1 second"],
    article: ["current total burn duration is shorter than or equal to", "remaining duration of the burn is less than the latter", "damage is not updated dynamically"] },
  "Stormraider's Surge": { template: ["25% of their", "within 3 seconds", "{{rd|48%|36%}}", "50% {{tip|slow resist}} for 4 seconds", "20-10/17*(x-1)"],
    article: ["previous rune that was first replaced, {{ri|Phase Rush}}"] },
  "Glacial Augment": { template: ["3 glacial rays", "700 unit radius", "Duration after being modified by tenacity", "width of 80 units", "7% per 100", "6% per 100 AP", "9% per 10% heal and shield power", "|cooldown     = 25"],
    article: ["and {{ci|Yorick}},", "target that is {{tip|displacement immune}}"] },
  "First Strike": { template: ["first {{fd|0.25}} seconds", "for 3 seconds", "7%", "{{rd|50%|35%}}", "{{pp|25 to 15}}"],
    article: ["includes effects that deal [[Damage#0_Damage_Instances|0 damage]]", "triggering instance of damage will also benefit", "fixed travel time of {{fd|0.4}} seconds", "bonus''' damage by '''First Strike''' is dealt after the same delay"] },
  "Ultimate Hunter": { template: ["Gain 6 (+ 5 per", "up to 31 at 5 stacks", "up to one per unique champion"],
    article: ["both cooldowns and recharge timers", "On {{ci|Bel'Veth}}", "On {{ci|Samira}}"] },
  "Approach Velocity": { template: ["{{fd|7.5}}%", "1000 range", "doubled to {{as|15%|ms}}", "does not have a range cap"],
    article: ["180° total angle", "does not trigger from {{tip|Drowsy}}"] },
  "Cosmic Insight": { template: ["Gain 18", "and 10 [[ability haste#Increasing item haste|item haste]]"], article: ["{{Item haste table}}", "{{Summoner spell cooldown table}}"] },
  "Biscuit Delivery": { template: ["{{sbc|2:00}}, {{sbc|4:00}}, and {{sbc|6:00}}", "{{as|30|health}}"],
    article: ["does not increase the user's {{as|'''current''' health}}"] },
  "Waterwalking": { template: ["{{as|10|ms}}", "13 + (30-13)/17*(x-1)|20"], article: ["decays over 1 second after leaving the river", "bonus stats are lost immediately"] },
};

export function compileGroupOne(
  amount: (name: Name) => Record<string, unknown>,
  agrees: (name: string, data: Record<string, unknown>, key: string, expected: number) => void,
  quote: (title: string, excerpt: string) => void,
  level: number,
): GroupOneRules {
  const levelValue = (first: number, eighteenth: number) => first + (eighteenth - first) * (level - 1) / 17;
  for (const name of Object.keys(wiki) as Name[]) {
    const data = amount(name);
    for (const [key, expected] of Object.entries(groupOneBase[name])) agrees(name, data, key, expected);
    for (const excerpt of wiki[name].template) quote("Template:Rune data " + name, excerpt);
    for (const excerpt of wiki[name].article) quote(name, excerpt);
  }
  quote("Total Biscuit of Everlasting Will", "Health regeneration health ratio reduced to {{as|{{fd|1.5}}%");
  quote("Total Biscuit of Everlasting Will", "0 to 100 for 11|0 to 70");
  quote("Guardian", "allied champion");
  quote("Guardian", "cannot trigger if the user is dead.");

  const comet = groupOneBase["Arcane Comet"], aery = groupOneBase["Summon Aery"], burn = groupOneBase["Deathfire Touch"];
  const storm = groupOneBase["Stormraider's Surge"], glacial = groupOneBase["Glacial Augment"], strike = groupOneBase["First Strike"];
  const hunter = groupOneBase["Ultimate Hunter"], approach = groupOneBase["Approach Velocity"], cosmic = groupOneBase["Cosmic Insight"];
  const biscuit = groupOneBase["Biscuit Delivery"], water = groupOneBase["Waterwalking"];
  return {
    arcaneComet: { damage: levelValue(comet.DamageBase, comet.DamageMax), bonusAd: comet.ADRatio, ap: comet.APRatio,
      cooldown: levelValue(comet.RechargeTime, comet.RechargeTimeMin), delay: 0.8, radius: 140, range: comet.MaxRange, amp: comet.MaxDamageAmp },
    summonAery: { damage: levelValue(aery.DamageBase, aery.DamageMax), bonusAd: aery.DamageADRatio, ap: aery.DamageAPRatio,
      outbound: 0.45, linger: 2, returnSpeed: 600, near: 200, step: 51, acceleration: 10, pickupAcceleration: 2000 },
    deathfireTouch: { damage: levelValue(burn.Level1DamageTOOLTIP, burn["{2156e250}"]) / burn.TicksPerSecond,
      bonusAd: burn.ADRatio / burn.TicksPerSecond, ap: burn.APRatio / burn.TicksPerSecond, interval: 1 / burn.TicksPerSecond,
      empowerAfter: burn.TimeToAmp, amp: burn.DamageMultiplier, spell: burn.Duration, area: burn.AoEDuration, persistent: burn.DotDuration },
    stormraidersSurge: { threshold: storm.DamageThreshold, window: storm.Window, duration: storm.Duration, melee: storm.HasteMax,
      ranged: storm.HasteMax * storm.RangedEffectiveness, slowResist: storm.SlowResist, cooldown: levelValue(storm.MaxCooldown, storm.MinCooldown) },
    glacialAugment: { duration: glacial.SlowZoneDuration, carry: glacial.CCCarryOverRatio / 100, range: glacial.SlowZoneLength,
      slow: glacial.SlowZoneSlowBase / 100, bonusAd: glacial.SlowZoneSlowbADRatio / 100, ap: glacial.SlowZoneSlowAPRatio / 100,
      healShield: glacial.SlowZoneSlowHealShieldRatio / 100, cooldown: glacial.Cooldown },
    firstStrike: { duration: strike.Duration, grace: strike.GraceWindow, delay: 0.4, amp: strike.DamageAmp, startGold: strike.GoldProcBonus,
      meleeGold: strike.GoldPercentBonus, rangedGold: strike.GoldPercentBonusRanged, cooldown: strike.TooltipOnlyCooldownEndAmount },
    ultimateHunter: { base: hunter.StartingUltAH, perBounty: hunter.AdditionalUltAH, maximum: 5 },
    approachVelocity: { other: approach.MovementSpeedPercentBonus / 2, own: approach.MovementSpeedPercentBonus, range: approach.ActivationDistance },
    cosmicInsight: { summoner: cosmic.SummonerHaste, item: cosmic.ItemHaste },
    biscuitDelivery: { awardInterval: biscuit.BiscuitMinuteInterval * 60, maximum: biscuit.SwapOverMinute / biscuit.BiscuitMinuteInterval,
      health: biscuit.PermanentHP, flatHeal: biscuit.FlatHeal, healthRatio: biscuit.HealthHealPercent, duration: biscuit.DurationOfEffect,
      maxAmpAtMissing: 1 - biscuit["{936e8fc2}"], amp: biscuit.MaximumHealIncrease },
    waterwalking: { movement: water.MovementSpeed, force: levelValue(water.MinAdaptive, water.MaxAdaptive) },
  };
}

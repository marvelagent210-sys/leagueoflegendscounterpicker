/** Reviewed combat-rune rules compiled offline from complete, pinned sources. */
import type { GroupOneRules } from "./groupOneRules";

export interface RuneEffectEvidence {
  title: string;
  revid: number;
  text: string;
}

export interface CombatRuneRules {
  schema: 1;
  dataset: string;
  patch: string;
  groupOne?: GroupOneRules;
  darkHarvest: { threshold: number; baseDamage: number; soulDamage: number; bonusAd: number; ap: number; soulDelay: number; cooldown: number; reset: number; minimum: number };
  suddenImpact: { modelLevel: 20; window: number; cooldown: number; damage: number };
  electrocute: { modelLevel: 20; stacks: number; window: number; delay: number; cooldown: number; baseDamage: number; bonusAd: number; ap: number };
  hailOfBlades: { duration: number; cooldown: number; attacks: number; maxResets: number; melee: number; ranged: number; cap: number; baseDamage: number; bonusAd: number; ap: number };
  manaflowBand: { manaPerStack: number; maxMana: number; cooldown: number; restoreRatio: number; restoreInterval: number };
  nimbusCloak: { duration: number; lowBoost: number; mediumBoost: number; highBoost: number; lowMaximum: number; mediumMaximum: number };
  celerity: { effectiveness: number; additiveBonus: number; additiveThreshold: number };
  axiomArcanist: { amplification: number; areaDamageAmplification: number; remainingCooldownRatio: number };
  transcendence: { modelLevel: 20; abilityHaste: number; remainingCooldownRatio: number };
  absoluteFocus: { modelLevel: 20; healthThreshold: number; adaptiveForce: number; adRatio: number; apRatio: number };
  gatheringStorm: { intervalSeconds: number; forceCoefficient: number; adRatio: number; apRatio: number };
  conditioning: { armor: number; magicResistance: number; totalRatio: number; unlockSeconds: number };
  unflinching: { armor: number; magicResistance: number; linger: number };
  revitalize: { healShieldPower: number; healthThreshold: number; lowHealthIncrease: number };
  cheapShot: { modelLevel: 20; damage: number; cooldown: number };
  scorch: { modelLevel: 20; damage: number; delay: number; cooldown: number };
  tasteOfBlood: { modelLevel: 20; heal: number; bonusAdRatio: number; apRatio: number; cooldown: number };
  fontOfLife: { modelLevel: 20; heal: number; rangedRatio: number; cooldown: number; allyRadius: number };
  aftershock: {
    modelLevel: 20;
    flatResistance: number;
    bonusResistanceRatio: number;
    maxResistance: number;
    baseDamage: number;
    bonusHealthRatio: number;
    duration: number;
    cooldown: number;
    radius: number;
  };
  overgrowth: {
    unitsPerStack: number;
    healthPerStack: number;
    thresholdUnits: number;
    healthRatio: number;
    radius: number;
  };
  shieldBash: {
    modelLevel: 20;
    baseDamage: number;
    bonusHealthRatio: number;
    shieldRatio: number;
    linger: number;
  };
  bonePlating: {
    modelLevel: 20;
    reduction: number;
    charges: 3;
    duration: number;
    cooldown: number;
  };
  grasp: {
    maxStacks: 4;
    stackInterval: number;
    combatWindow: number;
    readyWindow: number;
    meleeDamageRatio: number;
    rangedDamageRatio: number;
    meleeHealRatio: number;
    rangedHealRatio: number;
    meleeHealth: number;
    rangedHealth: number;
    healDelay: number;
  };
  conqueror: {
    modelLevel: 20;
    maxStacks: 12;
    stackDuration: number;
    castCooldown: number;
    meleeBasicStacks: 2;
    rangedBasicStacks: 1;
    spellStacks: 2;
    adaptiveForcePerStack: number;
    adaptiveADRatio: number;
    adaptiveAPRatio: number;
    meleeHealingRatio: number;
    rangedHealingRatio: number;
  };
  lethalTempo: {
    modelLevel: 20;
    maxStacks: 6;
    stackDuration: number;
    decayInterval: number;
    attackSpeedPerStack: number;
    rangedAttackSpeedRatio: number;
    boltDamage: number;
    rangedBoltRatio: number;
    bonusAttackSpeedRatio: number;
    boltSpeed: number;
    boltGate: "max-stacks-before-attack";
    boltStatModel: "at-launch";
    boltTravelModel: "fixed-endpoint";
  };
  pressTheAttack: {
    modelLevel: 20;
    damage: number;
    hitsRequired: 3;
    stackDuration: number;
    cooldown: number;
    damageIncrease: number;
    combatDuration: number;
    combatExpiryModel: "last-qualified-activity";
    adaptiveDamageModel: "current-derived-bonus-ad-vs-ap";
    activationFrameModel: "simulation-tick";
  };
  fleetFootwork: {
    modelLevel: 20;
    healBase: number;
    bonusADRatio: number;
    apRatio: number;
    rangedHealRatio: number;
    /** Retained source factor for minions, outside the manual champion target model. */
    minionHealRatio: number;
    moveSpeedIncrease: number;
    rangedMoveSpeedRatio: number;
    moveSpeedDuration: number;
    maxCharges: number;
    attackCharges: number;
    unitsPerCharge: number;
    chargeModel: "current-at-connected-on-hit";
    chargePrecision: "continuous";
    healDeliveryModel: "immediate-at-consumption";
    statSamplingModel: "current-at-consumption";
  };
  absorbLife: { heal: number };
  presenceOfMind: {
    /** This manual interface uses the application's fixed level-20 model. */
    modelLevel: 20;
    manaRestore: number;
    rangedManaRatio: number;
    energyRestore: number;
    damageCooldown: number;
    takedownResourceRatio: number;
    takedownDelay: number;
    /** Explicit local policy; the sources do not establish cap sampling time. */
    maximumResourceModel: "current-at-delivery";
  };
  triumph: {
    maximumHealthRatio: number;
    missingHealthRatio: number;
    delay: number;
    /** Economic source reference only; partial duels neither award nor spend it. */
    bonusGold: number;
    /** Chosen local phase for both terms; only a takedown missing-HP snapshot is sourced. */
    missingHealthModel: "at-native-kill-credit";
  };
  coupDeGrace: { healthThreshold: number; damageIncrease: number };
  jackOfAllTrades: {
    /** Ability haste per Jack stack. */
    hastePerStack: number;
    /** Stacks for the first adaptive force grant, and that grant. */
    firstStacks: number;
    firstAdaptive: number;
    /** Stacks for the full adaptive force, and the total there. */
    secondStacks: number;
    totalAdaptive: number;
    /** One adaptive force point is this much AD or AP (the Adaptive force article). */
    adaptiveADRatio: number;
    adaptiveAPRatio: number;
    /** The stat types whose presence on items gives a Jack stack, by the article's names. */
    eligibleStats: string[];
    /** Item effects whose stats count as their item's (by the article): item name to stat names. */
    effectStats: Record<string, string[]>;
  };
  magicalFootwear: { bootsMoveSpeed: number };
  relentlessHunter: { moveSpeedPerStack: number; maxStacks: number; outOfCombatSeconds: number };
  cutDown: { healthThreshold: number; damageIncrease: number };
  legendAlacrity: {
    baseAttackSpeed: number;
    attackSpeedPerStack: number;
    pointsPerStack: number;
    maxStacks: number;
    championKillPoints: number;
  };
  legendHaste: {
    baseHaste: number;
    hastePerStack: number;
    pointsPerStack: number;
    maxStacks: number;
    championKillPoints: number;
  };
  legendBloodline: {
    baseLifeSteal: number;
    lifeStealPerStack: number;
    pointsPerStack: number;
    maxStacks: number;
    championKillPoints: number;
    /** A one-time direct maximum-health award only at maximum stacks. */
    bonusHealth: number;
  };
  lastStand: {
    healthThreshold: number;
    maximumHealthThreshold: number;
    minimumDamageIncrease: number;
    maximumDamageIncrease: number;
  };
  secondWind: {
    duration: number;
    missingHealthPerSecond: number;
    tickInterval: number;
    /** The article gives an HP5 formula but does not establish snapshot timing. */
    missingHealthModel: "current-at-regeneration-tick";
  };
  evidence: RuneEffectEvidence[];
}

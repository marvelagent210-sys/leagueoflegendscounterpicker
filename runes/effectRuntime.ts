/** Per-rune runtime factories; unsupported selections never become silent no-ops. */
import { buildJackOfAllTrades, buildMagicalFootwear, buildRelentlessHunter } from "./groupTwo";
import { NO_DUEL_EFFECT_RUNES } from "./effectIds";
import type { AbilitySpec, FighterSpec, KitHooks } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import { SECOND_WIND_ASSUMPTIONS, secondWindHooks } from "./secondWind";
import { thresholdDamageIncrease, thresholdEnemyHooks } from "./thresholdEffects";
import type { RuneDamageIncrease } from "./outgoingAmplifiers";
import { ABSORB_LIFE_ASSUMPTIONS, absorbLifeHooks } from "./absorbLife";
import { buildLegendAlacrity } from "./legendAlacrity";
import { buildLegendHaste } from "./legendHaste";
import { buildLegendBloodline } from "./legendBloodline";
import { buildTriumph } from "./triumph";
import { buildPresenceOfMind } from "./presenceOfMind";
import { buildPressTheAttack } from "./pressTheAttack";
import { buildLethalTempo } from "./lethalTempo";
import { buildFleetFootwork } from "./fleetFootwork";
import { buildConqueror } from "./conqueror";
import { buildGrasp } from "./grasp";
import { buildBonePlating } from "./bonePlating";
import { buildShieldBash } from "./shieldBash";
import { buildOvergrowth } from "./overgrowth";
import { buildAftershock } from "./aftershock";
import { buildFontOfLife } from "./fontOfLife";
import { buildTasteOfBlood } from "./tasteOfBlood";
import { buildScorch } from "./scorch";
import { buildCheapShot } from "./cheapShot";
import { buildRevitalize } from "./revitalize";
import { buildUnflinching } from "./unflinching";
import { buildConditioning } from "./conditioning";
import { buildGatheringStorm } from "./gatheringStorm";
import { buildAbsoluteFocus } from "./absoluteFocus";
import { buildTranscendence } from "./transcendence";
import { buildManaflowBand } from "./manaflowBand";
import { buildNimbusCloak } from "./nimbusCloak";
import { buildHailOfBlades } from "./hailOfBlades";
import { buildElectrocute } from "./electrocute";
import { buildDarkHarvest } from "./darkHarvest";
import { buildSuddenImpact } from "./suddenImpact";
import { buildAxiomArcanist } from "./axiomArcanist";
import type { RuneEquipOptions } from "./equipOptions";

import { buildArcaneComet } from "./arcaneComet";
import { buildStormraidersSurge } from "./stormraidersSurge";
import { buildApproachVelocity, buildCosmicInsight, buildUltimateHunter, buildWaterwalking } from "./groupOneStats";
import { buildSummonAery } from "./summonAery";
import { buildDeathfireTouch } from "./deathfireTouch";
import { buildFirstStrike } from "./firstStrike";
import { buildGlacialAugment } from "./glacialAugment";
import { buildBiscuitDelivery } from "./biscuitDelivery";

export interface RuneEffectBuild {
  celerity?: CombatRuneRules["celerity"];
  beforeStart?: NonNullable<KitHooks["onStart"]>;
  hooks?: KitHooks;
  abilities?: readonly AbilitySpec[];
  observeDamageControl?: true;
  observeDamageHealth?: true;
  enemyHooks?: KitHooks[];
  /** Shared aggregate resolver; equipment combines these before adapting raw damage. */
  enemyDamageIncrease?: RuneDamageIncrease;
  assumptions: string[];
}

export function buildRuneEffect(id: number, _form: FighterSpec, rules: CombatRuneRules, options: RuneEquipOptions = {}): RuneEffectBuild {
  const group = rules.groupOne;
  if (group) {
    if (id === 8106) return buildUltimateHunter(group.ultimateHunter, options.ultimateHunter);
    if (id === 8214) return buildSummonAery(group.summonAery);
    if (id === 8229) return buildArcaneComet(group.arcaneComet);
    if (id === 8230) return buildStormraidersSurge(group.stormraidersSurge);
    if (id === 8232) return buildWaterwalking(group.waterwalking, options.waterwalkingRiver);
    if (id === 8345) return buildBiscuitDelivery(group.biscuitDelivery, options.biscuits, options.matchSeconds);
    if (id === 8347) return buildCosmicInsight(group.cosmicInsight);
    if (id === 8351) return buildGlacialAugment(group.glacialAugment);
    if (id === 8369) return buildFirstStrike(group.firstStrike);
    if (id === 8410) return buildApproachVelocity(group.approachVelocity);
    if (id === 8992) return buildDeathfireTouch(group.deathfireTouch);
  }
  const outside = NO_DUEL_EFFECT_RUNES[id];
  if (outside) return { assumptions: [`${outside.name} has no effect in a duel: ${outside.reason}.`] };
  if (id === 8005) return buildPressTheAttack(_form, rules);
  if (id === 8316) return buildJackOfAllTrades(rules.jackOfAllTrades, options.heldItems, options.adaptiveType ?? _form.adaptiveType, options.reviewedAdaptiveBuild === true);
  if (id === 8304) return buildMagicalFootwear(rules.magicalFootwear, options.heldItems);
  if (id === 8105) return buildRelentlessHunter(rules.relentlessHunter, options.bountyHunterStacks);
  if (id === 8008) return buildLethalTempo(_form, rules);
  if (id === 8009) return buildPresenceOfMind(_form, rules);
  if (id === 8010) return buildConqueror(_form, rules);
  if (id === 8126) return buildCheapShot(_form, rules);
  if (id === 8139) return buildTasteOfBlood(rules);
  if (id === 8210) return buildTranscendence(rules);
  if (id === 8224) return buildAxiomArcanist(rules);
  if (id === 8226) return buildManaflowBand(rules, options.manaflowHistory);
  if (id === 8233) return buildAbsoluteFocus(_form, rules);
  if (id === 8234) return { celerity: rules.celerity, assumptions: [
    "Celerity supplies 1% additive movement speed and scales qualifying flat, additive and multiplicative bonuses before slows and caps.",
    "Celerity reads the current native stats. Live quarter-second sampling and the historical multiplicative oscillation are not simulated.",
  ] };
  if (id === 8236) return buildGatheringStorm(_form, rules, options.matchSeconds);
  if (id === 8237) return buildScorch(rules);
  if (id === 8242) return buildUnflinching(rules);
  if (id === 8275) return buildNimbusCloak(rules);
  if (id === 9923) return buildHailOfBlades(rules);
  if (id === 8112) return buildElectrocute(rules);
  if (id === 8128) return buildDarkHarvest(_form, rules, options.darkHarvestSouls);
  if (id === 8143) return buildSuddenImpact(rules);
  if (id === 8401) return buildShieldBash(_form, rules);
  if (id === 8429) return buildConditioning(rules, options.matchSeconds);
  if (id === 8437) return buildGrasp(rules);
  if (id === 8439) return buildAftershock(_form, rules);
  if (id === 8451) return buildOvergrowth(rules, options.overgrowthDeaths);
  if (id === 8453) return buildRevitalize(rules);
  if (id === 8463) return buildFontOfLife(_form, rules);
  if (id === 8473) return buildBonePlating(rules);
  if (id === 8021) {
    if (options.energizedCharges === undefined) throw new Error("Fleet Footwork requires explicit starting energizedCharges");
    return buildFleetFootwork(rules, options.energizedCharges);
  }
  if (id === 9111) return buildTriumph(rules);
  if (id === 9103) {
    if (options.legendPoints === undefined) throw new Error("Legend: Bloodline requires explicit starting Legend points");
    return buildLegendBloodline(rules, options.legendPoints);
  }
  if (id === 9105) {
    if (options.legendPoints === undefined) throw new Error("Legend: Haste requires explicit starting Legend points");
    return buildLegendHaste(rules, options.legendPoints);
  }
  if (id === 9104) {
    if (options.legendPoints === undefined) throw new Error("Legend: Alacrity requires explicit starting Legend points");
    return buildLegendAlacrity(rules, options.legendPoints);
  }
  if (id === 9101) return { hooks: absorbLifeHooks(rules), assumptions: [...ABSORB_LIFE_ASSUMPTIONS] };
  if (id === 8444) return { hooks: secondWindHooks(rules), assumptions: [...SECOND_WIND_ASSUMPTIONS] };
  if (id === 8014 || id === 8017 || id === 8299) return {
    enemyHooks: thresholdEnemyHooks([id], rules),
    enemyDamageIncrease: thresholdDamageIncrease([id], rules),
    assumptions: [
      "Health thresholds are evaluated for each damage packet. A packet that first crosses a target-health threshold is not retroactively amplified.",
      "The reviewed V25.S1.3 changes allow eligible champion true damage to be amplified. Exact Smite and Ignite labels are excluded; summoner and jungle damage classifications remain outside these manual selections.",
      "These effects share the simulator's existing aggregate outgoing-damage bucket. V26.09's separate amplifier damage instances and their interactions with pre-modifier mechanics are not modeled by this first partial implementation.",
    ],
  };
  throw new Error(`Rune ${id} has no combat implementation`);
}

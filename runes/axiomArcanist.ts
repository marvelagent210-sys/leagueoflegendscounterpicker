import { applyEffect } from "../engine/sim/combat";
import { abilityForCooldown, hasteTypeFor } from "../engine/sim/cooldowns";
import type { KitHooks } from "../engine/sim/spec";
import type { CombatRuneRules } from "./effectRules";
import type { RuneEffectBuild } from "./effectRuntime";

type Rules = CombatRuneRules["axiomArcanist"];
type DamageClass = "singleTarget" | "area";

// The pinned rune article names the empowered abilities and the damaging ultimate passives.
// The champion records distinguish Nether Grasp's tether from its Null Zone.
const ULTIMATE_OUTPUT: Readonly<Record<string, Readonly<Record<string, DamageClass | "source">>>> = {
  Annie: { R: "area" },
  Blitzcrank: { R: "area", "R-passive": "singleTarget" },
  Graves: { R: "area" },
  Heimerdinger: { RW: "source", RE: "source", APEXBEAM: "area" },
  Karma: {
    RQ: "source", "RQ-impact": "source", "RQ-field": "area",
    RW: "source", "RW-pet": "singleTarget", "RW-end": "singleTarget", RE: "source", "RE-ally": "source",
  },
  Malzahar: { RP: "singleTarget", RPOOL: "area" },
  Twitch: { Rbolt: "area" },
  Udyr: { Q2: "source", W2: "source", E2: "source", R2: "area" },
};

function damageClass(spellEffects: string | undefined): DamageClass | undefined {
  switch (spellEffects?.trim().toLowerCase()) {
    case "spell":
    case "single target":
      return "singleTarget";
    case "aoe":
    case "aoedot":
    case "spellaoe":
    case "area of effect":
      return "area";
  }
}

export function checkedAxiomRules(value: unknown): Rules {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Axiom Arcanist requires reviewed rules");
  const { amplification, areaDamageAmplification, remainingCooldownRatio } = value as Rules;
  if (![amplification, areaDamageAmplification, remainingCooldownRatio].every(ratio => Number.isFinite(ratio) && ratio > 0 && ratio < 1)
    || areaDamageAmplification > amplification) throw new Error("Axiom Arcanist requires valid output and cooldown ratios");
  return { amplification, areaDamageAmplification, remainingCooldownRatio };
}

export function buildAxiomArcanist(input: Pick<CombatRuneRules, "axiomArcanist">): RuneEffectBuild {
  const { amplification, areaDamageAmplification, remainingCooldownRatio } = checkedAxiomRules(input.axiomArcanist);
  const hooks: KitHooks = {
    abilityEffectMultiplier({ source, target, ability, effect }) {
      if (source.petId !== undefined || source.spec.unitClass === "clone") return 1;
      const champion = source.spec.championId ?? source.spec.id;
      const override = ULTIMATE_OUTPUT[champion]?.[ability.key];
      if (override === undefined && hasteTypeFor(source, ability) !== "ultimate") return 1;
      if (effect.type === "heal") {
        const maximumDosage = effect.regeneration && champion === "DrMundo" && ability.key === "R";
        return source.side === target.side && (source !== target || maximumDosage) ? 1 + amplification : 1;
      }
      if (effect.type === "shield") return source.side === target.side ? 1 + amplification : 1;
      if (source.side === target.side) return 1;
      const records = source.spec.sourceSpells;
      const namedSource = effect.label === undefined ? undefined : records?.[effect.label];
      if (namedSource?.kind === "I" && effect.label !== ability.name) return 1;
      const category = override && override !== "source" ? override : damageClass(records?.[ability.name]?.spellEffects);
      return category === "area" ? 1 + areaDamageAmplification : category === "singleTarget" ? 1 + amplification : 1;
    },
    onKill(ctx) {
      const { self, world, victim, tick, killCredit } = ctx;
      if (world.units[self.side] !== self || self.petId !== undefined || self.spec.unitClass === "clone"
        || !killCredit?.victimIsEnemyChampionBody || !("side" in victim) || victim.spec.unitClass === "clone"
        || ((self.spec.championId ?? self.spec.id) === "Sion" && self.spec.form === "Glory in Death")) return;
      let changed = false;
      for (const [key, ready] of Object.entries(self.cooldownReady)) {
        if (!Number.isFinite(ready) || ready <= tick) continue;
        const ability = abilityForCooldown(self, key);
        if (!ability || ability.charges || hasteTypeFor(self, ability) !== "ultimate") continue;
        applyEffect(world, self, self, { type: "refund", ability: key, fraction: remainingCooldownRatio }, { scale: 1 });
        changed ||= self.cooldownReady[key] !== ready;
      }
      for (const [key, stock] of Object.entries(self.charges)) {
        if (!Number.isFinite(stock.nextTick) || stock.nextTick <= tick) continue;
        const ability = self.chargeSources[key] ?? abilityForCooldown(self, key);
        if (!ability?.charges || hasteTypeFor(self, ability) !== "ultimate") continue;
        const cut = Math.round((stock.nextTick - tick) * remainingCooldownRatio);
        stock.nextTick -= cut;
        changed ||= cut > 0;
      }
      if (changed) ctx.log("Axiom Arcanist reduces the current ultimate cooldown");
    },
  };
  return {
    hooks,
    assumptions: [
      "Axiom Arcanist amplifies source-classified ultimate damage and attributed shields or healing of another ally. An unidentified damage class keeps its original amount.",
      "Each credited enemy champion-body kill cuts running ultimate cooldowns or recharge clocks. Intercast lockouts and recast windows retain their native timing.",
      "Maximum Dosage's regeneration is an explicit exception to the ordinary self-heal rule. Standalone pet attacks and untagged kit packets require source-specific modeling.",
    ],
  };
}

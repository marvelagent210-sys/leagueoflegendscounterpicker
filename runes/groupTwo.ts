/**
 * Jack of All Trades, Magical Footwear and Relentless Hunter: the Group 2 runes whose effects act
 * in a duel. Each reads the reviewed numbers of runes/effectRules.ts; Jack of All Trades and
 * Magical Footwear read the fighter's held items, which the duel declares (RuneEquipOptions).
 */
import type { HookContext, KitHooks } from "../engine/sim/spec";
import { combatStatus, setStat } from "../items/runtime";
import type { CombatRuneRules } from "./effectRules";
import type { HeldItem } from "./equipOptions";

const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const positiveInteger = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) > 0;

/** The article's stat names, as the item catalog's shop-stat keys. Attack range and gold generation are on no item. */
export const JACK_STAT_KEYS: Readonly<Record<string, string | null>> = {
  "Attack damage": "ad", "Attack range": null, "Attack speed": "as", "Ability haste": "ah", "Ability power": "ap",
  "Armor": "armor", "Percentage armor penetration": "armpen", "Critical strike chance": "crit",
  "Critical strike damage": "critdamage", "Gold generation": null, "Heal and shield power": "hsp", "Health": "hp",
  "health regeneration|Base health regeneration": "hp5", "Life steal": "lifesteal", "Lethality": "lethality",
  "Flat magic penetration": "mpenflat", "Percentage magic penetration": "mpen", "Magic resistance": "mr", "Mana": "mana",
  "mana regeneration|Base mana regeneration": "mp5", "Flat movement speed": "msflat", "Percentage movement speed": "ms",
  "Omnivamp": "omnivamp", "Tenacity": "tenacity",
};

export function checkedJackRules(value: CombatRuneRules["jackOfAllTrades"]): CombatRuneRules["jackOfAllTrades"] {
  if (!value || ![value.hastePerStack, value.firstAdaptive, value.totalAdaptive, value.adaptiveADRatio, value.adaptiveAPRatio].every((n) => finite(n) && n > 0)
    || !positiveInteger(value.firstStacks) || !positiveInteger(value.secondStacks) || value.firstStacks >= value.secondStacks
    || value.firstAdaptive >= value.totalAdaptive || !Array.isArray(value.eligibleStats) || value.eligibleStats.length === 0
    || value.eligibleStats.some((name) => !(name in JACK_STAT_KEYS)) || !value.effectStats || typeof value.effectStats !== "object"
    || Object.values(value.effectStats).some((names) => !Array.isArray(names) || names.some((name) => !value.eligibleStats.includes(name)))) {
    throw new Error("Jack of All Trades requires positive stack thresholds, adaptive force and haste, and known eligible stat names");
  }
  return { ...value, eligibleStats: [...value.eligibleStats], effectStats: Object.fromEntries(Object.entries(value.effectStats).map(([item, names]) => [item, [...names]])) };
}

/** The Jack stacks a set of held items gives: each eligible stat type on them once, with the article's item-effect stats. */
export function jackStacks(rules: CombatRuneRules["jackOfAllTrades"], items: readonly HeldItem[]): number {
  const types = new Set<string>();
  for (const item of items) {
    for (const [key, value] of Object.entries(item.stats)) if (value > 0) types.add(key);
    for (const name of rules.effectStats[item.name] ?? []) { const key = JACK_STAT_KEYS[name]; if (key) types.add(key); }
  }
  const eligible = new Set(rules.eligibleStats.map((name) => JACK_STAT_KEYS[name]).filter((key): key is string => key !== null));
  return [...types].filter((key) => eligible.has(key)).length;
}

export function buildJackOfAllTrades(
  sourceRules: CombatRuneRules["jackOfAllTrades"],
  items: readonly HeldItem[] | "build" | undefined,
  adaptiveType: "Physical" | "Magic" | undefined,
  reviewed: boolean,
): { hooks?: KitHooks; assumptions: string[] } {
  const rules = checkedJackRules(sourceRules);
  if (items === "build") {
    // The build is equipped after the page: count its items when the fight starts.
    if (adaptiveType !== "Physical" && adaptiveType !== "Magic") throw new Error("Jack of All Trades' adaptive force requires the champion's adaptive type");
    if (!reviewed) throw new Error("Jack of All Trades with a build read at the fight's start requires the adaptive shard's reviewed item pool");
    return {
      assumptions: [
        "Jack of All Trades counts the stat types of the build equipped after the page, read when the fight starts (each item's shop stats and the item-effect stats its article names).",
        "Jack of All Trades' adaptive force compares purchased bonus AD with AP as the adaptive shard does (shard stats excluded; equal amounts follow the champion's adaptive type).",
      ],
      hooks: {
        onStart(ctx: HookContext) {
          const built = buildJackOfAllTrades(sourceRules, ctx.self.spec.heldItems ?? [], adaptiveType, true);
          built.hooks?.onStart?.(ctx);
        },
      },
    };
  }
  if (!items) throw new Error("Jack of All Trades requires the fighter's declared held items (none for a fight without items)");
  const stacks = jackStacks(rules, items);
  const haste = stacks * rules.hastePerStack;
  const adaptive = stacks >= rules.secondStacks ? rules.totalAdaptive : stacks >= rules.firstStacks ? rules.firstAdaptive : 0;
  if (adaptive > 0 && adaptiveType !== "Physical" && adaptiveType !== "Magic") throw new Error("Jack of All Trades' adaptive force requires the champion's adaptive type");
  if (adaptive > 0 && !reviewed) {
    throw new Error("Jack of All Trades' adaptive force with item builds requires a reviewed fixed build, as the adaptive shard does: eligible item-passive stats must be source-qualified");
  }
  const assumptions = [
    `Jack of All Trades counts ${stacks} stat types on the held items' shop stats${items.some((item) => rules.effectStats[item.name]) ? ", with the article's item-effect stats" : ""}: ${haste} ability haste${adaptive ? ` and ${adaptive} adaptive force` : ""}.`,
    "Jack of All Trades counts each item's shop stats and only the item-effect stats its article names (Sterak's Gage's attack damage, Yun Tal Wildarrows' critical strike chance); other effects' stats are not counted.",
    "Jack of All Trades' adaptive force compares purchased bonus AD with AP as the adaptive shard does (shard stats excluded; equal amounts follow the champion's adaptive type). Its stats are statuses, so champion passives that read purchased stats (Kai'Sa's evolutions) exclude them.",
  ];
  if (stacks === 0) return { assumptions };
  return {
    assumptions,
    hooks: {
      onStart(ctx: HookContext) {
        setStat(ctx.self, "rune:jack:haste", "abilityHaste", haste, ctx.tick);
        if (!adaptive) return;
        const bonus = ctx.self.spec.bonus ?? {};
        const ad = (bonus.ad ?? 0) - Number(ctx.self.memory["rune-shards:ad"] ?? 0);
        const ap = (bonus.ap ?? 0) - Number(ctx.self.memory["rune-shards:ap"] ?? 0);
        const physical = ad === ap ? adaptiveType === "Physical" : ad > ap;
        if (physical) setStat(ctx.self, "rune:jack:adaptive", "AD", adaptive * rules.adaptiveADRatio, ctx.tick);
        else setStat(ctx.self, "rune:jack:adaptive", "AP", adaptive * rules.adaptiveAPRatio, ctx.tick);
      },
    },
  };
}

export function checkedFootwearRules(value: CombatRuneRules["magicalFootwear"]): CombatRuneRules["magicalFootwear"] {
  if (!value || !finite(value.bootsMoveSpeed) || value.bootsMoveSpeed <= 0) throw new Error("Magical Footwear requires positive boots movement speed");
  return { ...value };
}

export function buildMagicalFootwear(sourceRules: CombatRuneRules["magicalFootwear"], items: readonly HeldItem[] | "build" | undefined): { hooks?: KitHooks; assumptions: string[] } {
  const rules = checkedFootwearRules(sourceRules);
  if (items === "build") {
    return {
      assumptions: [`Magical Footwear's boots grant ${rules.bootsMoveSpeed} more bonus movement speed when the build equipped after the page holds boots, read when the fight starts; without boots it does nothing.`],
      hooks: { onStart: (ctx: HookContext) => buildMagicalFootwear(sourceRules, ctx.self.spec.heldItems ?? []).hooks?.onStart?.(ctx) },
    };
  }
  if (!items) throw new Error("Magical Footwear requires the fighter's declared held items (none for a fight without items)");
  const boots = items.some((item) => item.kind === "boots");
  const assumptions = [
    boots
      ? `Magical Footwear's boots grant ${rules.bootsMoveSpeed} more bonus movement speed; the duel's tier-2 boots are held as if bought after the free Slightly Magical Boots.`
      : "Magical Footwear does nothing without boots: its free boots arrive at 12 minutes, a matter of time and gold that a duel's fixed build has already settled.",
  ];
  if (!boots) return { assumptions };
  return { assumptions, hooks: { onStart: (ctx: HookContext) => setStat(ctx.self, "rune:magical-footwear", "moveSpeedFlat", rules.bootsMoveSpeed, ctx.tick) } };
}

export function checkedHunterRules(value: CombatRuneRules["relentlessHunter"]): CombatRuneRules["relentlessHunter"] {
  if (!value || !finite(value.moveSpeedPerStack) || value.moveSpeedPerStack <= 0 || !positiveInteger(value.maxStacks)
    || !finite(value.outOfCombatSeconds) || value.outOfCombatSeconds <= 0) {
    throw new Error("Relentless Hunter requires positive speed per stack, stack cap and out-of-combat time");
  }
  return { ...value };
}

/** Bounty Hunter stacks before the duel: 0 through the rune's cap, the cap by default. */
export function checkedBountyStacks(value: unknown, rules: CombatRuneRules["relentlessHunter"]): number {
  if (value === undefined) return rules.maxStacks;
  if (!Number.isSafeInteger(value) || (value as number) < 0 || (value as number) > rules.maxStacks) {
    throw new Error(`Relentless Hunter's bountyHunterStacks must be a whole number from 0 to ${rules.maxStacks}`);
  }
  return value as number;
}

export function buildRelentlessHunter(sourceRules: CombatRuneRules["relentlessHunter"], declared: unknown): { hooks?: KitHooks; assumptions: string[] } {
  const rules = checkedHunterRules(sourceRules);
  const stacks = checkedBountyStacks(declared, rules);
  const speed = stacks * rules.moveSpeedPerStack;
  const assumptions = [
    `Relentless Hunter holds ${stacks} Bounty Hunter stacks from takedowns before the duel${declared === undefined ? " (the default, its cap)" : ""}: ${speed} bonus movement speed while out of combat.`,
    `Relentless Hunter's speed holds from the start, as the fighters come in having been out of combat at least ${rules.outOfCombatSeconds} seconds, and returns after ${rules.outOfCombatSeconds} seconds without dealing or taking damage or crowd control.`,
  ];
  if (speed === 0) return { assumptions };
  const combat = combatStatus(rules.outOfCombatSeconds);
  return {
    assumptions,
    hooks: {
      ...combat.hooks,
      onTick: (ctx: HookContext) => setStat(ctx.self, "rune:relentless-hunter", "moveSpeedFlat", combat.inCombat(ctx.self, ctx.tick) ? 0 : speed, ctx.tick),
    },
  };
}

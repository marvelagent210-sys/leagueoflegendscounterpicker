/**
 * Runs the duel simulator on two champions at level 20 and prints each scenario's result,
 * the stat budget each side bought, and optionally a fight's timeline.
 *
 * Champions with a kit (kits/champions/) fight with their abilities; others with their
 * level-20 base stats and basic attacks only.
 *
 * With --items or --enemy-items, the sides hold item builds (items/) instead of the stat
 * budget: names separated by commas, checked against the build rules (pipeline/items/rules.ts).
 * Tear items are fully stacked unless --unstacked; --item-option "Heartsteel.stacked=600"
 * changes an item's option.
 *
 * With --search, the build search (pipeline/items/search.ts) finds both sides' builds first:
 * each side's route builds, their fights, and the builds each side takes; then the loadout
 * search (pipeline/loadouts/search.ts) finds their summoner spells, printing its
 * screens. --format picks six items (sixItems, the default) or five items and boots
 * (fiveItemsWithBoots).
 *
 * --spells and --enemy-spells give the sides summoner spells (summoners/), two at most, with
 * item builds or without any items (not with the stat budget): "Flash, Ignite".
 *
 * Usage: npm run duel -- <your champion> <enemy> [--gold 15000] [--log <scenario>] [--sweep] [--dataset 16.20]
 *        npm run duel -- <your champion> <enemy> --items "<item>, ..." --enemy-items "<item>, ..." [--unstacked] [--item-option <item>.<option>=<value>] [--log <scenario>]
 *        npm run duel -- <your champion> <enemy> --search [--format sixItems | fiveItemsWithBoots] [--unstacked] [--log <scenario>]
 *        npm run duel -- <your champion> <enemy> [--items "<item>, ..."] --spells "<spell>, <spell>" [--enemy-spells "<spell>, <spell>"]
 *        npm run duel -- <your champion> <enemy> --shards 5005,5001,5001 --enemy-shards 5008,5008,5011
 *        npm run duel -- <your champion> <enemy> --combat-runes 8014,8444 --enemy-combat-runes 8299
 *        npm run duel -- <your champion> <enemy> --combat-runes 9104,8299 --legend-points 950 --enemy-combat-runes 9104 --enemy-legend-points 0
 *        npm run duel -- <your champion> <enemy> --combat-runes 8021 --energized-charges 100 --enemy-combat-runes 8021 --enemy-energized-charges 0
 *        npm run duel -- <your champion> <enemy> --combat-runes 8451 --overgrowth-deaths 120 --enemy-combat-runes 8451 --enemy-overgrowth-deaths 119
 *        npm run duel -- <your champion> <enemy> --combat-runes 8010,8304,8316 --enemy-combat-runes 8105,8139 --enemy-bounty-stacks 3
 */
import { BUDGET_STATS, DEFAULT_BUDGET, type StatPrices, allocateBoth } from "../../engine/budget";
import { matchupSpecs } from "../../items/equip";
import { SCENARIOS, type ScenarioId, runScenarios } from "../../engine/sim/scenarios";
import type { FightOutcome } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { bestMatchup } from "../../engine/sim/matchup";
import { type BuildOptions, type LoadoutFighter, equipBuild, equipOptions, findItem, loadItemCatalog, loadSpellCatalog } from "../itemData";
import type { SpellCatalog } from "../summoners/records";
import type { ItemCatalog } from "../items/records";
import { BUILD_FORMATS, type BuildFormat, buildProblems } from "../items/rules";
import { names as buildNames, profileOf, searchMatchup } from "../items/search";
import { loadFighter, loadVariants } from "../kitData";
import { findChampion, loadSimData } from "../simData";
import path from "node:path";
import { datasetDir } from "../config";
import { loadRuneCatalog } from "../runes/catalog";
import { loadShardRules } from "../runes/shardRules";
import { shardOption } from "../runes/shardOptions";
import { reviewAdaptiveItemBuild, type AdaptiveItemEligibility } from "../runes/itemEligibility";
import { HELD_ITEM_RUNE_IDS, PURCHASED_ADAPTIVE_RUNE_IDS } from "../../runes/buildReading";
import { storedRuneState } from "../../runes/pageState";
import { loadStoredPages, pageRunes } from "../runes/pageSearch";
import { equipShards, type ShardSelection } from "../../runes/shards";
import { equipRuneEffects, runeMatchupSpecs, type EquippedRuneEffects, type RuneEquipOptions } from "../../runes/effects";
import { loadCombatRuneRules } from "../runes/effects";
import { biscuitsOption, riverOption, ultimateHunterOption, combatRuneOption, darkHarvestSoulsOption, energizedChargesOption, legendPointsOption, manaflowHistoryOption, matchSecondsOption, overgrowthDeathsOption } from "../runes/effectOptions";
import { usesMatchClock } from "../../runes/equipOptions";

function option(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

function percent(value: number): string {
  return `${Math.round(value * 100)}%`;
}

function signed(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}`;
}

function outcomeLine(outcome: FightOutcome): string {
  const parts = [`you win ${percent(outcome.win[0])}`, `enemy wins ${percent(outcome.win[1])}`];
  if (outcome.draw > 0.005) parts.push(`draw ${percent(outcome.draw)}`);
  if (outcome.timeout > 0.005) parts.push(`timeout ${percent(outcome.timeout)}`);
  if (outcome.escaped > 0.005) parts.push(`escaped ${percent(outcome.escaped)}`);
  if (outcome.disengaged > 0.005) parts.push(`disengaged ${percent(outcome.disengaged)}`);
  parts.push(`health left ${percent(outcome.hp[0])} vs ${percent(outcome.hp[1])}`, `${outcome.seconds.toFixed(1)} s`);
  if (outcome.branches > 1) parts.push(`${outcome.branches} branches`);
  return parts.join(", ");
}

/** The item names of a --items list, checked against the build rules. */
function itemList(text: string | undefined, catalog: ItemCatalog, who: string): string[] {
  if (text === undefined) return [];
  const names = text.split(",").map((name) => name.trim()).filter(Boolean);
  const problems = buildProblems(names.map((name) => findItem(catalog, name)));
  if (problems.length > 0) throw new Error(`${who}'s build breaks the build rules: ${problems.join("; ")}`);
  return names;
}

/** Option overrides from --item-option "<item>.<option>=<value>" flags. */
function itemOptions(args: string[], catalog: ItemCatalog): Record<string, Record<string, number>> {
  const options: Record<string, Record<string, number>> = {};
  args.forEach((arg, i) => {
    if (arg !== "--item-option") return;
    const match = /^(.+)\.(\w+)=(-?[\d.]+)$/.exec(args[i + 1] ?? "");
    if (!match) throw new Error(`--item-option takes <item>.<option>=<value>, not "${args[i + 1] ?? ""}"`);
    const item = findItem(catalog, match[1]!).name;
    options[item] = { ...options[item], [match[2]!]: Number(match[3]) };
  });
  return options;
}

/** The summoner spell names of a --spells list. */
function spellList(text: string | undefined): string[] {
  return text === undefined ? [] : text.split(",").map((name) => name.trim()).filter(Boolean);
}

function describeBuild(name: string, fighter: LoadoutFighter): string[] {
  const gold = fighter.items.reduce((sum, record) => sum + record.gold, 0);
  // A full build names its format: six items, or five items and boots.
  const boots = fighter.items.filter((record) => record.kind === "boots").length;
  const format = Object.values(BUILD_FORMATS).find((f) => f.boots === boots && f.finished === fighter.items.length - boots);
  const spells = fighter.spells?.spells.map((record) => record.name) ?? [];
  const lines = [`${name} holds ${fighter.items.map((record) => record.name).join(", ") || "no items"} (${format ? `${format.label}, ` : ""}${gold.toLocaleString("en-US")} gold)${spells.length > 0 ? `, with ${spells.join(" and ")}` : ""}`];
  const left = [
    ...fighter.coverage.flatMap((entry) => entry.unmodeled.map((text) => `${entry.item}: ${text}`)),
    ...(fighter.spells?.coverage ?? []).flatMap((entry) => entry.unmodeled.map((text) => `${entry.spell}: ${text}`)),
  ];
  if (left.length > 0) lines.push(...left.map((text) => `  not modeled: ${text}`));
  return lines;
}

function equip(you: FighterSpec, enemy: FighterSpec, gold: number, prices: StatPrices): [FighterSpec, FighterSpec, string[]] {
  const [a, b] = allocateBoth(you, enemy, gold, prices);
  const describe = (spent: Record<string, number>) =>
    BUDGET_STATS.filter((stat) => (spent[stat] ?? 0) > 0)
      .map((stat) => `${stat} ${Math.round(spent[stat] ?? 0)}`)
      .join(", ") || "nothing";
  return [{ ...you, bonus: a.bonus }, { ...enemy, bonus: b.bonus }, [describe(a.spent), describe(b.spent)]];
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const valued = new Set(["--gold", "--log", "--dataset", "--items", "--enemy-items", "--item-option", "--format", "--spells", "--enemy-spells", "--shards", "--enemy-shards", "--combat-runes", "--enemy-combat-runes", "--legend-points", "--enemy-legend-points", "--energized-charges", "--enemy-energized-charges", "--overgrowth-deaths", "--enemy-overgrowth-deaths", "--match-seconds", "--ultimate-bounties", "--enemy-ultimate-bounties", "--biscuits", "--enemy-biscuits", "--river", "--manaflow-history", "--enemy-manaflow-history", "--dark-harvest-souls", "--enemy-dark-harvest-souls", "--bounty-stacks", "--enemy-bounty-stacks"]);
  const switches = new Set(["--search", "--unstacked", "--sweep", "--page", "--enemy-page"]);
  for (let index = 0; index < args.length; index++) {
    const arg = args[index]!;
    if (!arg.startsWith("--")) continue;
    if (valued.has(arg)) {
      const next = args[index + 1];
      if (next === undefined || next.startsWith("--")) throw new Error(`${arg} requires a value`);
      index++;
    } else if (!switches.has(arg)) throw new Error(`Unknown option ${arg}`);
  }
  const names = args.filter((arg, i) => !arg.startsWith("--") && !valued.has(args[i - 1] ?? ""));
  if (names.length !== 2) throw new Error('Usage: npm run duel -- <your champion> <enemy> [--gold 15000 | --items "<item>, ..." --enemy-items "<item>, ..."] [--log <scenario>] [--sweep]');
  const data = await loadSimData(option(args, "--dataset"));
  const you = findChampion(data.champions, names[0] as string);
  const enemy = findChampion(data.champions, names[1] as string);
  const gold = Number(option(args, "--gold") ?? DEFAULT_BUDGET);
  if (!Number.isFinite(gold) || gold < 0) throw new Error("--gold must be a number of gold, 0 or more");
  const logScenario = option(args, "--log") as ScenarioId | undefined;
  if (logScenario && !SCENARIOS.includes(logScenario)) throw new Error(`--log takes one of: ${SCENARIOS.join(", ")}`);

  const search = args.includes("--search");
  if (search && (args.includes("--items") || args.includes("--enemy-items"))) throw new Error("--search finds the builds; it doesn't go with --items or --enemy-items");
  const withSpells = args.includes("--spells") || args.includes("--enemy-spells");
  if (search && withSpells) throw new Error("--search finds the summoner spells too; it doesn't go with --spells or --enemy-spells");
  const withItemSelection = search || args.includes("--items") || args.includes("--enemy-items");
  const withItems = withItemSelection || withSpells;
  // A side's stored rune page (data/<dataset>/rune-pages.json), with the stored game state.
  const pagesFile = args.includes("--page") || args.includes("--enemy-page") ? await loadStoredPages(data.dataset) : undefined;
  const storedPage = (flag: "--page" | "--enemy-page", champion: typeof you, runesFlag: string, shardsFlag: string) => {
    if (!args.includes(flag)) return undefined;
    if (args.includes(runesFlag) || args.includes(shardsFlag)) throw new Error(`${flag} plays the stored page; it doesn't go with ${runesFlag} or ${shardsFlag}`);
    const entry = pagesFile!.pages[champion.id];
    if (!entry) throw new Error(`No stored rune page for ${champion.name}`);
    return entry.page;
  };
  const myPage = storedPage("--page", you, "--combat-runes", "--shards");
  const enemyPage = storedPage("--enemy-page", enemy, "--enemy-combat-runes", "--enemy-shards");
  const hasShards = args.includes("--shards") || args.includes("--enemy-shards") || pagesFile !== undefined;
  const hasRuneEffects = args.includes("--combat-runes") || args.includes("--enemy-combat-runes") || pagesFile !== undefined;
  if (hasShards && search) throw new Error("Stat shards are not supported by --search yet; use the plain-stat budget or fixed item builds");
  const runeCatalog = hasShards || hasRuneEffects ? await loadRuneCatalog(path.join(datasetDir(data.dataset), "rune-sources")) : undefined;
  if (runeCatalog && runeCatalog.dataset !== data.dataset) throw new Error("Rune shard sources do not match the requested dataset");
  const shardRules = hasShards && runeCatalog ? await loadShardRules(data.dataset, runeCatalog) : undefined;
  const combatRules = hasRuneEffects && runeCatalog ? await loadCombatRuneRules(data.dataset, runeCatalog) : undefined;
  const myRunes = myPage ? pageRunes(myPage) : runeCatalog ? combatRuneOption(args, "--combat-runes", runeCatalog) : undefined;
  const enemyRunes = enemyPage ? pageRunes(enemyPage) : runeCatalog ? combatRuneOption(args, "--enemy-combat-runes", runeCatalog) : undefined;
  // The history flags are for explicit selections; a stored page takes the stored state.
  const myFlagRunes = myPage ? undefined : myRunes, enemyFlagRunes = enemyPage ? undefined : enemyRunes;
  // A searched build is found with the runes equipped, so runes that read the build itself wait for it.
  const buildReading = [...new Set([...(myRunes ?? []), ...(enemyRunes ?? [])])].filter((id) => PURCHASED_ADAPTIVE_RUNE_IDS.includes(id) || HELD_ITEM_RUNE_IDS.includes(id));
  if (search && buildReading.length > 0) {
    throw new Error(`--search doesn't support ${buildReading.map((id) => `${runeCatalog!.runes.find((rune) => rune.id === id)!.name} (${id})`).join(", ")} yet: they read the build being searched; use fixed --items builds`);
  }
  const myLegendPoints = legendPointsOption(args, "--legend-points", myFlagRunes);
  const enemyLegendPoints = legendPointsOption(args, "--enemy-legend-points", enemyFlagRunes);
  const myEnergizedCharges = energizedChargesOption(args, "--energized-charges", myFlagRunes);
  const enemyEnergizedCharges = energizedChargesOption(args, "--enemy-energized-charges", enemyFlagRunes);
  const myOvergrowthDeaths = overgrowthDeathsOption(args, "--overgrowth-deaths", myFlagRunes);
  const enemyOvergrowthDeaths = overgrowthDeathsOption(args, "--enemy-overgrowth-deaths", enemyFlagRunes);
  // Relentless Hunter's Bounty Hunter stacks before the duel (5 by default).
  const bountyStacks = (flag: string, runes: number[] | undefined): number | undefined => {
    const value = option(args, flag);
    if (value === undefined) return undefined;
    if (!runes?.includes(8105)) throw new Error(`${flag} requires selecting Relentless Hunter (8105) for that side`);
    if (!/^\d+$/.test(value)) throw new Error(`${flag} takes a whole number of stacks`);
    return Number(value);
  };
  const matchSeconds = matchSecondsOption(args, [myFlagRunes, enemyFlagRunes]);
  const myManaflowHistory = manaflowHistoryOption(args, "--manaflow-history", myFlagRunes);
  const enemyManaflowHistory = manaflowHistoryOption(args, "--enemy-manaflow-history", enemyFlagRunes);
  const myDarkHarvestSouls = darkHarvestSoulsOption(args, "--dark-harvest-souls", myFlagRunes);
  const enemyDarkHarvestSouls = darkHarvestSoulsOption(args, "--enemy-dark-harvest-souls", enemyFlagRunes);
  const myUltimateHunter = ultimateHunterOption(args, "--ultimate-bounties", myFlagRunes);
  const enemyUltimateHunter = ultimateHunterOption(args, "--enemy-ultimate-bounties", enemyFlagRunes);
  const myBiscuits = biscuitsOption(args, "--biscuits", myFlagRunes);
  const enemyBiscuits = biscuitsOption(args, "--enemy-biscuits", enemyFlagRunes);
  const river = riverOption(args, [myFlagRunes, enemyFlagRunes]);
  const myRuneOptions: RuneEquipOptions = myPage && combatRules ? storedRuneState(combatRules, myRunes!, you.resource) : { legendPoints: myLegendPoints, energizedCharges: myEnergizedCharges, overgrowthDeaths: myOvergrowthDeaths,
    matchSeconds: usesMatchClock(myRunes) ? matchSeconds : undefined,
    manaflowHistory: myManaflowHistory, darkHarvestSouls: myDarkHarvestSouls,
    bountyHunterStacks: bountyStacks("--bounty-stacks", myFlagRunes), ultimateHunter: myUltimateHunter, biscuits: myBiscuits, waterwalkingRiver: myRunes?.includes(8232) ? river : undefined };
  const enemyRuneOptions: RuneEquipOptions = enemyPage && combatRules ? storedRuneState(combatRules, enemyRunes!, enemy.resource) : { legendPoints: enemyLegendPoints, energizedCharges: enemyEnergizedCharges, overgrowthDeaths: enemyOvergrowthDeaths,
    matchSeconds: usesMatchClock(enemyRunes) ? matchSeconds : undefined,
    manaflowHistory: enemyManaflowHistory, darkHarvestSouls: enemyDarkHarvestSouls,
    bountyHunterStacks: bountyStacks("--enemy-bounty-stacks", enemyFlagRunes), ultimateHunter: enemyUltimateHunter, biscuits: enemyBiscuits, waterwalkingRiver: enemyRunes?.includes(8232) ? river : undefined };
  const myShards = myPage ? myPage.shards : runeCatalog ? shardOption(args, "--shards", runeCatalog) : undefined;
  const enemyShards = enemyPage ? enemyPage.shards : runeCatalog ? shardOption(args, "--enemy-shards", runeCatalog) : undefined;
  if (withItems) for (const flag of ["--sweep", "--gold"]) if (args.includes(flag)) throw new Error(`${flag} is for the stat budget; it doesn't go with item builds or summoner spells`);
  const catalog = withItems ? await loadItemCatalog(data.dataset) : undefined;
  const spellCatalog: SpellCatalog | undefined = withSpells || search ? await loadSpellCatalog(data.dataset) : undefined;
  const build = catalog ? { options: itemOptions(args, catalog), stacked: !args.includes("--unstacked") } : {};
  // Each side's build options: the shared item options, and its own summoner spells.
  const sideBuild = (spellFlag: "--spells" | "--enemy-spells"): BuildOptions => ({
    ...build,
    ...(spellCatalog && args.includes(spellFlag) ? { spells: { names: spellList(option(args, spellFlag)), catalog: spellCatalog } } : {}),
  });
  let [myBuild, theirBuild] = [sideBuild("--spells"), sideBuild("--enemy-spells")];
  let myItems = catalog ? itemList(option(args, "--items"), catalog, you.name) : [];
  let theirItems = catalog ? itemList(option(args, "--enemy-items"), catalog, enemy.name) : [];
  const [myEligibility, theirEligibility] = await Promise.all([
    catalog && myShards?.includes(5008) ? reviewAdaptiveItemBuild(catalog, myItems, { stacked: build.stacked }) : undefined,
    catalog && enemyShards?.includes(5008) ? reviewAdaptiveItemBuild(catalog, theirItems, { stacked: build.stacked }) : undefined,
  ]);
  // Jack of All Trades and Magical Footwear read the held items (Tears as their stacked forms);
  // a plain-stat duel holds none. The purchased-stat adaptive runes take the adaptive shard's
  // reviewed fixed build, as passive AD or AP of a few items is not among the purchases.
  const held = (names: string[]) => catalog
    ? names.map((name) => { const record = findItem(catalog, name); return build.stacked && record.transformsInto ? findItem(catalog, record.transformsInto) : record; })
    : [];
  const runeNames = (ids: readonly number[]) => ids.map((id) => runeCatalog!.runes.find((rune) => rune.id === id)!.name).join(", ");
  for (const [runes, items, options, eligibility, adaptiveType] of [
    [myRunes, myItems, myRuneOptions, myEligibility, you.adaptiveType],
    [enemyRunes, theirItems, enemyRuneOptions, theirEligibility, enemy.adaptiveType],
  ] as const) {
    if (!runes) continue;
    if (runes.some((id) => HELD_ITEM_RUNE_IDS.includes(id))) options.heldItems = held(items);
    const purchased = runes.filter((id) => PURCHASED_ADAPTIVE_RUNE_IDS.includes(id));
    if (purchased.length === 0 || !catalog) continue;
    try {
      if (!eligibility) await reviewAdaptiveItemBuild(catalog, items, { stacked: build.stacked });
    } catch (error) {
      throw new Error(`${runeNames(purchased)} compare purchased AD with AP: ${(error as Error).message}`);
    }
    options.adaptiveType = adaptiveType;
    options.reviewedAdaptiveBuild = true;
  }
  const shardAssumptions = new Set<string>();
  const runeAssumptions = new Set<string>();
  const withRuneEffects = (spec: FighterSpec, selection: number[] | undefined, options: RuneEquipOptions): EquippedRuneEffects => {
    if (!selection || !runeCatalog || !combatRules) return { spec, selection: [], enemyHooks: [], evidence: [], assumptions: [] };
    const equipped = equipRuneEffects(spec, selection, runeCatalog, combatRules, options);
    for (const assumption of equipped.assumptions) runeAssumptions.add(assumption);
    return equipped;
  };
  const withShards = (spec: FighterSpec, selection: ShardSelection | undefined, adaptiveType: "Physical" | "Magic", adaptiveItemEligibility?: AdaptiveItemEligibility) => {
    if (!selection || !runeCatalog || !shardRules) return spec;
    const equipped = equipShards(spec, selection, runeCatalog, shardRules, { adaptiveType, withItems, adaptiveItemEligibility });
    for (const assumption of equipped.assumptions) shardAssumptions.add(assumption);
    return equipped.spec;
  };

  const mine = await loadFighter(data.dataset, you);
  const theirs = await loadFighter(data.dataset, enemy);
  const mineRunes = withRuneEffects(withShards(mine.spec, myShards, you.adaptiveType, myEligibility), myRunes, myRuneOptions);
  const theirRunes = withRuneEffects(withShards(theirs.spec, enemyShards, enemy.adaptiveType, theirEligibility), enemyRunes, enemyRuneOptions);
  [mine.spec, theirs.spec] = runeMatchupSpecs(mineRunes, theirRunes);
  const describe = (name: string, kit: unknown) => (kit ? `${name} (kit)` : `${name} (base stats and basic attacks only: no kit yet)`);
  console.log(`${describe(you.name, mine.kit)} vs ${describe(enemy.name, theirs.kit)}, level 20, patch ${data.patch}`);
  // A kit with a choice to make (Udyr's rank split, Heimerdinger's upgrade) plays the option set best for it here.
  const myVariants = (await loadVariants(data.dataset, you)).map((variant) => ({ ...variant, spec: runeMatchupSpecs(
    withRuneEffects(withShards(variant.spec, myShards, you.adaptiveType, myEligibility), myRunes, myRuneOptions), theirRunes,
  )[0] }));
  const theirVariants = (await loadVariants(data.dataset, enemy)).map((variant) => ({ ...variant, spec: runeMatchupSpecs(
    mineRunes, withRuneEffects(withShards(variant.spec, enemyShards, enemy.adaptiveType, theirEligibility), enemyRunes, enemyRuneOptions),
  )[1] }));
  if (hasShards && runeCatalog) {
    for (const [name, selection] of [[you.name, myShards], [enemy.name, enemyShards]] as const) {
      if (selection) console.log(`${name} stat shards: ${selection.map((id) => `${runeCatalog.shards.find((shard) => shard.id === id)!.name} (${id})`).join(", ")}`);
    }
    console.log(hasRuneEffects ? "Selected stat shards accompany the explicit partial combat-rune selection." : "Stat-shard effects only; full rune-page effects are not enabled.");
    for (const assumption of shardAssumptions) console.log(`  ${assumption}`);
    console.log("");
  }
  if (hasRuneEffects && runeCatalog) {
    for (const [name, selection] of [[you.name, mineRunes.selection], [enemy.name, theirRunes.selection]] as const) {
      if (selection.length > 0) console.log(`${name} combat runes (partial selection): ${selection.map((id) => `${runeCatalog.runes.find((rune) => rune.id === id)!.name} (${id})`).join(", ")}`);
    }
    if (matchSeconds !== undefined) console.log(`Starting match time ${matchSeconds} seconds`);
    if (myManaflowHistory) console.log(`${you.name} starts Manaflow Band with ${myManaflowHistory.stacks} stacks and ${myManaflowHistory.timerSeconds} seconds on its timer`);
    if (enemyManaflowHistory) console.log(`${enemy.name} starts Manaflow Band with ${enemyManaflowHistory.stacks} stacks and ${enemyManaflowHistory.timerSeconds} seconds on its timer`);
    if (combatRules) {
      for (const [name, points, selection] of [[you.name, myLegendPoints, myRunes], [enemy.name, enemyLegendPoints, enemyRunes]] as const) {
        if (points === undefined) continue;
        const bloodline = selection?.includes(9103), haste = selection?.includes(9105);
        const rule = bloodline ? combatRules.legendBloodline : haste ? combatRules.legendHaste : combatRules.legendAlacrity;
        const effective = Math.min(points, rule.maxStacks * rule.pointsPerStack);
        const stacks = Math.floor(effective / rule.pointsPerStack);
        const benefit = bloodline
          ? `${Number(((combatRules.legendBloodline.baseLifeSteal + stacks * combatRules.legendBloodline.lifeStealPerStack) * 100).toFixed(3))}% life steal, ${stacks === rule.maxStacks ? combatRules.legendBloodline.bonusHealth : 0} bonus health before champion conversions`
          : haste
          ? `${Number((combatRules.legendHaste.baseHaste + stacks * combatRules.legendHaste.hastePerStack).toFixed(3))} basic ability haste`
          : `${Number(((combatRules.legendAlacrity.baseAttackSpeed + stacks * combatRules.legendAlacrity.attackSpeedPerStack) * 100).toFixed(3))}% bonus attack speed`;
        console.log(`${name} Legend points: ${points}${points !== effective ? ` (effective ${effective}, capped)` : ""}; ${stacks} stacks, ${benefit}`);
      }
    }
    for (const [name, charges] of [[you.name, myEnergizedCharges], [enemy.name, enemyEnergizedCharges]] as const) {
      if (charges !== undefined) console.log(`${name} Energized starting charges: ${charges} / 100`);
    }
    for (const [name, deaths] of [[you.name, myOvergrowthDeaths], [enemy.name, enemyOvergrowthDeaths]] as const) {
      if (deaths !== undefined) console.log(`${name} Overgrowth starting count: ${deaths} qualifying deaths`);
    }
    console.log("Only the explicit partial selection is equipped; a complete rune page is not implied.");
    for (const assumption of runeAssumptions) console.log(`  ${assumption}`);
    console.log("");
  }
  if (search && catalog) {
    const format = (option(args, "--format") ?? "sixItems") as BuildFormat;
    if (!(format in BUILD_FORMATS)) throw new Error(`--format takes one of: ${Object.keys(BUILD_FORMATS).join(", ")}`);
    const found = searchMatchup(mine.spec, theirs.spec, catalog, equipOptions(catalog, build.options), data.prices, { format, stacked: build.stacked, loadouts: { spells: spellCatalog! } });
    console.log(`Build search (${BUILD_FORMATS[format].label}): ${found.seconds.calibration.toFixed(1)} s calibrating, ${found.seconds.search.toFixed(1)} s searching (${found.rounds} rounds), ${found.seconds.fights.toFixed(1)} s of fights between the routes`);
    found.calibrations?.forEach((c, side) => {
      const share = (x: number) => `${Math.round(x * 100)}%`;
      console.log(`  ${side === 0 ? you.name : enemy.name}'s fights against the estimate's counts: damage ${share(c.damage)}, attacks ${share(c.attacks)}, casts ${share(c.casts)}`);
    });
    found.routes.forEach((routes, side) => {
      console.log(`${side === 0 ? you.name : enemy.name}'s routes (quick estimate against the other's best):`);
      routes.forEach((route, i) => console.log(`  ${i + 1}. ${profileOf(route.items)}: ${buildNames(route).join(", ")} (${route.value.toFixed(3)})`));
    });
    console.log(`Screen scores for ${you.name}, the all-in scenarios with one branch each (rows: ${you.name}'s routes; columns: ${enemy.name}'s):`);
    for (const line of found.scores) console.log(`  ${line.map((score) => signed(score)).join("  ")}`);
    console.log(`Each side takes the route whose worst result is best: ${you.name} ${found.chosen[0] + 1}, ${enemy.name} ${found.chosen[1] + 1}.`);
    found.swapped.forEach((item, side) => { if (item) console.log(`${side === 0 ? you.name : enemy.name} takes ${item} in place of an item, as a fight says it does better.`); });
    myItems = buildNames(found.builds[0]);
    theirItems = buildNames(found.builds[1]);
    const searched = found.loadouts!;
    console.log(`Loadout search: ${searched.seconds.toFixed(1)} s, ${searched.fights} screens (the all-in scenarios with one branch each, each fight's health margin added):`);
    searched.screens.forEach((rounds, side) =>
      rounds.forEach((round, r) => {
        const listed = (entries: Array<{ candidate: string; score: number }>) => [...entries].sort((x, y) => y.score - x.score).map((entry) => `${entry.candidate} ${signed(entry.score)}`).join(", ");
        console.log(`  ${side === 0 ? you.name : enemy.name}, round ${r + 1}: second spells ${listed(round)}`);
      }),
    );
    searched.loadouts.forEach((loadout, side) => console.log(`  ${side === 0 ? you.name : enemy.name} takes ${loadout.spells.join(" and ")}`));
    console.log(`Every scenario played with the builds and spells: ${signed(found.score)}.\n`);
    const holding = (side: 0 | 1, own: BuildOptions): BuildOptions => ({ ...own, spells: { names: searched.loadouts[side].spells, catalog: spellCatalog! } });
    [myBuild, theirBuild] = [holding(0, myBuild), holding(1, theirBuild)];
  }
  if (catalog && (myVariants.length > 1 || theirVariants.length > 1)) {
    // As bestMatchup chooses, with the builds instead of the stat budget: your best worst case, and the enemy's.
    const scores = myVariants.map((x) => theirVariants.map((y) => runScenarios(...matchupSpecs(equipBuild(x.spec, myItems, catalog, myBuild), equipBuild(y.spec, theirItems, catalog, theirBuild))).score));
    const row = scores.reduce((best, line, i) => (Math.min(...line) > Math.min(...scores[best]!) + 1e-12 ? i : best), 0);
    const column = theirVariants.reduce((best, _, j) => (Math.max(...scores.map((line) => line[j]!)) < Math.max(...scores.map((line) => line[best]!)) - 1e-12 ? j : best), 0);
    mine.spec = myVariants[row]!.spec;
    theirs.spec = theirVariants[column]!.spec;
    for (const [side, variants, at] of [[you.name, myVariants, row], [enemy.name, theirVariants, column]] as const) {
      const options = variants[at]?.options;
      if (variants.length > 1 && options) console.log(`${side} plays ${Object.entries(options).map(([key, value]) => `${key} ${value}`).join(", ")}: the best of ${variants.length} option sets here`);
    }
  } else if (myVariants.length > 1 || theirVariants.length > 1) {
    const best = bestMatchup(myVariants, theirVariants, gold, data.prices);
    for (const { side, options } of best.variants ?? []) {
      const sideVariants = side === 0 ? myVariants : theirVariants;
      const chosen = sideVariants.find((v) => v.options === options);
      if (!chosen) continue;
      if (side === 0) mine.spec = chosen.spec;
      else theirs.spec = chosen.spec;
      const named = Object.entries(options)
        .map(([key, value]) => `${key} ${value}`)
        .join(", ");
      console.log(`${side === 0 ? you.name : enemy.name} plays ${named}: the best of ${sideVariants.length} option sets here`);
    }
  }
  let a: FighterSpec;
  let b: FighterSpec;
  if (catalog) {
    const yours = equipBuild(mine.spec, myItems, catalog, myBuild);
    const theirsEquipped = equipBuild(theirs.spec, theirItems, catalog, theirBuild);
    for (const line of [...describeBuild(you.name, yours), ...describeBuild(enemy.name, theirsEquipped)]) console.log(line);
    const assumptions = [...new Set([...yours.assumptions, ...theirsEquipped.assumptions])];
    if (assumptions.length > 0) console.log(["Item assumptions:", ...assumptions.map((text) => `  ${text}`)].join("\n"));
    const spellAssumptions = [...new Set([...(yours.spells?.assumptions ?? []), ...(theirsEquipped.spells?.assumptions ?? [])])];
    if (spellAssumptions.length > 0) console.log(["Summoner spell assumptions:", ...spellAssumptions.map((text) => `  ${text}`)].join("\n"));
    console.log("");
    [a, b] = matchupSpecs(yours, theirsEquipped);
  } else {
    const [x, y, bought] = equip(mine.spec, theirs.spec, gold, data.prices);
    console.log(`Stat budget ${gold} gold: ${you.name} buys ${bought[0]}; ${enemy.name} buys ${bought[1]}\n`);
    [a, b] = [x, y];
  }

  const result = runScenarios(a, b, { settings: { log: Boolean(logScenario) } });
  for (const scenario of result.scenarios) {
    const score = scenario.score === undefined ? "  n/a" : signed(scenario.score);
    console.log(`${score}  ${scenario.id} (${scenario.note})`);
    for (const outcome of scenario.outcomes) console.log(`        ${outcomeLine(outcome)}`);
  }
  console.log(`\nCounter score for ${you.name}: ${signed(result.score)} (-1 to +1)`);

  if (logScenario) {
    const outcome = result.scenarios.find((s) => s.id === logScenario)?.outcomes[0];
    console.log(`\nTimeline of ${logScenario} (most likely branch; side 0 is ${you.name}):`);
    for (const entry of outcome?.timeline ?? []) {
      console.log(`  ${(entry.tick / 30).toFixed(2).padStart(6)} s  ${entry.side === 0 ? you.name : enemy.name}: ${entry.text}`);
    }
  }

  if (args.includes("--sweep")) {
    console.log("\nCounter score by stat budget:");
    for (const amount of [0, 5000, 10000, 15000, 20000]) {
      const [x, y, spent] = equip(mine.spec, theirs.spec, amount, data.prices);
      const swept = runScenarios(x, y);
      console.log(`  ${String(amount).padStart(6)} gold: ${signed(swept.score)}   (${you.name}: ${spent[0]}; ${enemy.name}: ${spent[1]})`);
    }
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});

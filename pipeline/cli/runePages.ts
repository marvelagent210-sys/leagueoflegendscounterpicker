/**
 * npm run build:pages -- --dataset 16.21 [--champions Darius,Garen] [--part 1/4] [--out file]
 * npm run build:pages -- --dataset 16.21 --merge part1.json,part2.json,...
 *
 * --builds-from 16.21 takes the builds and summoner spells from another dataset's build matrix:
 * a new patch's pages are searched before its own build matrix exists.
 *
 * Each champion keeps its page before (the most recent stored one, or --previous-from 16.21's)
 * unless another page beats it by more than PAGE_MARGIN (pipeline/runes/pageSearch.ts): near-equal
 * pages don't trade places from one search to the next.
 *
 * Searches each champion's rune page (pipeline/runes/pageSearch.ts) against a fixed sample of
 * opponents, with the builds and summoner spells of the committed build matrix, and writes the
 * pages; --merge joins parts into data/<dataset>/rune-pages.json.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { KITS } from "../../kits/champions/index";
import { STORED_STATE_NOTES } from "../../runes/pageState";
import type { RunePage } from "../../runes/pages";
import { datasetDir } from "../config";
import { loadItemCatalog, loadSpellCatalog } from "../itemData";
import { loadFighter } from "../kitData";
import { loadRuneCatalog } from "../runes/catalog";
import { loadCombatRuneRules } from "../runes/effects";
import { reviewAdaptiveItemBuild, type AdaptiveItemEligibility } from "../runes/itemEligibility";
import { type PageCatalogs, type PageFighter, type PagesFile, SAMPLE_SIZE, pageSample, searchPage } from "../runes/pageSearch";
import { loadShardRules } from "../runes/shardRules";
import { pageInputs, pageKey } from "../sim/pairKeys";
import { storeDatasets } from "../sim/reuse";
import { findChampion, loadSimData } from "../simData";

interface BuildMatrix {
  items: string[];
  builds: Record<string, Record<string, number[]>>;
  loadoutNames: string[];
  loadouts: Record<string, Record<string, number[]>>;
}

function option(args: string[], flag: string): string | undefined {
  const at = args.indexOf(flag);
  return at >= 0 ? args[at + 1] : undefined;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const data = await loadSimData(option(args, "--dataset"));
  const dir = datasetDir(data.dataset);
  const target = path.join(dir, "rune-pages.json");
  const merge = option(args, "--merge");
  if (merge) {
    const parts = await Promise.all(merge.split(",").map(async (file) => JSON.parse(await readFile(file, "utf8")) as PagesFile));
    const pages = Object.fromEntries(parts.flatMap((part) => Object.entries(part.pages)).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
    const missing = Object.keys(KITS).filter((id) => !pages[id]);
    if (missing.length > 0) throw new Error(`Pages missing for ${missing.join(", ")}`);
    await writeFile(target, `${JSON.stringify({ ...parts[0]!, pages }, null, 1)}\n`);
    console.log(`Wrote ${Object.keys(pages).length} pages to ${target}`);
    return;
  }
  const runes = await loadRuneCatalog(path.join(dir, "rune-sources"));
  const catalogs: PageCatalogs = {
    runes, combat: await loadCombatRuneRules(data.dataset, runes), shards: await loadShardRules(data.dataset, runes),
    items: await loadItemCatalog(data.dataset), spells: await loadSpellCatalog(data.dataset),
  };
  const buildsFrom = option(args, "--builds-from");
  const matrixFile = buildsFrom ? `${buildsFrom}/simulated-builds-boots.json` : "simulated-builds-boots.json";
  const matrix = JSON.parse(await readFile(path.join(buildsFrom ? datasetDir(buildsFrom) : dir, "simulated-builds-boots.json"), "utf8")) as BuildMatrix;
  const ids = Object.keys(KITS).sort();
  const wanted = option(args, "--champions")?.split(",").map((name) => findChampion(data.champions, name).id) ?? ids;
  const part = option(args, "--part");
  const [index, count] = part ? part.split("/").map(Number) as [number, number] : [1, 1];
  const mine = wanted.filter((_, i) => i % count === index - 1);
  const reviews = new Map<string, AdaptiveItemEligibility | undefined>();
  const review = async (build: string[]) => {
    const key = build.join("|");
    if (!reviews.has(key)) reviews.set(key, await reviewAdaptiveItemBuild(catalogs.items, build).catch(() => undefined));
    return reviews.get(key);
  };
  const fighters = new Map<string, Awaited<ReturnType<typeof loadFighter>>>();
  const fighterOf = async (id: string) => {
    if (!fighters.has(id)) fighters.set(id, await loadFighter(data.dataset, findChampion(data.champions, id)));
    return fighters.get(id)!;
  };
  const side = async (id: string, against: string): Promise<PageFighter> => {
    const build = matrix.builds[id]![against]!.map((i) => matrix.items[i]!);
    return {
      spec: (await fighterOf(id)).spec, adaptiveType: findChampion(data.champions, id).adaptiveType,
      build, spells: matrix.loadouts[id]![against]!.map((i) => matrix.loadoutNames[i]!), eligibility: await review(build),
    };
  };
  // Pages searched before from the same inputs (this dataset's, or the previous one's) are kept.
  const inputs = await pageInputs(data.dataset);
  const stored: Array<PagesFile["pages"]> = [];
  for (const name of await storeDatasets(data.dataset, "rune-pages.json")) {
    const file = JSON.parse(await readFile(path.join(datasetDir(name), "rune-pages.json"), "utf8")) as PagesFile;
    if (file.schema === 1 && file.method.sampleSize === SAMPLE_SIZE && JSON.stringify(file.method.state) === JSON.stringify(STORED_STATE_NOTES)) stored.push(file.pages);
  }
  // Each champion's page before, which the search keeps unless another is clearly better
  // (pageSearch.ts PAGE_MARGIN): the most recent stored one, or --previous-from's.
  const previousFrom = option(args, "--previous-from");
  const previousPages: PagesFile["pages"] | undefined = previousFrom
    ? (JSON.parse(await readFile(path.join(datasetDir(previousFrom), "rune-pages.json"), "utf8")) as PagesFile).pages
    : undefined;
  const previousOf = (id: string) => (previousPages ? previousPages[id] : stored.map((file) => file[id]).find((entry) => entry !== undefined))?.page;
  const pages: PagesFile["pages"] = {};
  const out = option(args, "--out") ?? target;
  // Written after each champion, so a long run keeps what it has found.
  const save = () => writeFile(out, `${JSON.stringify({ schema: 1, dataset: data.dataset, patch: data.patch,
    method: { sampleSize: SAMPLE_SIZE, buildMatrix: matrixFile, state: STORED_STATE_NOTES }, pages } satisfies PagesFile, null, 1)}\n`);
  let failed = 0;
  let kept = 0;
  for (const id of mine) {
    try {
      const sample = await Promise.all(pageSample(ids, id).map(async (other) => [await side(id, other), await side(other, id)] as [PageFighter, PageFighter]));
      const key = pageKey(inputs, id, sample.map(([mine, theirs], i) => ({ opponent: pageSample(ids, id)[i]!, mine: { build: mine.build, spells: mine.spells }, theirs: { build: theirs.build, spells: theirs.spells } })));
      const before = stored.map((file) => file[id]).find((entry) => entry?.inputs === key);
      if (before) {
        pages[id] = before;
        kept++;
        console.log(`${id}: kept, searched before from the same inputs`);
        await save();
        continue;
      }
      const previous = previousOf(id);
      const found = searchPage(sample, catalogs, previous ? { previous } : {});
      pages[id] = { page: found.page, score: Number(found.score.toFixed(4)), screened: found.screens.length, inputs: key };
      const names = [...found.page.primary, ...found.page.secondary, ...found.page.shards].map((rune) => runes.runes.find((r) => r.id === rune)?.name ?? runes.shards.find((s) => s.id === rune)?.name ?? rune);
      console.log(`${id}: ${names.join(", ")} (${found.score.toFixed(3)}; ${found.kept === undefined ? "no previous page" : found.kept ? "previous page kept" : "a clearly better page"}; ${found.screens.length} pages, ${found.fights} fights, ${found.seconds.toFixed(0)} s)`);
      await save();
    } catch (error) {
      failed++;
      console.log(`${id}: FAILED ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  await save();
  console.log(`${mine.length - failed} pages, ${kept} kept from the same inputs`);
  if (failed > 0) throw new Error(`${failed} champions have no page`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

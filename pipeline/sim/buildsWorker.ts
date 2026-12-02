/**
 * A worker thread of the build matrix (builds.ts): pairings from the shared queue (queue.ts), each with the
 * build search (pipeline/items/search.ts) for both sides' default kits, and the loadout search
 * (pipeline/loadouts/search.ts) for their summoner spells, each side holding its champion's
 * stored rune page (pipeline/runes/matrixPages.ts). A side with kit
 * variants (Udyr's rank splits) then plays each of them with the builds and loadouts found,
 * and the sides choose by Udyr's rule, as the duel command does. A pairing that fails is
 * reported and the rest go on, so that a long run keeps what it can.
 */
import { parentPort, workerData } from "node:worker_threads";
import type { KitVariant, MatchupVariant } from "../../engine/sim/matchup";
import { type MatchupResult, runScenarios } from "../../engine/sim/scenarios";
import type { FighterSpec } from "../../engine/sim/spec";
import { matchupSpecs } from "../../items/equip";
import { chooseRoutes, names, searchMatchup } from "../items/search";
import type { BuildFormat } from "../items/rules";
import { equipOptions, loadItemCatalog, loadSpellCatalog } from "../itemData";
import { equipLoadout } from "../loadouts/search";
import { loadFighter, loadVariants } from "../kitData";
import { type MatrixPages, loadMatrixPages, pagedPairing } from "../runes/matrixPages";
import { findChampion, loadSimData } from "../simData";
import { type BuildsCheckpointContext, type BuildsPairResult, writeBuildsCheckpoint } from "./buildsCheckpoint";
import { takeFrom } from "./queue";

export interface BuildsTask {
  dataset: string;
  format: BuildFormat;
  /** [index, you, enemy]: every pairing, taken one at a time through `queue` (queue.ts). */
  pairs: Array<[number, string, string]>;
  queue: Int32Array;
  checkpoint?: BuildsCheckpointContext;
}

/** Messages to the main thread: progress, a pairing that failed, or the share's results. */
export type BuildsMessage = { completed: number } | { failed: { index: number; pair: [string, string]; message: string } } | { results: BuildsPairResult[] };

const task = workerData as BuildsTask;
const data = await loadSimData(task.dataset);
const [catalog, spells] = await Promise.all([loadItemCatalog(data.dataset), loadSpellCatalog(data.dataset)]);
const catalogs = { items: catalog, spells };
const equip = equipOptions(catalog);
const pages: MatrixPages | undefined = await loadMatrixPages(data.dataset, catalog);
const defaults = new Map<string, FighterSpec>();
const variants = new Map<string, KitVariant[]>();

async function fighter(id: string): Promise<{ spec: FighterSpec; variants: KitVariant[] }> {
  if (!defaults.has(id)) {
    const champion = findChampion(data.champions, id);
    defaults.set(id, (await loadFighter(data.dataset, champion)).spec);
    variants.set(id, await loadVariants(data.dataset, champion));
  }
  return { spec: defaults.get(id)!, variants: variants.get(id)! };
}

const results: BuildsPairResult[] = [];
let completed = 0;
for (const [index, you, enemy] of takeFrom(task.pairs, task.queue)) {
  const started = performance.now();
  try {
    const mine = await fighter(you);
    const theirs = await fighter(enemy);
    const adaptive = (id: string) => findChampion(data.champions, id).adaptiveType;
    // Both sides with their pages (none on a dataset without stored pages), each holding the other's effects on it.
    const paged = (a: FighterSpec, b: FighterSpec) => pages
      ? pagedPairing({ id: you, spec: a, adaptiveType: adaptive(you) }, { id: enemy, spec: b, adaptiveType: adaptive(enemy) }, pages)
      : { specs: [a, b] as [FighterSpec, FighterSpec], excluded: [[], []] as [string[], string[]] };
    const pairing = paged(mine.spec, theirs.spec);
    const found = searchMatchup(...pairing.specs, catalog, equip, data.prices, { format: task.format, loadouts: { spells }, excluded: pairing.excluded });
    const builds: [string[], string[]] = [names(found.builds[0]), names(found.builds[1])];
    const loadouts = found.loadouts!.loadouts;
    let result: MatchupResult = found.result;
    const chosen: MatchupVariant[] = [];
    if (mine.variants.length > 1 || theirs.variants.length > 1) {
      // The builds and spells found, on each variant: your best worst case, and the enemy's.
      const holding = (spec: FighterSpec, side: 0 | 1) => equipLoadout({ spec, build: builds[side] }, loadouts[side], catalogs);
      const fights = mine.variants.map((a) => theirs.variants.map((b) => {
        const [x, y] = paged(a.spec, b.spec).specs;
        return runScenarios(...matchupSpecs(holding(x, 0), holding(y, 1)));
      }));
      const [row, column] = chooseRoutes(fights.map((line) => line.map((fight) => fight.score)));
      result = fights[row]![column]!;
      const yours = mine.variants[row]!.options;
      const others = theirs.variants[column]!.options;
      if (mine.variants.length > 1 && yours) chosen.push({ side: 0, options: yours });
      if (theirs.variants.length > 1 && others) chosen.push({ side: 1, options: others });
    }
    const pair: BuildsPairResult = {
      index,
      score: result.score,
      scenarios: result.scenarios.map((scenario) => scenario.score ?? null),
      builds,
      loadouts,
      ...(chosen.length ? { variants: chosen } : {}),
      seconds: (performance.now() - started) / 1000,
    };
    if (task.checkpoint) await writeBuildsCheckpoint(task.checkpoint, task.dataset, [you, enemy], pair);
    results.push(pair);
  } catch (cause) {
    const message = cause instanceof Error ? `${cause.message}\n${cause.stack?.split("\n").slice(1, 6).join("\n") ?? ""}` : String(cause);
    parentPort?.postMessage({ failed: { index, pair: [you, enemy], message } } satisfies BuildsMessage);
  }
  completed++;
  parentPort?.postMessage({ completed } satisfies BuildsMessage);
}
parentPort?.postMessage({ results } satisfies BuildsMessage);

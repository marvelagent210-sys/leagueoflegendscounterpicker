/** A worker thread of the simulation pool (pool.ts): takes matchups from the shared queue (queue.ts) and runs them, each side with its champion's stored rune page (runes/pageData.ts). */
import { parentPort, workerData } from "node:worker_threads";
import { type KitVariant, bestMatchup } from "../../engine/sim/matchup";
import { equipPlainPage, pagedVariants } from "../../runes/pageData";
import { loadVariants } from "../kitData";
import { loadPlainPages } from "../runes/pageBundle";
import { findChampion, loadSimData } from "../simData";
import type { PairResult, PoolTask } from "./pool";
import { writeCheckpoint } from "./checkpoint";
import { takeFrom } from "./queue";

const task = workerData as PoolTask;
const data = await loadSimData(task.dataset);
const pages = await loadPlainPages(data.dataset);
const fighters = new Map<string, KitVariant[]>();
async function variants(id: string): Promise<KitVariant[]> {
  let found = fighters.get(id);
  if (!found) {
    found = await loadVariants(data.dataset, findChampion(data.champions, id));
    fighters.set(id, found);
  }
  return found;
}

const results: PairResult[] = [];
for (const [index, you, enemy] of takeFrom(task.pairs, task.queue)) {
  try {
    const sides = [findChampion(data.champions, you), findChampion(data.champions, enemy)] as const;
    const [mine, theirs] = pages
      ? pagedVariants(await variants(you), await variants(enemy), (spec, side) => equipPlainPage(spec, sides[side], pages.data, pages.shards))
      : [await variants(you), await variants(enemy)];
    const matchup = bestMatchup(mine, theirs, task.gold, data.prices);
    const result: PairResult = {
      index,
      score: matchup.score,
      scenarios: matchup.scenarios.map((s) => s.score ?? null),
      spent: [matchup.builds[0].spent, matchup.builds[1].spent],
      ...(matchup.variants ? { variants: matchup.variants } : {}),
    };
    if (task.checkpoint) await writeCheckpoint(task.checkpoint, task.dataset, task.gold, [you, enemy], result);
    results.push(result);
    parentPort?.postMessage({ completed: results.length });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    throw new Error(`Dataset ${task.dataset}: ${you} vs ${enemy} (pair ${index}) failed: ${message}`, { cause });
  }
}
parentPort?.postMessage(results);

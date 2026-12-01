/**
 * Runs many simulated matchups across worker threads. Every matchup is independent and
 * deterministic, so the results don't depend on how they are shared out.
 */
import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import type { BudgetStat } from "../../engine/budget";
import type { MatchupVariant } from "../../engine/sim/matchup";
import type { CheckpointContext } from "./checkpoint";
import { sharedCounter } from "./queue";

export interface PoolTask {
  dataset: string;
  gold: number;
  /** [index, you, enemy]: every pairing, taken one at a time through `queue` (queue.ts). */
  pairs: Array<[number, string, string]>;
  queue: Int32Array;
  checkpoint?: CheckpointContext;
}

export interface PairResult {
  index: number;
  score: number;
  /** Scenario scores in SCENARIOS order; null where a scenario doesn't apply. */
  scenarios: Array<number | null>;
  /** Gold each side spent on each stat: you, then the enemy. */
  spent: [Record<BudgetStat, number>, Record<BudgetStat, number>];
  /** The kit variants played by the sides that had several (Udyr's rank split): whose, and its options. */
  variants?: MatchupVariant[];
}

export interface PoolProgress {
  completed: number;
}

export async function simulatePairs(dataset: string, gold: number, pairs: Array<[string, string]>, threads = availableParallelism(), onProgress?: (completed: number, total: number) => void, checkpoint?: CheckpointContext): Promise<PairResult[]> {
  const count = Math.max(1, Math.min(threads, pairs.length));
  const indexed = pairs.map(([you, enemy], index): [number, string, string] => [index, you, enemy]);
  const queue = sharedCounter();
  const shares = Array.from({ length: count }, () => indexed);
  const completed = shares.map(() => 0);
  const workers: Worker[] = [];
  const terminations = new Map<Worker, Promise<number>>();
  const terminate = (worker: Worker): Promise<number> => {
    let pending = terminations.get(worker);
    if (!pending) {
      pending = Promise.resolve().then(() => worker.terminate());
      terminations.set(worker, pending);
    }
    return pending;
  };
  let stopped = false;
  try {
    const parts = await Promise.all(
      shares.map(
        (share, shareIndex) =>
          new Promise<PairResult[]>((resolve, reject) => {
            const worker = new Worker(new URL("./worker.mjs", import.meta.url), { workerData: { dataset, gold, pairs: share, queue, ...(checkpoint ? { checkpoint } : {}) } satisfies PoolTask });
            workers.push(worker);
            let done = false;
            worker.on("message", (results: PairResult[] | PoolProgress) => {
              if (stopped || done) return;
              if (!Array.isArray(results)) {
                completed[shareIndex] = results.completed;
                onProgress?.(completed.reduce((sum, value) => sum + value, 0), pairs.length);
                return;
              }
              done = true;
              resolve(results);
              void terminate(worker).catch(() => undefined);
            });
            worker.once("error", (error) => {
              if (done) return;
              done = true;
              stopped = true;
              reject(error);
            });
            worker.once("exit", (code) => {
              if (!done) {
                done = true;
                stopped = true;
                reject(new Error(`Simulation worker stopped (exit code ${code}) before sending its results`));
              }
            });
          }),
      ),
    );
    return parts.flat().sort((a, b) => a.index - b.index);
  } finally {
    // A rejected Promise.all does not cancel its siblings. Stop the remaining
    // threads before returning; otherwise they keep the failed refresh alive,
    // writing checkpoints and reporting progress for a result it cannot publish.
    stopped = true;
    await Promise.allSettled(workers.map(terminate));
  }
}

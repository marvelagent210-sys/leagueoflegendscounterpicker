/**
 * The build matrix (PLAN.md §13, M8): every pairing played with the item builds the build search
 * finds for its two sides, instead of plain stats. Writes data/<dataset>/simulated-builds.json
 * and reports/builds.md for six items (the default), or simulated-builds-boots.json and
 * reports/builds-boots.md with --format fiveItemsWithBoots (BUILDS_FILES), from committed parsed
 * data; no downloads.
 *
 *   npm run build:builds -- [--dataset 16.20] [--threads 4] [--format sixItems] [--smoke] [--check] [--plan] [--shard i/N] [--recompute A,B]
 *
 * Incremental (PLAN.md §13): a pairing whose inputs (pairKeys.ts) equal a stored result's, in
 * this dataset's file of the format or the previous dataset's, isn't computed again. The rest
 * are checkpointed as they finish (.cache/builds/), so that a run that stops resumes where it
 * was. A pairing that fails is reported and the rest go on; nothing is written until every
 * pairing has a result. `--smoke` plays each kit against the next one only (173 pairings, kept
 * for the full run), to find failures before the full run's hours. `--check` verifies that the
 * committed file is the current inputs' (buildsProvenance). `--plan` prints how many pairings
 * would be computed, as JSON. `--shard i/N` computes only the i-th of N even shares of them, into
 * checkpoints; a run without --shard then writes the outputs (.github/workflows/refresh.yml).
 * `--recompute A,B` computes those champions' pairings again whatever is stored.
 */
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { Worker } from "node:worker_threads";
import { BUILDS_FILES } from "../../engine/sim/buildFiles";
import { type MatrixLoadout, type PrecomputedBuilds, type SimulationProvenance, encodeLoadout, precomputedBuildsCurrent } from "../../engine/sim/precomputed";
import { SCENARIOS } from "../../engine/sim/scenarios";
import { KITS } from "../../kits/champions/index";
import { REPO_ROOT, datasetDir } from "../config";
import { BUILD_FORMATS, type BuildFormat } from "../items/rules";
import { loadSimData } from "../simData";
import { type BuildsCheckpointContext, type BuildsPairResult, readBuildsCheckpoint } from "./buildsCheckpoint";
import type { BuildsMessage, BuildsTask } from "./buildsWorker";
import { buildsProvenance } from "./fingerprint";
import { sharedCounter } from "./queue";
import { type PairInputs, pairInputs, pairInputsJson } from "./pairKeys";
import { buildsStores, parseRecompute, parseShard, reusable, reuseSummary, shardOf } from "./reuse";

/** The six-item build matrix's file. */
export const BUILDS_FILE = BUILDS_FILES.sixItems.matrix;

interface Failure {
  index: number;
  pair: [string, string];
  message: string;
}

/** Plays `pairs` across worker threads, each taking the next pairing when free (queue.ts); failures don't stop the others. */
async function playPairs(task: Omit<BuildsTask, "pairs" | "queue">, pairs: Array<[string, string]>, threads: number, onProgress: (completed: number) => void): Promise<{ results: BuildsPairResult[]; failures: Failure[] }> {
  const count = Math.max(1, Math.min(threads, pairs.length));
  const indexed = pairs.map(([you, enemy], index): [number, string, string] => [index, you, enemy]);
  const queue = sharedCounter();
  const shares = Array.from({ length: count }, () => indexed);
  const completed = shares.map(() => 0);
  const failures: Failure[] = [];
  const workers: Worker[] = [];
  try {
    const parts = await Promise.all(
      shares.map(
        (share, shareIndex) =>
          new Promise<BuildsPairResult[]>((resolve, reject) => {
            const worker = new Worker(new URL("./buildsWorker.mjs", import.meta.url), { workerData: { ...task, pairs: share, queue } satisfies BuildsTask });
            workers.push(worker);
            let done = false;
            worker.on("message", (message: BuildsMessage) => {
              if (done) return;
              if ("completed" in message) {
                completed[shareIndex] = message.completed;
                onProgress(completed.reduce((sum, value) => sum + value, 0));
              } else if ("failed" in message) {
                failures.push(message.failed);
                console.error(`[builds] FAILED ${message.failed.pair.join(" vs ")}: ${message.failed.message}`);
              } else {
                done = true;
                resolve(message.results);
              }
            });
            worker.once("error", (error) => {
              if (!done) {
                done = true;
                reject(error);
              }
            });
            worker.once("exit", (code) => {
              if (!done) {
                done = true;
                reject(new Error(`Build matrix worker stopped (exit code ${code}) before sending its results`));
              }
            });
          }),
      ),
    );
    return { results: parts.flat().sort((a, b) => a.index - b.index), failures };
  } finally {
    await Promise.allSettled(workers.map((worker) => worker.terminate()));
  }
}

/** simulated-builds.json: one line per champion for its scores, and one for its builds. */
export function simulatedBuildsJson(dataset: string, patch: string, format: string, ids: string[], pairs: Array<[string, string]>, results: BuildsPairResult[], simulation: SimulationProvenance, inputs?: PairInputs): string {
  const scores = new Map(ids.map((id) => [id, new Map<string, Array<number | null>>()]));
  const builds = new Map(ids.map((id) => [id, new Map<string, string[]>()]));
  const loadouts = new Map(ids.map((id) => [id, new Map<string, MatrixLoadout>()]));
  const variants = new Map<string, Map<string, Record<string, number>>>();
  const negate = (v: number | null) => (v === null ? null : v === 0 ? 0 : -v);
  results.forEach((result, i) => {
    const [you, enemy] = pairs[i]!;
    if (result.index !== i) throw new Error("Build matrix results out of order");
    const [engage, engaged, ...rest] = result.scenarios;
    scores.get(you)!.set(enemy, [result.score, ...result.scenarios]);
    scores.get(enemy)!.set(you, [negate(result.score), negate(engaged ?? null), negate(engage ?? null), ...rest.map(negate)]);
    builds.get(you)!.set(enemy, result.builds[0]);
    builds.get(enemy)!.set(you, result.builds[1]);
    loadouts.get(you)!.set(enemy, result.loadouts[0]);
    loadouts.get(enemy)!.set(you, result.loadouts[1]);
    for (const variant of result.variants ?? []) {
      const [who, against] = variant.side === 0 ? [you, enemy] : [enemy, you];
      if (!variants.has(who)) variants.set(who, new Map());
      variants.get(who)!.set(against, variant.options);
    }
  });
  const items = [...new Set([...builds.values()].flatMap((row) => [...row.values()].flat()))].sort();
  const index = new Map(items.map((item, i) => [item, i]));
  const loadoutNames = [...new Set([...loadouts.values()].flatMap((row) => [...row.values()].flatMap((loadout) => loadout.spells)))].sort();
  const loadoutIndex = new Map(loadoutNames.map((name, i) => [name, i]));
  const round = (v: number | null) => (v === null ? null : Math.round(v * 1000) / 1000);
  const byEnemy = <T>(row: Map<string, T>, value: (v: T) => unknown) => JSON.stringify(Object.fromEntries([...row].sort(([a], [b]) => a.localeCompare(b)).map(([enemy, v]) => [enemy, value(v)])));
  const scoreLines = ids.map((you) => `    ${JSON.stringify(you)}: ${byEnemy(scores.get(you)!, (values) => values.map((value, i) => (i === 0 ? value : round(value))))}`);
  const buildLines = ids.map((you) => `    ${JSON.stringify(you)}: ${byEnemy(builds.get(you)!, (names) => names.map((name) => index.get(name)!))}`);
  const loadoutLines = ids.map((you) => `    ${JSON.stringify(you)}: ${byEnemy(loadouts.get(you)!, (loadout) => encodeLoadout(loadout, loadoutIndex))}`);
  const variantLines = [...variants].sort(([a], [b]) => a.localeCompare(b)).map(([who, row]) => `    ${JSON.stringify(who)}: ${byEnemy(row, (options) => options)}`);
  return [
    "{",
    `  "dataset": ${JSON.stringify(dataset)},`,
    `  "patch": ${JSON.stringify(patch)},`,
    `  "format": ${JSON.stringify(format)},`,
    `  "simulation": ${JSON.stringify(simulation)},`,
    ...(inputs ? [`${pairInputsJson(inputs)},`] : []),
    `  "values": ${JSON.stringify(["score", ...SCENARIOS])},`,
    `  "items": ${JSON.stringify(items)},`,
    "  \"matchups\": {",
    scoreLines.join(",\n"),
    "  },",
    "  \"builds\": {",
    buildLines.join(",\n"),
    "  },",
    `  "loadoutNames": ${JSON.stringify(loadoutNames)},`,
    "  \"loadouts\": {",
    loadoutLines.join(",\n"),
    `  }${variantLines.length ? `,\n  "variants": {\n${variantLines.join(",\n")}\n  }` : ""}`,
    "}",
    "",
  ].join("\n");
}

/** reports/builds.md: how the run went, and each champion's items and second summoner spells across its matchups. */
export function buildsReport(patch: string, format: string, ids: string[], pairs: Array<[string, string]>, results: BuildsPairResult[], names: Map<string, string>, reused = 0): string {
  const counts = new Map(ids.map((id) => [id, new Map<string, number>()]));
  const spells = new Map(ids.map((id) => [id, new Map<string, number>()]));
  const add = (table: Map<string, Map<string, number>>, who: string, name: string) => table.get(who)!.set(name, (table.get(who)!.get(name) ?? 0) + 1);
  results.forEach((result, i) => {
    const [you, enemy] = pairs[i]!;
    for (const [who, build] of [[you, result.builds[0]], [enemy, result.builds[1]]] as const) for (const item of build) add(counts, who, item);
    for (const [who, loadout] of [[you, result.loadouts[0]], [enemy, result.loadouts[1]]] as const) {
      for (const spell of loadout.spells.slice(1)) add(spells, who, spell);
    }
  });
  const totalOf = (table: Map<string, Map<string, number>>) => {
    const sums = new Map<string, number>();
    for (const row of table.values()) for (const [entry, n] of row) sums.set(entry, (sums.get(entry) ?? 0) + n);
    return sums;
  };
  const total = totalOf(counts);
  const seconds = results.reduce((sum, result) => sum + result.seconds, 0);
  const computed = results.length - reused;
  const builds = 2 * results.length;
  const name = (id: string) => names.get(id) ?? id;
  const top = (row: Map<string, number>, n: number, of: number) => [...row].sort(([a, x], [b, y]) => y - x || a.localeCompare(b)).slice(0, n).map(([item, k]) => `${item} ${Math.round((100 * k) / of)}%`).join(", ");
  return [
    "# Build matrix",
    "",
    `Patch ${patch}, ${BUILD_FORMATS[format as BuildFormat]?.label ?? format}. Generated by \`npm run build:builds\` (PLAN.md §13, M8): every pairing played with the item builds the build search finds for its two sides.`,
    "",
    reused === 0
      ? `${results.length} pairings in ${(seconds / 3600).toFixed(1)} processor-hours (${(seconds / results.length).toFixed(1)} s each on average).`
      : `${results.length} pairings: ${computed} computed by this refresh${computed > 0 ? ` in ${(seconds / 3600).toFixed(1)} processor-hours (${(seconds / computed).toFixed(1)} s each on average)` : ""}, ${reused} reused unchanged from earlier results with the same inputs.`,
    "",
    "## Items across all builds",
    "",
    `Share of the ${builds} builds holding each item: ${top(total, 25, builds)}.`,
    "",
    "## Summoner spells across all loadouts",
    "",
    `Every loadout holds Flash (pipeline/loadouts/search.ts). Share of the ${builds} loadouts with each second summoner spell: ${top(totalOf(spells), 10, builds)}.`,
    "",
    "## Each champion's items",
    "",
    "Share of the champion's matchups holding each item, its eight most frequent.",
    "",
    "| Champion | Items |",
    "| --- | --- |",
    ...ids.map((id) => `| ${name(id)} | ${top(counts.get(id)!, 8, ids.length - 1)} |`),
    "",
    "## Each champion's second summoner spells",
    "",
    "Share of the champion's matchups with each second summoner spell, its three most frequent (Flash is always the first).",
    "",
    "| Champion | Second spells |",
    "| --- | --- |",
    ...ids.map((id) => `| ${name(id)} | ${top(spells.get(id)!, 3, ids.length - 1)} |`),
    "",
  ].join("\n");
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const value = (flag: string) => {
    const index = args.indexOf(flag);
    if (index < 0) return undefined;
    const found = args[index + 1];
    if (!found || found.startsWith("--")) throw new Error(`${flag} requires a value`);
    return found;
  };
  for (let i = 0; i < args.length; i++) {
    if (["--dataset", "--threads", "--format", "--shard", "--recompute"].includes(args[i]!)) i++;
    else if (!["--check", "--smoke", "--plan"].includes(args[i]!)) throw new Error(`Unknown argument ${args[i]}`);
  }
  const shard = parseShard(value("--shard"));
  const plan = args.includes("--plan");
  const log = (message: string) => {
    if (!plan) console.log(message);
  };
  const threads = Number(value("--threads") ?? Math.min(4, availableParallelism()));
  if (!Number.isSafeInteger(threads) || threads < 1) throw new Error("--threads must be a positive integer");
  const format = (value("--format") ?? "sixItems") as BuildFormat;
  if (!(format in BUILD_FORMATS)) throw new Error(`--format takes one of: ${Object.keys(BUILD_FORMATS).join(", ")}`);
  const data = await loadSimData(value("--dataset"));
  const dir = datasetDir(data.dataset);
  const files = BUILDS_FILES[format];
  const ids = Object.keys(KITS).sort();
  const provenance = await buildsProvenance(data.dataset);
  if (args.includes("--check")) {
    const file = JSON.parse(await readFile(path.join(dir, files.matrix), "utf8")) as PrecomputedBuilds;
    if (!precomputedBuildsCurrent(file, data.dataset, data.patch, provenance.fingerprint, format, ids)) throw new Error("The build matrix is stale, incomplete or lacks provenance. Run npm run build:builds to refresh it.");
    console.log(`[builds] Dataset ${data.dataset}: the build matrix (${BUILD_FORMATS[format].label}) matches ${provenance.fingerprint}`);
    return;
  }
  const all: Array<[string, string]> = ids.flatMap((you, i) => ids.slice(i + 1).map((enemy): [string, string] => [you, enemy]));
  const smoke = args.includes("--smoke");
  const pairs = smoke ? ids.slice(0, -1).map((id, i): [string, string] => [id, ids[i + 1]!]) : all;
  log(`[builds] Dataset ${data.dataset}: ${ids.length} kits, ${pairs.length} pairings${smoke ? " (smoke: each kit against the next)" : ""}, ${threads} workers, inputs ${provenance.fingerprint.slice(0, 8)}${shard ? `, shard ${shard.index + 1} of ${shard.count}` : ""}`);
  const started = Date.now();
  // Pairings computed before from the same inputs stand; the rest are this run's to compute.
  const inputs = await pairInputs(data.dataset, "builds", format);
  // Checkpoints by the pairings' inputs (pairKeys.ts): the shared key names the directory, and each
  // holds both kits' keys, so a kit changed mid-run recomputes only that kit's pairings.
  const checkpoint: BuildsCheckpointContext = { directory: path.join(REPO_ROOT, ".cache", "builds", data.dataset, format, inputs.shared), fingerprint: inputs.shared, format, kits: inputs.kits };
  const reuse = reusable(pairs, inputs, await buildsStores(data.dataset, format, files.matrix), parseRecompute(value("--recompute"), ids));
  const toCompute = pairs.map((_, index) => index).filter((index) => !reuse.results.has(index));
  if (plan) {
    console.log(JSON.stringify({ dataset: data.dataset, format, pairings: pairs.length, reused: reuse.results.size, pending: toCompute.length }));
    return;
  }
  log(`[builds] ${reuseSummary(pairs.length, reuse.from)}`);
  const saved = new Map<number, BuildsPairResult>([...reuse.results].map(([index, result]) => [index, { ...result, index }]));
  const mine = shardOf(toCompute, shard);
  const pending: number[] = [];
  for (const index of mine) {
    const result = await readBuildsCheckpoint(checkpoint, data.dataset, pairs[index]!);
    if (result) saved.set(index, { ...result, index });
    else pending.push(index);
  }
  const resumed = mine.length - pending.length;
  if (resumed) log(`[builds] Resuming: ${resumed}/${mine.length} pairings checkpointed`);
  let next = resumed + 25;
  const { results, failures } = pending.length
    ? await playPairs({ dataset: data.dataset, format, checkpoint }, pending.map((index) => pairs[index]!), threads, (done) => {
        const total = resumed + done;
        if (total < next && total < mine.length) return;
        const elapsed = (Date.now() - started) / 1000;
        const left = done > 0 ? ((pending.length - done) * elapsed) / done : 0;
        console.log(`[builds] ${total}/${mine.length} pairings in ${(elapsed / 60).toFixed(1)} min, about ${(left / 3600).toFixed(1)} h left`);
        next = total + 25;
      })
    : { results: [], failures: [] };
  for (const result of results) saved.set(pending[result.index]!, { ...result, index: pending[result.index]! });
  if (failures.length) {
    console.error(`[builds] ${failures.length} pairings failed; nothing written. Fix them and run again: the other ${saved.size - reuse.results.size} are checkpointed.`);
    process.exitCode = 1;
    return;
  }
  if (shard) {
    log(`[builds] Shard ${shard.index + 1} of ${shard.count}: ${mine.length} pairings checkpointed in ${((Date.now() - started) / 60000).toFixed(1)} min; a run without --shard writes the outputs.`);
    return;
  }
  if (smoke) {
    console.log(`[builds] Smoke run: ${saved.size} pairings played without failures in ${((Date.now() - started) / 60000).toFixed(1)} min; their checkpoints count for the full run.`);
    return;
  }
  const ordered = pairs.map((_, index) => saved.get(index)!);
  // A long run must never stamp new source revisions onto old calculations.
  if ((await buildsProvenance(data.dataset)).fingerprint !== provenance.fingerprint) throw new Error("The build matrix's inputs changed during the run. Nothing was written; its checkpoints stay under the old inputs.");
  const names = new Map(data.champions.map((champion) => [champion.id, champion.name]));
  const outputs = new Map([
    [path.join(dir, files.matrix), simulatedBuildsJson(data.dataset, data.patch, format, ids, pairs, ordered, provenance, inputs)],
    [path.join(dir, "reports", files.report), buildsReport(data.patch, format, ids, pairs, ordered, names, reuse.results.size)],
  ]);
  for (const [file, content] of outputs) {
    const temporary = `${file}.${process.pid}.tmp`;
    try {
      await writeFile(temporary, content, "utf8");
      await rename(temporary, file);
    } finally {
      await rm(temporary, { force: true });
    }
  }
  console.log(`[builds] Wrote ${files.matrix} and reports/${files.report}: ${pairs.length} pairings (${reuse.results.size} reused), ${((Date.now() - started) / 3600000).toFixed(1)} h.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}

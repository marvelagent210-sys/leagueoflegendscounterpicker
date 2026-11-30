/** Content-address the inputs that can change a simulated ranking; never use mtimes. */
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import type { SimulationProvenance } from "../../engine/sim/precomputed";
import { KITS } from "../../kits/champions/index";
import { REPO_ROOT, datasetDir } from "../config";
import { codeClosure } from "./pairKeys";

export function fingerprintEntries(entries: Array<[string, Uint8Array | string]>): string {
  const hash = createHash("sha256");
  for (const [name, content] of [...entries].sort(([a], [b]) => a.localeCompare(b))) {
    const bytes = typeof content === "string" ? Buffer.from(content) : content;
    hash.update(JSON.stringify([name, bytes.length]));
    hash.update("\n");
    hash.update(bytes);
  }
  return hash.digest("hex");
}

async function sources(dir: string): Promise<string[]> {
  const files = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(files.map(async (file) => {
    const location = path.join(dir, file.name);
    return file.isDirectory() ? sources(location) : file.name.endsWith(".ts") ? [location] : [];
  }))).flat();
}

export async function simulationProvenance(dataset: string): Promise<SimulationProvenance> {
  return { schema: 1, fingerprint: fingerprintEntries(await simulationInputs(dataset)) };
}

/**
 * The build matrix's inputs: the simulation's, and the item effects, their hints, the build
 * search, the summoner spell effects, the loadout search, the item and summoner spell catalogs,
 * the stored rune pages with their effects and rules, and the build matrix's own pipeline
 * (npm run build:builds).
 */
export async function buildsProvenance(dataset: string): Promise<SimulationProvenance> {
  const code = [
    ...await sources(path.join(REPO_ROOT, "items")),
    ...await sources(path.join(REPO_ROOT, "summoners")),
    ...await sources(path.join(REPO_ROOT, "pipeline", "items")),
    ...await sources(path.join(REPO_ROOT, "pipeline", "loadouts")),
    ...["pipeline/itemData.ts", "pipeline/summoners/records.ts", "pipeline/sim/builds.ts", "pipeline/sim/buildsWorker.ts", "pipeline/sim/buildsWorker.mjs", "pipeline/sim/buildsCheckpoint.ts"].map((file) => path.join(REPO_ROOT, file)),
  ];
  // The worker's whole code, the stored rune pages' effects included.
  code.push(...(await codeClosure(["pipeline/sim/buildsWorker.ts"])).map((file) => path.join(REPO_ROOT, file)));
  // Datasets from before summoner spells have no spell catalog, and those before rune pages no pages.
  const items = [path.join(datasetDir(dataset), "items.json"), ...(await optionalFiles(datasetDir(dataset), ["summoners.json", "rune-pages.json", "rune-combat-sources.json", "rune-game-perks.json"]))];
  const entries = await Promise.all([...code, ...items].map(async (file): Promise<[string, Uint8Array]> => [path.relative(REPO_ROOT, file).replaceAll(path.sep, "/"), await readFile(file)]));
  return { schema: 1, fingerprint: fingerprintEntries([...new Map([...(await simulationInputs(dataset)), ...entries])]) };
}

/** The files of `names` the directory holds. */
async function optionalFiles(dir: string, names: string[]): Promise<string[]> {
  const found = await Promise.all(names.map(async (name) => {
    const file = path.join(dir, name);
    try { await readFile(file); return file; }
    catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined; throw error; }
  }));
  return found.filter((file): file is string => file !== undefined);
}

/** Optional on legacy datasets; partial source sets are rejected by the exporter. */
async function shardInputs(dir: string): Promise<string[]> {
  const files = ["rune-catalog.json", "rune-shard-sources.json",
    ...["manifest.json", "runesReforged.json", "perks.json", "perkstyles.json", "wiki-pages.json"].map((file) => `rune-sources/${file}`)];
  const found = await Promise.all(files.map(async (name) => {
    const file = path.join(dir, name);
    try { await readFile(file); return file; }
    catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined; throw error; }
  }));
  return found.filter((file): file is string => file !== undefined);
}

async function simulationInputs(dataset: string): Promise<Array<[string, Uint8Array]>> {
  const dir = datasetDir(dataset);
  const ids = Object.keys(KITS).sort();
  // Browser-only shard equipment and its transitive dependencies (including
  // mapForms) must invalidate live result caches too. This does not alter the
  // pipeline workers' independent keys for reusing unchanged default fights.
  const browserCode = await codeClosure(["web/src/sim/worker.ts", "pipeline/runes/shardRules.ts", "pipeline/sim/worker.ts"]);
  const code = [
    ...await sources(path.join(REPO_ROOT, "engine")),
    ...await sources(path.join(REPO_ROOT, "kits")),
    ...await sources(path.join(REPO_ROOT, "web", "src", "sim")),
    ...browserCode.map((file) => path.join(REPO_ROOT, file)),
    ...[
      "pipeline/kitData.ts", "pipeline/simData.ts", "pipeline/ledgerData.ts",
      "pipeline/build.ts", "pipeline/simPages.ts", "pipeline/ledgerPages.ts",
      "pipeline/sim/worker.ts", "pipeline/sim/worker.mjs", "pipeline/sim/pool.ts",
      "pipeline/sim/refresh.ts", "pipeline/sim/fingerprint.ts", "web/src/settings.ts",
      "pipeline/sim/checkpoint.ts", "pipeline/sim/pairKeys.ts", "pipeline/sim/reuse.ts",
      "pipeline/webData.ts",
      "tests/golden/matchups.ts",
    ].map((file) => path.join(REPO_ROOT, file)),
  ];
  const data = [
    ...["champions.json", "rules.json", "runes.json", "glossary.json"].map((file) => path.join(dir, file)),
    ...await shardInputs(dir),
    // The stored rune pages both matrices and the browser play, with their combat rules.
    ...await optionalFiles(dir, ["rune-pages.json", "rune-combat-sources.json", "rune-game-perks.json"]),
    ...ids.map((id) => path.join(dir, "abilities", `${id}.json`)),
    ...(await readdir(path.join(dir, "pets"))).filter((file) => file.endsWith(".json")).map((file) => path.join(dir, "pets", file)),
    ...(await readdir(path.join(dir, "profiles"))).filter((file) => file.endsWith(".json")).map((file) => path.join(dir, "profiles", file)),
  ];
  return Promise.all([...new Set([...code, ...data])].map(async (file): Promise<[string, Uint8Array]> => [path.relative(REPO_ROOT, file).replaceAll(path.sep, "/"), await readFile(file)]));
}

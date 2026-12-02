/**
 * npm run bundle
 *
 * Builds the long computations (the refresh's matrices, their worker threads and the rune page
 * search) into plain JavaScript in .bundle/, for the workflows to run with node instead of tsx.
 * The results are the same; the time is not: tsx compiles with esbuild's keepNames, which wraps
 * every function the fights create, many each tick, in a call that names it — about a tenth of a
 * refresh's time.
 *
 *   node .bundle/refresh.mjs ...    as npx tsx pipeline/sim/refresh.ts ...
 *   node .bundle/builds.mjs ...     as npx tsx pipeline/sim/builds.ts ...
 *   node .bundle/runePages.mjs ...  as npx tsx pipeline/cli/runePages.ts ...
 *
 * The bundles sit one directory below the repository, like pipeline/, so pipeline/config.ts finds
 * the repository from them, and beside each other, so the matrices find their workers
 * (./worker.mjs, ./buildsWorker.mjs) as the TypeScript does.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { build } from "esbuild";
import { REPO_ROOT } from "../config";

const BUNDLE_DIR = ".bundle";

/** Entry points, by the bundle's name. */
const ENTRIES: Readonly<Record<string, string>> = {
  refresh: "pipeline/sim/refresh.ts",
  worker: "pipeline/sim/worker.ts",
  builds: "pipeline/sim/builds.ts",
  buildsWorker: "pipeline/sim/buildsWorker.ts",
  runePages: "pipeline/cli/runePages.ts",
};

/** A module that runs itself when it is the script (`process.argv[1]` against its own URL). */
const SELF_RUNNING = /process\.argv\[1\]/;

async function main(): Promise<void> {
  for (const [name, entry] of Object.entries(ENTRIES)) {
    const result = await build({
      absWorkingDir: REPO_ROOT,
      entryPoints: [entry],
      outfile: path.join(BUNDLE_DIR, `${name}.mjs`),
      bundle: true,
      platform: "node",
      format: "esm",
      target: "node22",
      packages: "external",
      sourcemap: "linked",
      metafile: true,
      logLevel: "warning",
    });
    // In a bundle every module's import.meta.url is the bundle's: a second module that runs
    // itself when it is the script would run beside the entry.
    for (const input of Object.keys(result.metafile.inputs)) {
      if (input === entry || !/\.ts$/.test(input)) continue;
      if (SELF_RUNNING.test(await readFile(path.join(REPO_ROOT, input), "utf8"))) {
        throw new Error(`${entry} imports ${input}, which runs itself when it is the script: a bundle would run it too. Move its command line into a module of its own.`);
      }
    }
    console.log(`[bundle] ${path.join(BUNDLE_DIR, `${name}.mjs`)} from ${entry} (${Object.keys(result.metafile.inputs).length} modules)`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

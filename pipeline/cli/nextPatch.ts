/**
 * Patch preparation (docs/IMPROVEMENT_ROADMAP.md step 8, .github/workflows/patch.yml):
 *
 *   npx tsx pipeline/cli/nextPatch.ts --check        whether Data Dragon has a newer patch than
 *                                                      the newest dataset: {"new", "dataset", "previous"}
 *   npx tsx pipeline/cli/nextPatch.ts --body <dir>   the pull request's description, from the
 *                                                      preparation's outputs in <dir>
 *
 * The workflow fetches and builds the new patch, collects everything that no longer checks out
 * (curated evidence, kits, items, rune sources) instead of stopping at the first, and opens a pull
 * request with the data and this list: the review a person, or Claude, finishes before the rune
 * pages and the refresh run.
 */
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { DATA_DIR } from "../config";
import { latestDataset } from "../datasets";
import { latestVersion } from "../sources/ddragon";

/** "16.23.1" → "16.23", the dataset a Data Dragon version belongs to. */
export function datasetOf(version: string): string {
  const match = /^(\d+)\.(\d+)\./.exec(version);
  if (!match) throw new Error(`Unexpected Data Dragon version ${version}`);
  return `${match[1]}.${match[2]}`;
}

export function isNewer(candidate: string, than: string): boolean {
  const [a1, a2] = candidate.split(".").map(Number), [b1, b2] = than.split(".").map(Number);
  return a1! > b1! || (a1 === b1 && a2! > b2!);
}

export interface PreparationOutputs {
  dataset: string;
  previous: string;
  /** build:data --problems: one line per curated passage, profile or kit that no longer checks out. */
  problems: string;
  /** Each later step's failure output, by step, when it failed. */
  failures: Record<string, string>;
  /** fetch:rune-sources' report. */
  runeSources: string;
  /** diff:datasets' report. */
  diff: string;
  runUrl?: string;
}

const LIMIT = 60_000;

/** The pull request's description: what the preparation did, what is left, and the parsed changes. */
export function pullRequestBody(outputs: PreparationOutputs): string {
  const { dataset, previous } = outputs;
  const problems = outputs.problems.trim().split("\n").filter(Boolean);
  const failures = Object.entries(outputs.failures).filter(([, text]) => text.trim());
  const lines = [
    `Dataset ${dataset}, fetched and built by the patch preparation workflow${outputs.runUrl ? ` ([run](${outputs.runUrl}))` : ""}, beside ${previous} (kept as the previous patch's snapshot).`,
    "",
    "## Left to do",
    "",
    problems.length
      ? `- [ ] Review the ${problems.length} curated passages, profiles and kits below that no longer check out against the new wiki and game files. A kit that fails on a game-data quote often follows its champion's curated evidence: fix that first.`
      : "- [x] Every curated passage and kit checks out.",
    ...failures.map(([step]) => `- [ ] \`${step}\` failed (output below).`),
    `- [ ] Review the rune sources' changes (below) and move the rune review tables to ${dataset} (pipeline/runes/effects.ts, shardRules.ts, itemEligibility.ts).`,
    `- [ ] Move the tests to ${dataset}, checking each changed expectation against the patch.`,
    `- [ ] Search the rune pages: \`.github/rune-pages-request.json\` with \`{ "dataset": "${dataset}", "buildsFrom": "${previous}" }\`.`,
    `- [ ] Then refresh: \`.github/refresh-request.json\` with \`{ "dataset": "${dataset}" }\`, and record the move in ACCURACY.md.`,
    "",
  ];
  if (problems.length) lines.push("## Curated passages, profiles and kits", "", ...problems, "");
  for (const [step, text] of failures) lines.push(`## \`${step}\``, "", "```", text.trim().slice(-4000), "```", "");
  lines.push(outputs.runeSources.replace(/^# .*\n/, "## Rune sources\n").trim(), "", outputs.diff.replace(/^# /, "## ").replace(/\n## /g, "\n### ").trim());
  const body = `${lines.join("\n")}\n`;
  return body.length > LIMIT ? `${body.slice(0, LIMIT)}\n\n… The full reports are in the workflow run's artifacts.\n` : body;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.includes("--check")) {
    const latest = await latestVersion();
    const dataset = datasetOf(latest), previous = await latestDataset(DATA_DIR, "champions.json");
    console.log(JSON.stringify({ new: isNewer(dataset, previous), dataset, previous, version: latest }));
    return;
  }
  const at = args.indexOf("--body");
  if (at >= 0) {
    const dir = args[at + 1]!;
    const text = async (file: string) => (existsSync(path.join(dir, file)) ? readFile(path.join(dir, file), "utf8") : "");
    const meta = JSON.parse(await text("check.json")) as { dataset: string; previous: string };
    const failures: Record<string, string> = {};
    for (const step of ["build:items", "build:summoners", "build:runes", "fetch:rune-sources", "diff:datasets"]) {
      const log = await text(`${step.replace(":", "-")}.failed.log`);
      if (log) failures[step] = log;
    }
    const body = pullRequestBody({ ...meta, problems: await text("problems.md"), failures, runeSources: await text("rune-sources.md"), diff: await text("diff.md"), ...(process.env.RUN_URL ? { runUrl: process.env.RUN_URL } : {}) });
    await writeFile(path.join(dir, "body.md"), body);
    console.log(`Wrote ${path.join(dir, "body.md")} (${body.length} characters)`);
    return;
  }
  throw new Error("Usage: nextPatch.ts --check | --body <dir>");
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join("cli", "nextPatch.ts"))) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}

/**
 * npm run fetch:rune-sources -- --dataset 16.25 --from 16.23 [--report report.md]
 *
 * A new patch's rune source bundles, from the previous dataset's (docs/runes/README.md): the
 * same wiki pages at their current revisions (rune-combat-sources.json, rune-shard-sources.json),
 * the patch's versioned client perks (rune-game-perks.json), and Garen's Judgment source. The
 * bundles' identity, revisions and hashes are reviewed in code (pipeline/runes/effects.ts,
 * shardRules.ts), so a new patch's bundles load only after that review: the report lists every
 * page whose revision changed, with a link to the wiki's diff, as the review's starting point.
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { datasetDir } from "../config";
import { fetchText } from "../lib/http";
import { getPages, type WikiPage } from "../sources/wiki";

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

interface BundlePage { title: string; pageid?: number; revid: number; timestamp: string; content: string; sha256: string }
interface Bundle { schema: 1; dataset: string; patch: string; pages: BundlePage[]; gameData?: { url: string; sha256: string } }

export interface ChangedPage { bundle: string; title: string; from: number; to: number; diff: string }

const diffUrl = (title: string, from: number, to: number) =>
  `https://wiki.leagueoflegends.com/en-us/index.php?${new URLSearchParams({ title, diff: String(to), oldid: String(from) })}`;

/** The previous bundle's pages at their current revisions; the same fields, in the same order. */
export function rebundle(previous: Bundle, current: ReadonlyMap<string, WikiPage>, dataset: string, patch: string, bundle: string): { bundle: Bundle; changed: ChangedPage[] } {
  const changed: ChangedPage[] = [];
  const pages = previous.pages.map((page): BundlePage => {
    const now = current.get(page.title);
    if (!now) throw new Error(`${bundle}: ${page.title} wasn't downloaded`);
    if (now.revid !== page.revid) changed.push({ bundle, title: page.title, from: page.revid, to: now.revid, diff: diffUrl(page.title, page.revid, now.revid) });
    return { title: page.title, ...(page.pageid !== undefined ? { pageid: now.pageid } : {}), revid: now.revid, timestamp: now.timestamp, content: now.content, sha256: sha256(now.content) };
  });
  return { bundle: { ...previous, dataset, patch, pages }, changed };
}

export function reportMarkdown(dataset: string, from: string, changed: readonly ChangedPage[], perksChanged: boolean): string {
  const lines = [`# Rune sources for ${dataset}`, "", `Rebuilt from ${from}'s bundles. Their review tables (pipeline/runes/effects.ts, shardRules.ts) take the new revisions, hashes and dataset once each change below is read.`, ""];
  lines.push(perksChanged ? "- The client perks file changed: its hash needs review." : "- The client perks file is unchanged.");
  if (!changed.length) lines.push("- No wiki page changed.");
  for (const page of changed) lines.push(`- ${page.bundle}: [${page.title}](${page.diff}) ${page.from} → ${page.to}`);
  return `${lines.join("\n")}\n`;
}

function option(args: string[], flag: string): string | undefined {
  const at = args.indexOf(flag);
  return at >= 0 ? args[at + 1] : undefined;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dataset = option(args, "--dataset"), from = option(args, "--from");
  if (!dataset || !from || !/^\d+\.\d+$/.test(dataset) || !/^\d+\.\d+$/.test(from)) throw new Error("Usage: npm run fetch:rune-sources -- --dataset 16.25 --from 16.23");
  const manifest = JSON.parse(await readFile(path.join(datasetDir(dataset), "rune-sources", "manifest.json"), "utf8")) as { patch: string; communityDragonVersion: string };
  const read = async (file: string) => JSON.parse(await readFile(path.join(datasetDir(from), file), "utf8")) as Bundle;
  const combat = await read("rune-combat-sources.json"), shards = await read("rune-shard-sources.json");
  const garen = JSON.parse(await readFile(path.join(datasetDir(from), "garen-judgment-source.json"), "utf8")) as BundlePage;
  const titles = [...new Set([...combat.pages, ...shards.pages, garen].map((page) => page.title))];
  const { pages, missing } = await getPages(titles);
  if (missing.length) throw new Error(`Missing wiki pages: ${missing.join(", ")}`);
  const current = new Map(pages.map((page) => [page.title, page]));
  const perksUrl = `https://raw.communitydragon.org/${manifest.communityDragonVersion}/game/perks.cdtb.bin.json`;
  const perks = await fetchText(perksUrl);
  const nextCombat = rebundle(combat, current, dataset, manifest.patch, "combat");
  nextCombat.bundle.gameData = { url: perksUrl, sha256: sha256(perks) };
  const nextShards = rebundle(shards, current, dataset, manifest.patch, "shards");
  const g = current.get(garen.title)!;
  const out = datasetDir(dataset);
  const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
  await writeFile(path.join(out, "rune-combat-sources.json"), json(nextCombat.bundle));
  await writeFile(path.join(out, "rune-shard-sources.json"), json(nextShards.bundle));
  await writeFile(path.join(out, "rune-game-perks.json"), perks);
  await writeFile(path.join(out, "garen-judgment-source.json"), json({ title: g.title, pageid: g.pageid, revid: g.revid, timestamp: g.timestamp, sha256: sha256(g.content), content: g.content }));
  const changed = [...nextCombat.changed, ...nextShards.changed];
  const report = reportMarkdown(dataset, from, changed, combat.gameData?.sha256 !== sha256(perks));
  const reportFile = option(args, "--report");
  if (reportFile) await writeFile(reportFile, report);
  else process.stdout.write(report);
  console.log(`[rune-sources] ${dataset}: ${combat.pages.length} combat and ${shards.pages.length} shard pages, ${changed.length} changed since ${from}`);
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join("runes", "sourceBundles.ts"))) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}

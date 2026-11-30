/**
 * npm run watch:sources -- [--dataset 16.21] [--out report.md] [--json report.json]
 *
 * Patch monitoring (docs/IMPROVEMENT_ROADMAP.md step 8): checks every source the dataset pins
 * against what the sources serve now, and reports what changed, for review before a refetch.
 *
 * - Every wiki page the dataset's files pin, by title and revision (wiki-revisions.json and
 *   every {title, revid} in the parsed data: ability records, pets, items, summoner spells,
 *   runes, shards), against the page's latest revision, each changed page with a link to the
 *   wiki's diff between the two.
 * - Data Dragon's latest version and Community Dragon's content version, against the manifest's.
 * - What a change feeds: a champion's pages feed that champion's kit, so its pairings would be
 *   computed again on the next refresh (the incremental refresh's kit keys); the item, spell and
 *   rune pages feed every pairing of the matrices that read them.
 *
 * It changes nothing: refetching (npm run fetch) and rebuilding stay a reviewed step. With
 * $GITHUB_STEP_SUMMARY set, the report goes there too (.github/workflows/watch.yml).
 */
import { appendFile, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { DATA_DIR, REPO_ROOT, WIKI_BASE, datasetDir } from "../config";
import { latestDataset } from "../datasets";
import type { Manifest } from "../manifest";
import * as cdragon from "../sources/cdragon";
import * as ddragon from "../sources/ddragon";
import * as wiki from "../sources/wiki";

/** Files of results and reports, which quote no sources of their own. */
const SKIPPED = /^(simulated.*|rankings|rune-pages)\.json$/;

export interface Pin {
  title: string;
  revid: number;
  /** The dataset files that pin it, relative to the dataset directory. */
  files: string[];
}

export type Area = "championData" | "items" | "spells" | "runes" | "champion" | "rules";

/** The areas in the order a page is listed under the first it feeds. */
export const AREAS: readonly Area[] = ["championData", "items", "spells", "runes", "champion", "rules"];

export interface ChangedPage extends Pin {
  latest: number;
  timestamp: string;
  /** What it feeds, the first being the one it's listed under. */
  areas: Area[];
  /** The champion whose kit it feeds, for a champion's page. */
  champion?: string;
  diff: string;
}

/** A revision pinned in the code: curated text that quotes a page as it was, to review when the page changes. */
export interface CodePin {
  title: string;
  revid: number;
  /** Repository-relative file and 1-based line of the revision. */
  file: string;
  line: number;
}

export interface WatchReport {
  dataset: string;
  patch: string;
  checkedAt: string;
  pages: number;
  changed: ChangedPage[];
  missing: string[];
  ddragon: { pinned: string; latest: string };
  cdragon: { pinned: string; latest: string };
  /** Curated code whose quoted page has changed: a refetch's build stops on these until reviewed. */
  codePins?: Array<CodePin & { latest: number; diff: string }>;
}

function option(args: string[], flag: string): string | undefined {
  const at = args.indexOf(flag);
  return at >= 0 ? args[at + 1] : undefined;
}

async function jsonFiles(dir: string, base = dir): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = await Promise.all(entries.map(async (entry) => {
    const location = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "reports" ? [] : jsonFiles(location, base);
    return entry.name.endsWith(".json") && !SKIPPED.test(entry.name) ? [path.relative(base, location).replaceAll(path.sep, "/")] : [];
  }));
  return found.flat().sort();
}

/** Every {title, revid} a parsed value holds, at any depth. */
export function pinsIn(value: unknown, found: Array<{ title: string; revid: number }> = []): Array<{ title: string; revid: number }> {
  if (Array.isArray(value)) for (const item of value) pinsIn(item, found);
  else if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.title === "string" && typeof record.revid === "number") found.push({ title: record.title, revid: record.revid });
    for (const item of Object.values(record)) pinsIn(item, found);
  }
  return found;
}

/** The dataset's pinned pages: one entry per title and revision, with the files that pin it. */
export async function datasetPins(dir: string): Promise<Pin[]> {
  const pins = new Map<string, Pin>();
  const add = (title: string, revid: number, file: string) => {
    const key = `${title}\u0000${revid}`;
    const pin = pins.get(key) ?? { title, revid, files: [] };
    if (!pin.files.includes(file)) pin.files.push(file);
    pins.set(key, pin);
  };
  for (const file of await jsonFiles(dir)) {
    const value = JSON.parse(await readFile(path.join(dir, file), "utf8")) as unknown;
    if (file === "wiki-revisions.json") {
      for (const [title, revid] of Object.entries(value as Record<string, number>)) add(title, revid, file);
    } else {
      for (const pin of pinsIn(value)) add(pin.title, pin.revid, file);
    }
  }
  return [...pins.values()].sort((a, b) => (a.title < b.title ? -1 : a.title > b.title ? 1 : a.revid - b.revid));
}

/** What a pinned page feeds, by its title and the files that pin it, in AREAS order. */
export function areasOf(pin: Pin, champions: ReadonlyMap<string, string>): { areas: Area[]; champion?: string } {
  const areas = new Set<Area>();
  if (pin.title === "Module:ChampionData/data") areas.add("championData");
  if (pin.title.startsWith("Module:ItemData") || pin.files.includes("items.json")) areas.add("items");
  if (pin.title === "Module:SpellData/data" || pin.files.includes("summoners.json")) areas.add("spells");
  if (pin.files.some((file) => file.startsWith("rune"))) areas.add("runes");
  const own = pin.files.map((file) => /^(?:abilities|pets)\/(.+)\.json$/.exec(file)?.[1]).find((id) => id !== undefined);
  const data = /^Template:Data (.+?)\//.exec(pin.title);
  const champion = own ?? champions.get(data?.[1] ?? pin.title);
  if (champion) areas.add("champion");
  if (areas.size === 0) areas.add("rules");
  return { areas: AREAS.filter((area) => areas.has(area)), ...(champion ? { champion } : {}) };
}

/** The code the build and the kits quote pages in. */
export const CODE_ROOTS = ["kits", "items", "runes", "summoners", "engine", "pipeline"];

/**
 * Every revision pinned in source code: `revid: N` (or `"revid": N`) with the title of the
 * same object (`title: "..."` before it) or the map key it sits under (`"Title": { revid: N`).
 */
export function codePinsIn(file: string, source: string): CodePin[] {
  const found: CodePin[] = [];
  for (const match of source.matchAll(/"?revid"?\s*:\s*(\d{6,8})/g)) {
    const before = source.slice(Math.max(0, match.index - 400), match.index);
    const key = /"([^"\n]+)":\s*\{\s*$/.exec(before);
    const titled = [...before.matchAll(/"?title"?\s*:\s*"([^"\n]+)"/g)].at(-1);
    // A title belongs to this object only if no other object closed between them.
    const title = key?.[1] ?? (titled && !before.slice(titled.index).includes("}") ? titled[1] : undefined);
    if (!title) continue;
    found.push({ title, revid: Number(match[1]), file, line: source.slice(0, match.index).split("\n").length });
  }
  return found;
}

async function sourceFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => {
    const location = path.join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(location) : entry.name.endsWith(".ts") ? [location] : [];
  }))).flat();
}

export async function codePins(root: string): Promise<CodePin[]> {
  const files = (await Promise.all(CODE_ROOTS.map((dir) => sourceFiles(path.join(root, dir))))).flat().sort();
  const pins: CodePin[] = [];
  for (const file of files) {
    const relative = path.relative(root, file).replaceAll(path.sep, "/");
    if (relative === "pipeline/cli/watchSources.ts") continue;
    pins.push(...codePinsIn(relative, await readFile(file, "utf8")));
  }
  return pins;
}

export const diffUrl = (title: string, from: number, to: number) => `${WIKI_BASE}index.php?${new URLSearchParams({ title, diff: String(to), oldid: String(from) })}`;

export function reportMarkdown(report: WatchReport): string {
  const lines = [`# Source changes since dataset ${report.dataset} (patch ${report.patch})`, "", `Checked ${report.checkedAt}: ${report.pages} pinned wiki pages, Data Dragon and Community Dragon.`, ""];
  const versions = [
    ["Data Dragon", report.ddragon],
    ["Community Dragon", report.cdragon],
  ] as const;
  for (const [name, { pinned, latest }] of versions) lines.push(`- ${name}: ${pinned === latest ? `${pinned}, unchanged` : `**${latest}** (the dataset has ${pinned})`}`);
  lines.push("");
  if (report.changed.length === 0 && report.missing.length === 0) {
    lines.push("No pinned wiki page has changed.");
    return `${lines.join("\n")}\n`;
  }
  const champions = [...new Set(report.changed.flatMap((page) => (page.champion ? [page.champion] : [])))].sort();
  const feeds = (area: Area) => report.changed.some((page) => page.areas.includes(area));
  lines.push(`${report.changed.length} pinned wiki pages have newer revisions.`, "");
  lines.push("## What a refetch would recompute", "");
  if (feeds("championData")) lines.push("- The champion data module changed: every champion's base stats read it, so every pairing of every matrix.");
  lines.push(champions.length ? `- ${champions.length} champions' kits change, so their pairings would be computed again: ${champions.join(", ")}.` : "- No champion's own pages changed.");
  if (feeds("items")) lines.push("- Item pages changed: every pairing of both build matrices reads them.");
  if (feeds("spells")) lines.push("- Summoner spell pages changed: every pairing of both build matrices reads them.");
  if (feeds("runes")) lines.push("- Rune pages changed: every pairing of every matrix plays the stored rune pages.");
  if (feeds("rules")) lines.push("- Rule and glossary pages changed: check what quotes them before refetching.");
  lines.push("");
  const titles: Record<Area, string> = { championData: "Champion data", items: "Items", spells: "Summoner spells", runes: "Runes", champion: "Champions", rules: "Rules and glossary" };
  for (const area of AREAS) {
    const pages = report.changed.filter((page) => page.areas[0] === area);
    if (pages.length === 0) continue;
    lines.push(`## ${titles[area]} (${pages.length})`, "");
    for (const page of pages) {
      const also = page.areas.slice(1).map((other) => (other === "champion" ? page.champion! : titles[other].toLowerCase()));
      lines.push(`- [${page.title}](${page.diff}): ${page.revid} → ${page.latest} (${page.timestamp.slice(0, 10)})${area === "champion" ? `, ${page.champion}` : ""}${also.length ? `; also feeds ${also.join(", ")}` : ""}`);
    }
    lines.push("");
  }
  if (report.codePins?.length) {
    lines.push(`## Curated text in the code to review (${report.codePins.length})`, "", "These quote a page at a revision that has changed since; a refetch's build stops on the ones it checks until they're reviewed.", "");
    for (const pin of report.codePins) lines.push(`- \`${pin.file}:${pin.line}\`: [${pin.title}](${pin.diff}) ${pin.revid} → ${pin.latest}`);
    lines.push("");
  }
  if (report.missing.length) lines.push("## Pages the wiki no longer has", "", ...report.missing.map((title) => `- ${title}`), "");
  return `${lines.join("\n")}\n`;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dataset = option(args, "--dataset") ?? (await latestDataset(DATA_DIR, "manifest.json"));
  const dir = datasetDir(dataset);
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8")) as Manifest;
  const championRecords = (JSON.parse(await readFile(path.join(dir, "champions.json"), "utf8")) as { champions: Array<{ id: string; name: string }> }).champions;
  const champions = new Map(championRecords.flatMap((champion) => [[champion.name, champion.id], [champion.id, champion.id]] as Array<[string, string]>));
  const pins = await datasetPins(dir);
  const inCode = await codePins(REPO_ROOT);
  const titles = [...new Set([...pins.map((pin) => pin.title), ...inCode.map((pin) => pin.title)])];
  console.error(`[watch] ${titles.length} pinned wiki pages in ${dataset}`);
  const [{ revisions, missing }, latestDDragon, latestCDragon] = await Promise.all([wiki.latestRevisions(titles), ddragon.latestVersion(), cdragon.contentVersion()]);
  const changed: ChangedPage[] = [];
  for (const pin of pins) {
    const latest = revisions.get(pin.title);
    if (!latest || latest.revid === pin.revid) continue;
    changed.push({ ...pin, latest: latest.revid, timestamp: latest.timestamp, ...areasOf(pin, champions), diff: diffUrl(pin.title, pin.revid, latest.revid) });
  }
  const staleCode = inCode.flatMap((pin) => {
    const latest = revisions.get(pin.title);
    return latest && latest.revid !== pin.revid ? [{ ...pin, latest: latest.revid, diff: diffUrl(pin.title, pin.revid, latest.revid) }] : [];
  });
  const report: WatchReport = {
    dataset, patch: manifest.patch, checkedAt: new Date().toISOString(), pages: titles.length, changed, missing: missing.sort(),
    ddragon: { pinned: manifest.ddragon.version, latest: latestDDragon },
    cdragon: { pinned: manifest.cdragon.version, latest: latestCDragon },
    codePins: staleCode,
  };
  const markdown = reportMarkdown(report);
  const out = option(args, "--out");
  if (out) await writeFile(out, markdown);
  else process.stdout.write(markdown);
  const json = option(args, "--json");
  if (json) await writeFile(json, `${JSON.stringify(report, null, 1)}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, markdown);
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join("cli", "watchSources.ts"))) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}

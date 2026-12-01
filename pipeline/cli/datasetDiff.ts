/**
 * npm run diff:datasets -- --from 16.21 --to 16.23 [--to-dir path] [--out report.md]
 *
 * What a new patch changes in the parsed data the simulator reads (docs/IMPROVEMENT_ROADMAP.md
 * step 8), for review before a dataset moves: every champion's base stats, every ability's
 * values and flags, every item's gold, stats and effects, and every summoner spell, compared
 * value by value between two datasets, provenance (revisions, versions, URLs) left out. Where
 * patch monitoring (watchSources.ts) says which pages changed, this says what changed in them.
 *
 * `--from-dir` and `--to-dir` read a dataset from elsewhere, such as a rehearsal's worktree.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { datasetDir } from "../config";
import { withoutProvenance } from "../sim/pairKeys";

export interface Change {
  path: string;
  from: unknown;
  to: unknown;
}

/** Leaf changes between two values, by path; arrays of plain values compare whole. */
export function changes(a: unknown, b: unknown, at = ""): Change[] {
  const plain = (value: unknown) => value === null || typeof value !== "object";
  const flatArray = (value: unknown) => Array.isArray(value) && value.every(plain);
  if (plain(a) || plain(b) || flatArray(a) || flatArray(b) || Array.isArray(a) !== Array.isArray(b)) {
    return JSON.stringify(a) === JSON.stringify(b) ? [] : [{ path: at, from: a, to: b }];
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    const found: Change[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) found.push(...changes(a[i], b[i], `${at}[${i}]`));
    return found;
  }
  const x = a as Record<string, unknown>, y = b as Record<string, unknown>;
  const keys = [...new Set([...Object.keys(x), ...Object.keys(y)])].sort();
  return keys.flatMap((key) => changes(x[key], y[key], at ? `${at}.${key}` : key));
}

/** Two keyed lists compared: what was added, removed, and each changed entry's changes. */
export function compareBy<T>(from: readonly T[], to: readonly T[], key: (entry: T) => string, view: (entry: T) => unknown) {
  const before = new Map(from.map((entry) => [key(entry), entry]));
  const after = new Map(to.map((entry) => [key(entry), entry]));
  const added = [...after.keys()].filter((k) => !before.has(k)).sort();
  const removed = [...before.keys()].filter((k) => !after.has(k)).sort();
  const changed = [...after.keys()].filter((k) => before.has(k)).sort()
    .map((k) => ({ key: k, changes: changes(withoutProvenance(view(before.get(k)!)), withoutProvenance(view(after.get(k)!))) }))
    .filter((entry) => entry.changes.length > 0);
  return { added, removed, changed };
}

const show = (value: unknown) => {
  if (value === undefined) return "none";
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return text.length > 90 ? `${text.slice(0, 87)}…` : text;
};

/** A series' values in a field's change, shown by the field's text when it has one. */
function fieldLine(change: Change): string {
  return `\`${change.path}\`: ${show(change.from)} → ${show(change.to)}`;
}

interface Ability { champion: string; kind: string; name: string; ranks?: number; fields?: unknown; flags?: unknown; parts?: Array<{ text?: string }> }
interface Item { name: string; kind: string; gold: number; stats: unknown; effects?: Array<{ name?: string; text?: string }>; limits?: unknown; groups?: unknown }
interface Spell { name: string; cooldown?: unknown; range?: unknown; text?: string; values?: unknown }
interface Champion { id: string; name: string; resource?: string; rangeType?: string; forms: Array<{ id: string; stats: unknown }> }

async function readJson<T>(file: string): Promise<T | undefined> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

export async function datasetDiff(fromDir: string, toDir: string): Promise<string> {
  const [fromChampions, toChampions] = await Promise.all([readJson<{ patch: string; champions: Champion[] }>(path.join(fromDir, "champions.json")), readJson<{ patch: string; champions: Champion[] }>(path.join(toDir, "champions.json"))]);
  if (!fromChampions || !toChampions) throw new Error("Both datasets need champions.json");
  const lines = [`# Parsed data changes, patch ${fromChampions.patch} → ${toChampions.patch}`, ""];
  const summary: string[] = [];
  const body: string[] = [];

  const champions = compareBy(fromChampions.champions, toChampions.champions, (c) => c.id, (c) => ({ resource: c.resource, rangeType: c.rangeType, forms: c.forms.map((f) => ({ id: f.id, stats: f.stats })) }));
  summary.push(`- Champions: ${champions.changed.length} with changed base stats${champions.added.length ? `, ${champions.added.length} new (${champions.added.join(", ")})` : ""}${champions.removed.length ? `, ${champions.removed.length} gone` : ""}.`);
  if (champions.changed.length) {
    body.push("## Base stats", "");
    for (const entry of champions.changed) body.push(`- **${entry.key}**: ${entry.changes.map(fieldLine).join("; ")}`);
    body.push("");
  }

  const ids = (await readdir(path.join(toDir, "abilities"))).filter((file) => file.endsWith(".json")).map((file) => file.replace(/\.json$/, "")).sort();
  const abilityLines: string[] = [];
  let abilityCount = 0, textOnly = 0;
  for (const id of ids) {
    const before = (await readJson<Ability[]>(path.join(fromDir, "abilities", `${id}.json`))) ?? [];
    const after = (await readJson<Ability[]>(path.join(toDir, "abilities", `${id}.json`))) ?? [];
    const values = compareBy(before, after, (a) => `${a.kind} ${a.name}`, (a) => ({ ranks: a.ranks, fields: a.fields, flags: a.flags }));
    const texts = compareBy(before, after, (a) => `${a.kind} ${a.name}`, (a) => (a.parts ?? []).map((part) => part.text));
    const textChanged = texts.changed.map((entry) => entry.key).filter((key) => !values.changed.some((entry) => entry.key === key));
    if (!values.changed.length && !values.added.length && !values.removed.length && !textChanged.length) continue;
    abilityCount += values.changed.length;
    textOnly += textChanged.length;
    abilityLines.push(`### ${id}`, "");
    for (const entry of values.changed) abilityLines.push(`- ${entry.key}: ${entry.changes.map(fieldLine).join("; ")}`);
    for (const key of values.added) abilityLines.push(`- ${key}: new`);
    for (const key of values.removed) abilityLines.push(`- ${key}: gone`);
    if (textChanged.length) abilityLines.push(`- Description text only: ${textChanged.join(", ")}`);
    abilityLines.push("");
  }
  summary.push(`- Abilities: ${abilityCount} with changed values or flags, ${textOnly} with changed description text only.`);
  if (abilityLines.length) body.push("## Abilities", "", ...abilityLines);

  const [fromItems, toItems] = await Promise.all([readJson<{ items: Item[] }>(path.join(fromDir, "items.json")), readJson<{ items: Item[] }>(path.join(toDir, "items.json"))]);
  if (fromItems && toItems) {
    const items = compareBy(fromItems.items, toItems.items, (i) => i.name, (i) => ({ kind: i.kind, gold: i.gold, stats: i.stats, effects: (i.effects ?? []).map((e) => ({ name: e.name, text: e.text })), limits: i.limits, groups: i.groups }));
    summary.push(`- Items: ${items.changed.length} changed${items.added.length ? `, ${items.added.length} new (${items.added.join(", ")})` : ""}${items.removed.length ? `, ${items.removed.length} gone (${items.removed.join(", ")})` : ""}.`);
    if (items.changed.length || items.added.length || items.removed.length) {
      body.push("## Items", "");
      for (const entry of items.changed) body.push(`- **${entry.key}**: ${entry.changes.map(fieldLine).join("; ")}`);
      body.push("");
    }
  } else summary.push("- Items: not in both datasets (npm run build:items).");

  const [fromSpells, toSpells] = await Promise.all([readJson<{ spells: Spell[] }>(path.join(fromDir, "summoners.json")), readJson<{ spells: Spell[] }>(path.join(toDir, "summoners.json"))]);
  if (fromSpells && toSpells) {
    const spells = compareBy(fromSpells.spells, toSpells.spells, (s) => s.name, (s) => ({ cooldown: s.cooldown, range: s.range, text: s.text, values: s.values }));
    summary.push(`- Summoner spells: ${spells.changed.length} changed.`);
    if (spells.changed.length) {
      body.push("## Summoner spells", "");
      for (const entry of spells.changed) body.push(`- **${entry.key}**: ${entry.changes.map(fieldLine).join("; ")}`);
      body.push("");
    }
  } else summary.push("- Summoner spells: not in both datasets (npm run build:summoners).");

  return `${[...lines, ...summary, "", ...body].join("\n").trimEnd()}\n`;
}

function option(args: string[], flag: string): string | undefined {
  const at = args.indexOf(flag);
  return at >= 0 ? args[at + 1] : undefined;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const from = option(args, "--from-dir") ?? datasetDir(option(args, "--from") ?? "");
  const to = option(args, "--to-dir") ?? datasetDir(option(args, "--to") ?? "");
  const report = await datasetDiff(from, to);
  const out = option(args, "--out");
  if (out) await writeFile(out, report);
  else process.stdout.write(report);
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join("cli", "datasetDiff.ts"))) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}

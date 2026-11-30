/**
 * The stored rune pages as the plain-stat duels play them (runes/pageData.ts): the rune catalog,
 * the compiled combat rules and shard rules, and each champion's page from
 * data/<dataset>/rune-pages.json. Undefined for a dataset without stored pages.
 */
import { access } from "node:fs/promises";
import path from "node:path";
import type { RunePageData } from "../../runes/pageData";
import type { ShardRules } from "../../runes/shardRules";
import { datasetDir } from "../config";
import { loadRuneCatalog } from "./catalog";
import { loadCombatRuneRules } from "./effects";
import { loadShardRules } from "./shardRules";
import { loadStoredPages } from "./storedPages";

export interface PlainPages {
  data: RunePageData;
  shards: { catalog: RunePageData["catalog"]; rules: ShardRules };
}

export async function loadPlainPages(dataset: string): Promise<PlainPages | undefined> {
  const dir = datasetDir(dataset);
  try {
    await access(path.join(dir, "rune-pages.json"));
  } catch {
    return undefined;
  }
  const catalog = await loadRuneCatalog(path.join(dir, "rune-sources"));
  const file = await loadStoredPages(dataset, catalog);
  const data: RunePageData = {
    schema: 1, dataset, patch: file.patch, catalog, combat: await loadCombatRuneRules(dataset, catalog),
    pages: Object.fromEntries(Object.entries(file.pages).map(([id, entry]) => [id, entry.page])), state: file.method.state,
  };
  return { data, shards: { catalog, rules: await loadShardRules(dataset, catalog) } };
}

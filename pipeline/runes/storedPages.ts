/** The stored rune pages (data/<dataset>/rune-pages.json) and what reading them needs. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PURCHASED_ADAPTIVE_RUNE_IDS } from "../../runes/buildReading";
import type { RuneCatalog } from "../../runes/catalog";
import { validateRunePage, type RunePage } from "../../runes/pages";
import { datasetDir } from "../config";

/** data/<dataset>/rune-pages.json: each champion's page, as pipeline/cli/runePages.ts found it. */
export interface PagesFile {
  schema: 1;
  dataset: string;
  patch: string;
  /** How the pages were chosen. */
  method: { sampleSize: number; buildMatrix: string; state: readonly string[] };
  /** `inputs`: the key of what the search read (pipeline/sim/pairKeys.ts pageKey); a later search with the same key keeps the page. */
  pages: Record<string, { page: RunePage; score: number; screened: number; inputs?: string }>;
}

/** The dataset's stored pages, each checked against the source layout. */
export async function loadStoredPages(dataset: string, catalog?: RuneCatalog): Promise<PagesFile> {
  const file = JSON.parse(await readFile(path.join(datasetDir(dataset), "rune-pages.json"), "utf8")) as PagesFile;
  if (file.schema !== 1 || file.dataset !== dataset) throw new Error(`rune-pages.json is not for dataset ${dataset}`);
  if (catalog) {
    for (const [id, entry] of Object.entries(file.pages)) {
      const checked = validateRunePage(catalog, entry.page);
      if (!checked.valid) throw new Error(`${id}'s stored rune page is not legal: ${checked.issues.join("; ")}`);
    }
  }
  return file;
}

/** The runes of a page, keystone first, and its shards. */
export function pageRunes(page: RunePage): number[] {
  return [...page.primary, ...page.secondary];
}

/** Whether a page compares purchased AD with AP, and so needs a reviewed build with items. */
export function pageNeedsReview(page: RunePage): boolean {
  return pageRunes(page).some((id) => PURCHASED_ADAPTIVE_RUNE_IDS.includes(id)) || page.shards.includes(5008);
}

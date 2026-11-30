/**
 * The stored rune pages (data/<dataset>/rune-pages.json, pipeline/runes/pageSearch.ts) in the
 * build matrices: each side plays its champion's page, with the stored game state
 * (runes/pageState.ts), and the build search then finds its items and summoner spells around it.
 *
 * A page with a purchased-stat adaptive rune or the adaptive shard compares purchased AD with AP,
 * which the adaptive review (itemEligibility.ts) allows only for builds without the items it
 * can't yet qualify. Such a side searches its builds without them, and the review covers its
 * whole remaining pool; a kit whose forms differ in base AD leaves Sterak's Gage out too, as the
 * adaptive shard can't follow Claws across forms.
 */
import { access } from "node:fs/promises";
import path from "node:path";
import type { FighterSpec } from "../../engine/sim/spec";
import { HELD_ITEM_RUNE_IDS } from "../../runes/buildReading";
import type { RuneCatalog } from "../../runes/catalog";
import type { CombatRuneRules } from "../../runes/effectRules";
import { equipRuneEffects, runeMatchupSpecs, type EquippedRuneEffects } from "../../runes/effects";
import type { RunePage } from "../../runes/pages";
import { storedRuneState } from "../../runes/pageState";
import type { ShardRules } from "../../runes/shardRules";
import { equipShards, type ShardSelection } from "../../runes/shards";
import { datasetDir } from "../config";
import { findItem } from "../itemData";
import type { ItemCatalog } from "../items/records";
import { loadRuneCatalog } from "./catalog";
import { loadCombatRuneRules } from "./effects";
import { ADAPTIVE_UNSUPPORTED_ITEMS, type AdaptiveItemEligibility, reviewAdaptiveItemBuild } from "./itemEligibility";
import { loadStoredPages, pageNeedsReview, pageRunes } from "./storedPages";
import { loadShardRules } from "./shardRules";

export const STERAKS = "Sterak's Gage";

export interface MatrixPages {
  runes: RuneCatalog;
  combat: CombatRuneRules;
  shards: ShardRules;
  pages: Record<string, RunePage>;
  /** The adaptive review of the search pool without the unsupported items, and without Sterak's Gage too. */
  reviewed: { pool: AdaptiveItemEligibility; withoutSteraks: AdaptiveItemEligibility };
}

/** A side of a pairing as the build matrix holds it. */
export interface MatrixSide {
  id: string;
  spec: FighterSpec;
  adaptiveType: "Physical" | "Magic";
}

/** A pairing's sides with their pages, and the items each side's build search leaves out. */
export interface PagedPairing {
  specs: [FighterSpec, FighterSpec];
  excluded: [string[], string[]];
}

/** The review of every legendary and boots the search may give a side, Tears in stacked form. */
async function reviewPool(items: ItemCatalog, leave: readonly string[]): Promise<AdaptiveItemEligibility> {
  const held = new Map<string, string>();
  for (const record of items.items) {
    if (record.kind !== "legendary" && record.kind !== "boots") continue;
    if (leave.includes(record.name)) continue;
    const form = record.transformsInto ? findItem(items, record.transformsInto).name : record.name;
    if (!held.has(form)) held.set(form, record.name);
  }
  return reviewAdaptiveItemBuild(items, [...held.values()], { stacked: true });
}

/** The dataset's stored pages for the build matrices, or undefined when it has none. */
export async function loadMatrixPages(dataset: string, items: ItemCatalog): Promise<MatrixPages | undefined> {
  const dir = datasetDir(dataset);
  try {
    await access(path.join(dir, "rune-pages.json"));
  } catch {
    return undefined;
  }
  const runes = await loadRuneCatalog(path.join(dir, "rune-sources"));
  const file = await loadStoredPages(dataset, runes);
  const pages = Object.fromEntries(Object.entries(file.pages).map(([id, entry]) => [id, entry.page]));
  for (const [id, page] of Object.entries(pages)) {
    if (pageRunes(page).some((rune) => HELD_ITEM_RUNE_IDS.includes(rune))) throw new Error(`${id}'s stored page holds a rune that reads the build being searched`);
  }
  return {
    runes, combat: await loadCombatRuneRules(dataset, runes), shards: await loadShardRules(dataset, runes), pages,
    reviewed: { pool: await reviewPool(items, ADAPTIVE_UNSUPPORTED_ITEMS), withoutSteraks: await reviewPool(items, [...ADAPTIVE_UNSUPPORTED_ITEMS, STERAKS]) },
  };
}

const formsDifferInBaseAd = (spec: FighterSpec) => new Set(Object.values(spec.forms ?? { main: spec }).map((form) => form.base.ad)).size > 1;

/** The items a side's build search leaves out for its page. */
export function excludedFor(spec: FighterSpec, page: RunePage | undefined): string[] {
  if (!page || !pageNeedsReview(page)) return [];
  return formsDifferInBaseAd(spec) ? [...ADAPTIVE_UNSUPPORTED_ITEMS, STERAKS] : [...ADAPTIVE_UNSUPPORTED_ITEMS];
}

/** A side with its champion's page equipped, before items (as it is, without a page). */
function equipSide(side: MatrixSide, pages: MatrixPages): EquippedRuneEffects {
  const page = pages.pages[side.id];
  if (!page) return { spec: side.spec, selection: [], enemyHooks: [], evidence: [], assumptions: [] };
  const review = formsDifferInBaseAd(side.spec) ? pages.reviewed.withoutSteraks : pages.reviewed.pool;
  const withShards = equipShards(side.spec, page.shards as ShardSelection, pages.runes, pages.shards, {
    adaptiveType: side.adaptiveType, withItems: true, adaptiveItemEligibility: review,
  }).spec;
  const runes = pageRunes(page);
  return equipRuneEffects(withShards, runes, pages.runes, pages.combat, storedRuneState(pages.combat, runes, side.spec.resourceType));
}

/** Both sides with their pages, each holding the other's effects on it. */
export function pagedPairing(you: MatrixSide, enemy: MatrixSide, pages: MatrixPages): PagedPairing {
  return {
    specs: runeMatchupSpecs(equipSide(you, pages), equipSide(enemy, pages)),
    excluded: [excludedFor(you.spec, pages.pages[you.id]), excludedFor(enemy.spec, pages.pages[enemy.id])],
  };
}

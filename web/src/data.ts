/** The dataset the app reads, fetched once from data/ next to the page (pipeline/webData.ts writes it). */
import type { AbilityRecord, PetRecord, RuneRecord } from "../../engine/abilities";
import type { StatPrices } from "../../engine/budget";
import type { Glossary } from "../../engine/glossary";
import { type LedgerContext, ledgerContext } from "../../engine/ledger/index";
import type { KitProfile } from "../../engine/profiles";
import type { Champion, ChampionDataset } from "../../engine/types";
import { KITS } from "../../kits/champions/index";
import { BUILDS_FILES } from "../../engine/sim/buildFiles";
import { type PrecomputedBuilds, type PrecomputedMatchups, precomputedBuildsCurrent } from "../../engine/sim/precomputed";
import { precomputedCompatible } from "./sim/cache";
import { type StatShardData, validateStatShardData } from "../../runes/shardData";

export type SimulatedFile = PrecomputedMatchups;

export interface AppData {
  dataset: string;
  patch: string;
  /** Absolute URL of the dataset's folder, for the workers. */
  dataUrl: string;
  champions: Champion[];
  byId: Map<string, Champion>;
  profiles: Map<string, KitProfile>;
  ledger: LedgerContext;
  simulated: SimulatedFile;
  /** False for legacy, stale or incomplete precomputed matrices: the browser reruns them. */
  precomputedCompatible: boolean;
  /** Identity for result caches, including the current engine and parsed inputs. */
  simulationFingerprint: string;
  prices: StatPrices;
  /** Each champion's pets (turrets, Mist Walkers, ...), for the kits that use them. */
  pets: Map<string, PetRecord[]>;
  /** The runes the simulator models (Triple Tonic). */
  runes: RuneRecord[];
  /** Optional reviewed choices/rules for live plain-stat shard duels. */
  statShards?: StatShardData;
  /** Whether the dataset publishes each champion's stored rune page for the plain-stat duels. */
  runePages?: boolean;
  /** Champions with a simulator kit, by name. */
  kitIds: string[];
  /**
   * The duel results with item builds (npm run build:builds), when the dataset has them and
   * they are the current inputs': the build search is too slow to run in the browser.
   */
  builds?: PrecomputedBuilds;
  /** The build matrix with five items and boots, when the dataset has a current one. */
  boots?: PrecomputedBuilds;
  /** Where the builds' item records come from: the wiki module's revision and the Data Dragon version. */
  itemSources?: ItemSources;
}

/** Where the builds' items, summoner spells and runes come from, for the attribution. */
export interface ItemSources {
  title: string;
  revid: number;
  ddragon: string;
  /** The summoner spells' wiki module and revision. */
  spellData?: { title: string; revid: number };
}

/** The build format the main build matrix plays: six items. */
export const BUILDS_FORMAT = "sixItems";
/** The build format of the second matrix: five items and boots. */
export const BOOTS_FORMAT = "fiveItemsWithBoots";

const cache = new Map<string, Promise<unknown>>();

// This loader also runs in shared Node tests, whose types deliberately omit DOM.
const pageBaseURI = () => (globalThis as unknown as { document: { baseURI: string } }).document.baseURI;

function fetchJson<T>(path: string): Promise<T> {
  let found = cache.get(path);
  if (!found) {
    found = fetch(new URL(path, pageBaseURI()), { cache: "no-cache" } as Parameters<typeof fetch>[1]).then(async (response) => {
      if (!response.ok) throw new Error(`Couldn't load ${path} (${response.status})`);
      return response.json() as Promise<unknown>;
    });
    found.catch(() => cache.delete(path));
    cache.set(path, found);
  }
  return found as Promise<T>;
}

let app: Promise<AppData> | undefined;

export function loadAppData(): Promise<AppData> {
  app ??= (async () => {
    const index = await fetchJson<{ dataset: string; patch: string; simulationFingerprint?: string; buildsFingerprint?: string; buildFormats?: string[]; itemSources?: ItemSources; statShards?: boolean; runePages?: boolean }>("data/index.json");
    if (index.statShards !== undefined && typeof index.statShards !== "boolean") throw new Error("Invalid stat-shard availability in dataset index");
    const dir = `data/${index.dataset}/`;
    const [dataset, profiles, glossary, simulated, rules, pets, runes] = await Promise.all([
      fetchJson<ChampionDataset>(`${dir}champions.json`),
      fetchJson<KitProfile[]>(`${dir}profiles.json`),
      fetchJson<Glossary>(`${dir}glossary.json`),
      fetchJson<SimulatedFile>(`${dir}simulated.json`),
      fetchJson<{ statPrices: StatPrices }>(`${dir}rules.json`),
      fetchJson<Record<string, PetRecord[]>>(`${dir}pets.json`),
      fetchJson<RuneRecord[]>(`${dir}runes.json`),
    ]);
    const champions = [...dataset.champions].sort((a, b) => a.name.localeCompare(b.name));
    const byId = new Map(champions.map((champion) => [champion.id, champion]));
    const kitIds = Object.keys(KITS)
      .filter((id) => byId.has(id))
      .sort((a, b) => (byId.get(a)?.name ?? a).localeCompare(byId.get(b)?.name ?? b));
    // Optional: a dataset without builds, or with stale ones, shows plain stats only.
    const builds = index.buildsFingerprint ? await fetchJson<PrecomputedBuilds>(`${dir}simulated-builds.json`).catch(() => undefined) : undefined;
    const currentBuilds = builds && precomputedBuildsCurrent(builds, index.dataset, index.patch, index.buildsFingerprint, BUILDS_FORMAT, kitIds) ? builds : undefined;
    // The boots matrix, listed in the index when exported, shares the builds' inputs.
    const boots = index.buildsFingerprint && index.buildFormats?.includes(BOOTS_FORMAT) ? await fetchJson<PrecomputedBuilds>(`${dir}${BUILDS_FILES.fiveItemsWithBoots.matrix}`).catch(() => undefined) : undefined;
    const currentBoots = boots && precomputedBuildsCurrent(boots, index.dataset, index.patch, index.buildsFingerprint, BOOTS_FORMAT, kitIds) ? boots : undefined;
    const shardPath = `${dir}stat-shards.json`;
    const statShards = index.statShards ? await fetchJson<unknown>(shardPath)
      .then((raw) => validateStatShardData(raw, index.dataset, index.patch, index.simulationFingerprint))
      .catch((error: unknown) => { cache.delete(shardPath); throw error; }) : undefined;
    return {
      dataset: index.dataset,
      patch: index.patch,
      dataUrl: new URL(dir, pageBaseURI()).href,
      champions,
      byId,
      profiles: new Map(profiles.map((profile) => [profile.champion, profile])),
      ledger: ledgerContext(glossary),
      simulated,
      precomputedCompatible: precomputedCompatible(simulated, index.dataset, index.patch, index.simulationFingerprint, kitIds),
      simulationFingerprint: index.simulationFingerprint ?? "legacy",
      prices: rules.statPrices,
      pets: new Map(Object.entries(pets)),
      runes,
      ...(statShards ? { statShards } : {}),
      ...(statShards && index.runePages === true ? { runePages: true } : {}),
      kitIds,
      ...(currentBuilds ? { builds: currentBuilds } : {}),
      ...(currentBoots ? { boots: currentBoots } : {}),
      ...((currentBuilds || currentBoots) && index.itemSources ? { itemSources: index.itemSources } : {}),
    };
  })();
  app.catch(() => {
    app = undefined;
    // A failed advertised bundle can mean the index and payload came from two
    // deployment revisions. Retry the complete snapshot, including its index.
    cache.clear();
  });
  return app;
}

export function loadRecords(data: AppData, id: string): Promise<AbilityRecord[]> {
  return fetchJson<AbilityRecord[]>(`data/${data.dataset}/abilities/${id}.json`);
}

/** Finds a champion by id or name, ignoring case and punctuation. */
export function findChampion(data: AppData, query: string | undefined): Champion | undefined {
  if (!query) return undefined;
  const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const wanted = key(query);
  return data.champions.find((c) => key(c.id) === wanted || key(c.name) === wanted);
}

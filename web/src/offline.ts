/**
 * Offline access and installing the app (docs/IMPROVEMENT_ROADMAP.md step 11). The service
 * worker (public/sw.js) keeps every page, asset and data file the app fetches, network first,
 * so the app works offline with what it last fetched; saveForOffline fetches every data file
 * at once, so that every champion and matchup is there offline, not only those already seen.
 * What was saved, and with which model, is remembered here so the app can say which copy an
 * offline visit is reading.
 */
import { useEffect, useState } from "react";
import { BUILDS_FILES } from "../../engine/sim/buildFiles";
import type { AppData } from "./data";

const SAVED_KEY = "kit-counter-picker:offline";

export interface OfflineCopy {
  dataset: string;
  patch: string;
  /** The model the copy's results come from (AppData.simulationFingerprint). */
  fingerprint: string;
  savedAt: string;
  files: number;
}

export function registerOffline(): void {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Without a service worker the app still works online.
    });
  });
}

export function offlineSupported(): boolean {
  return typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof caches !== "undefined";
}

export function savedCopy(): OfflineCopy | undefined {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as OfflineCopy) : undefined;
  } catch {
    return undefined;
  }
}

/** Every file the app reads for this dataset: the index, the dataset's files, and each champion's abilities. */
export function datasetFiles(data: AppData): string[] {
  const dir = data.dataUrl;
  const files = ["champions.json", "rules.json", "glossary.json", "profiles.json", "simulated.json", "runes.json", "pets.json"];
  if (data.statShards) files.push("stat-shards.json");
  if (data.runePages) files.push("rune-pages.json");
  if (data.builds) files.push(BUILDS_FILES.sixItems.matrix);
  if (data.boots) files.push(BUILDS_FILES.fiveItemsWithBoots.matrix);
  return [new URL("../index.json", dir).href, ...files.map((file) => new URL(file, dir).href), ...data.champions.map((c) => new URL(`abilities/${c.id}.json`, dir).href)];
}

/**
 * Fetches every data file through the service worker, which keeps each, `parallel` at a time;
 * `onProgress` hears how many are done. Remembers what was saved once every file is in.
 */
export async function saveForOffline(data: AppData, onProgress: (done: number, total: number) => void, parallel = 6): Promise<OfflineCopy> {
  if (!offlineSupported()) throw new Error("This browser can't keep the app for offline use.");
  await navigator.serviceWorker.ready;
  const files = datasetFiles(data);
  let next = 0;
  let done = 0;
  const failed: string[] = [];
  const worker = async () => {
    while (next < files.length) {
      const url = files[next++]!;
      try {
        const response = await fetch(url, { cache: "no-cache" });
        if (!response.ok) failed.push(url);
        else await response.arrayBuffer();
      } catch {
        failed.push(url);
      }
      onProgress(++done, files.length);
    }
  };
  await Promise.all(Array.from({ length: parallel }, worker));
  if (failed.length) throw new Error(`${failed.length} of ${files.length} files couldn't be saved; try again when the connection is steady.`);
  const copy: OfflineCopy = { dataset: data.dataset, patch: data.patch, fingerprint: data.simulationFingerprint, savedAt: new Date().toISOString(), files: files.length };
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(copy));
  } catch {
    // The files are kept all the same; only the record of when is lost.
  }
  return copy;
}

/** Whether the browser is online, kept up to date. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

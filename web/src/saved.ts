/**
 * Saved comparisons, kept on this device (stored.ts): a matchup with the score it had and the
 * model it came from, so that a later visit can say whether the model, or the visitor's
 * settings, have changed since.
 */
import { useStoredList } from "./stored";

export const SAVED_KEY = "kit-counter-picker:saved";

export interface SavedComparison {
  you: string;
  enemy: string;
  savedAt: string;
  patch: string;
  dataset: string;
  /** The model the score came from: the build matrix's inputs for item builds, the simulation's for plain stats. */
  fingerprint: string;
  /** Which results the score is: "sixItems", "fiveItemsWithBoots" or "plain". */
  results: string;
  /** The counter score for `you`, when the results shown had one. */
  score?: number;
  /** The fight settings it was saved with (settings.fightKey). */
  settingsKey: string;
}

export function isSaved(value: unknown): value is SavedComparison {
  const v = value as Partial<SavedComparison> | null;
  return !!v && typeof v === "object" && typeof v.you === "string" && typeof v.enemy === "string" && typeof v.savedAt === "string"
    && typeof v.fingerprint === "string" && typeof v.results === "string" && typeof v.settingsKey === "string"
    && (v.score === undefined || typeof v.score === "number");
}

export function useSaved(): { saved: SavedComparison[]; save(entry: SavedComparison): void; remove(you: string, enemy: string): void; find(you: string, enemy: string): SavedComparison | undefined } {
  const [saved, set] = useStoredList(SAVED_KEY, isSaved);
  const same = (entry: SavedComparison, you: string, enemy: string) => entry.you === you && entry.enemy === enemy;
  return {
    saved,
    save: (entry) => set([entry, ...saved.filter((other) => !same(other, entry.you, entry.enemy))]),
    remove: (you, enemy) => set(saved.filter((entry) => !same(entry, you, enemy))),
    find: (you, enemy) => saved.find((entry) => same(entry, you, enemy)),
  };
}

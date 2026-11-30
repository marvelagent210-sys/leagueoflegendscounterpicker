/**
 * Lists the visitor keeps on this device (the champion pool, saved comparisons): read from and
 * written to localStorage, shared by every component that uses them and across open tabs.
 * Storage can be refused (private windows); the lists then hold until the page closes.
 */
import { useSyncExternalStore } from "react";

const listeners = new Map<string, Set<() => void>>();
const memory = new Map<string, string>();

function read(key: string): string | null {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function write(key: string, value: string): void {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch {
    // Kept in memory only.
  }
  for (const listener of listeners.get(key) ?? []) listener();
}

// Another tab's change: the browser's storage event (absent where there's no window, as in tests).
const scope = globalThis as unknown as { addEventListener?: (type: "storage", listener: (event: { key: string | null }) => void) => void };
scope.addEventListener?.("storage", (event) => {
  if (event.key) for (const listener of listeners.get(event.key) ?? []) listener();
});

/** A stored list: its current value, kept in sync, and a setter. `check` drops malformed entries. */
export function useStoredList<T>(key: string, check: (value: unknown) => value is T): [T[], (next: T[]) => void] {
  const raw = useSyncExternalStore(
    (listener) => {
      const set = listeners.get(key) ?? new Set();
      set.add(listener);
      listeners.set(key, set);
      return () => set.delete(listener);
    },
    () => read(key),
    () => null,
  );
  return [parseList(raw, check), (next) => write(key, JSON.stringify(next))];
}

const parsed = new Map<string, unknown[]>();

/** The list a stored string holds (the same array for the same string, as React's store needs). */
export function parseList<T>(raw: string | null, check: (value: unknown) => value is T): T[] {
  if (raw === null) return [];
  const known = parsed.get(raw);
  if (known) return known as T[];
  let list: T[] = [];
  try {
    const value = JSON.parse(raw) as unknown;
    list = Array.isArray(value) ? value.filter(check) : [];
  } catch {
    list = [];
  }
  parsed.set(raw, list);
  return list;
}

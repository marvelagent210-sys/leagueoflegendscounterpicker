/** The visitor's champion pool: the champions they play, kept on this device (stored.ts). */
import { useStoredList } from "./stored";

export const POOL_KEY = "kit-counter-picker:pool";

const isId = (value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length < 40;

export function usePool(): { pool: string[]; inPool(id: string): boolean; toggle(id: string): void; set(next: string[]): void } {
  const [pool, set] = useStoredList(POOL_KEY, isId);
  return {
    pool,
    inPool: (id) => pool.includes(id),
    toggle: (id) => set(pool.includes(id) ? pool.filter((entry) => entry !== id) : [...pool, id]),
    set,
  };
}

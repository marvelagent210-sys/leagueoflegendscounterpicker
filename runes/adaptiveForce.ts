import type { Unit } from "../engine/sim/state";

/** Shards retain the exact purchases they augment, including equal fractional values. */
export function purchasedAdaptiveType({ spec, memory }: Unit, rune: string): "Physical" | "Magic" {
  const ad = memory["rune-shards:purchased-ad"] ?? spec.bonus?.ad ?? 0;
  const ap = memory["rune-shards:purchased-ap"] ?? spec.bonus?.ap ?? 0;
  const tie = spec.adaptiveType;
  if (typeof ad !== "number" || !Number.isFinite(ad) || typeof ap !== "number" || !Number.isFinite(ap)
    || (tie !== "Physical" && tie !== "Magic")) {
    throw new Error(`${rune} needs finite plain-stat purchases and an explicit adaptive force tie type`);
  }
  return ad === ap ? tie : ad > ap ? "Physical" : "Magic";
}

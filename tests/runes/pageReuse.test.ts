import { describe, expect, it } from "vitest";
import { type PagePairing, pageKey } from "../../pipeline/sim/pairKeys";

describe("a stored rune page's key (pipeline/cli/runePages.ts keeps a page whose key is unchanged)", () => {
  const inputs = { shared: "shared", kits: { Annie: "annie", Garen: "garen", Jax: "jax" } };
  const pairing = (opponent: string, build = ["Rabadon's Deathcap"]): PagePairing => ({ opponent, mine: { build, spells: ["Flash", "Ignite"] }, theirs: { build: ["Sunfire Aegis"], spells: ["Flash", "Teleport"] } });
  const key = pageKey(inputs, "Annie", [pairing("Garen"), pairing("Jax")]);

  it("is the same for the same inputs", () => {
    expect(pageKey({ ...inputs, kits: { ...inputs.kits } }, "Annie", [pairing("Garen"), pairing("Jax")])).toBe(key);
  });

  it("changes with the champion's kit, a sampled opponent's kit, the shared inputs, a build, the spells or the sample", () => {
    expect(pageKey({ ...inputs, kits: { ...inputs.kits, Annie: "annie2" } }, "Annie", [pairing("Garen"), pairing("Jax")])).not.toBe(key);
    expect(pageKey({ ...inputs, kits: { ...inputs.kits, Jax: "jax2" } }, "Annie", [pairing("Garen"), pairing("Jax")])).not.toBe(key);
    expect(pageKey({ ...inputs, shared: "shared2" }, "Annie", [pairing("Garen"), pairing("Jax")])).not.toBe(key);
    expect(pageKey(inputs, "Annie", [pairing("Garen"), pairing("Jax", ["Luden's Echo"])])).not.toBe(key);
    expect(pageKey(inputs, "Annie", [pairing("Garen"), { ...pairing("Jax"), theirs: { build: ["Sunfire Aegis"], spells: ["Flash", "Ghost"] } }])).not.toBe(key);
    expect(pageKey(inputs, "Annie", [pairing("Garen")])).not.toBe(key);
  });

  it("doesn't change with a kit that neither side of the sample plays", () => {
    expect(pageKey({ ...inputs, kits: { ...inputs.kits, Zed: "zed" } }, "Annie", [pairing("Garen"), pairing("Jax")])).toBe(key);
  });

  it("refuses a kit it has no key for", () => {
    expect(() => pageKey(inputs, "Annie", [pairing("Zed")])).toThrow(/No page key for Zed/);
  });
});

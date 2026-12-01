import { spawnSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { REPO_ROOT } from "../../pipeline/config";
import { HELD_ITEM_RUNE_IDS, PURCHASED_ADAPTIVE_RUNE_IDS } from "../../runes/buildReading";
import { MANUAL_COMBAT_RUNE_IDS } from "../../runes/effectIds";

function duel(champions: [string, string], ...args: string[]) {
  return spawnSync(process.execPath, ["--import", path.join(REPO_ROOT, "node_modules/tsx/dist/loader.mjs"),
    path.join(REPO_ROOT, "pipeline/cli/duel.ts"), ...champions, "--dataset", "16.21", ...args],
  { cwd: REPO_ROOT, encoding: "utf8", timeout: 120_000 });
}
const score = (output: string) => /Counter score for \S+: ([-+][\d.]+)/.exec(output)?.[1];

describe("combat runes with item builds, summoner spells and the build search", () => {
  it("lists the runes that read the build among the implemented ones", () => {
    for (const id of [...PURCHASED_ADAPTIVE_RUNE_IDS, ...HELD_ITEM_RUNE_IDS]) expect(MANUAL_COMBAT_RUNE_IDS).toContain(id);
  });

  it("plays fixed builds and summoner spells with both sides' runes", () => {
    const items = ["--items", "Black Cleaver, Sterak's Gage, Plated Steelcaps", "--enemy-items", "Trinity Force, Plated Steelcaps"];
    const result = duel(["Darius", "Garen"], ...items, "--combat-runes", "8010,9111", "--enemy-combat-runes", "8112",
      "--spells", "Flash,Ignite", "--enemy-spells", "Flash,Ghost");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("Darius combat runes (partial selection): Conqueror (8010), Triumph (9111)");
    expect(result.stdout).toContain("Garen combat runes (partial selection): Electrocute (8112)");
    expect(result.stdout).toContain("Darius holds Black Cleaver, Sterak's Gage, Plated Steelcaps");
    // The runes change the fight the items make.
    const without = duel(["Darius", "Garen"], ...items, "--spells", "Flash,Ignite", "--enemy-spells", "Flash,Ghost");
    expect(without.status, without.stderr).toBe(0);
    const fights = (output: string) => output.slice(output.indexOf("youEngage"));
    expect(fights(result.stdout)).not.toBe(fights(without.stdout));
    expect(score(result.stdout)).toBeDefined();
  });

  it("gives Jack of All Trades and Magical Footwear the fixed build's items", () => {
    const result = duel(["Darius", "Garen"], "--items", "Black Cleaver, Sterak's Gage, Plated Steelcaps", "--combat-runes", "8304,8316");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("Jack of All Trades counts 6 stat types on the held items' shop stats, with the article's item-effect stats: 6 ability haste and 8 adaptive force.");
    expect(result.stdout).toContain("Magical Footwear's boots grant 10 more bonus movement speed");
  });

  it("holds the purchased-stat adaptive runes to the adaptive shard's reviewed builds", () => {
    const rejected = duel(["Ahri", "Annie"], "--items", "Rabadon's Deathcap", "--combat-runes", "8010");
    expect(rejected.status).toBe(1);
    expect(rejected.stderr).toMatch(/Conqueror compare purchased AD with AP: Adaptive shards with Rabadon's Deathcap are not supported yet/);
    // Press the Attack compares the live stats, item passives included.
    const live = duel(["Lucian", "Annie"], "--items", "Rabadon's Deathcap", "--combat-runes", "8005");
    expect(live.status, live.stderr).toBe(0);
  });

  it("searches builds with runes that don't read the build, and rejects those that do", () => {
    const searched = duel(["Darius", "Garen"], "--search", "--enemy-combat-runes", "8017");
    expect(searched.status, searched.stderr).toBe(0);
    expect(searched.stdout).toContain("Garen combat runes (partial selection): Cut Down (8017)");
    expect(searched.stdout).toMatch(/Build search \(/);
    for (const id of ["8010", "8304"]) {
      const rejected = duel(["Darius", "Garen"], "--search", "--combat-runes", id);
      expect(rejected.status).toBe(1);
      expect(rejected.stderr).toMatch(/--search doesn't support .* yet: they read the build being searched/);
    }
    // The search plays a second choice of routes with the spells: about 20 s locally, more on CI.
  }, 180_000);

  it("plays each side's stored page with the stored game state", () => {
    const result = duel(["Darius", "Garen"], "--page", "--enemy-page", "--items", "Black Cleaver, Sterak's Gage, Plated Steelcaps", "--enemy-items", "Trinity Force, Plated Steelcaps");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toMatch(/Darius combat runes \(partial selection\): .*Hail of Blades \(9923\)/);
    expect(result.stdout).toMatch(/Garen combat runes \(partial selection\): /);
    expect(result.stdout).toMatch(/Darius stat shards: /);
    const mixed = duel(["Darius", "Garen"], "--page", "--combat-runes", "8010");
    expect(mixed.status).toBe(1);
    expect(mixed.stderr).toMatch(/--page plays the stored page/);
    const history = duel(["Darius", "Garen"], "--page", "--legend-points", "0");
    expect(history.status).toBe(1);
  });
});

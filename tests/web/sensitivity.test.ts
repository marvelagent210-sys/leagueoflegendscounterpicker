import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { AbilityRecord, PetRecord, RuneRecord } from "../../engine/abilities";
import type { StatPrices } from "../../engine/budget";
import type { ChampionDataset } from "../../engine/types";
import { KITS } from "../../kits/champions/index";
import { ASSUMPTION_ALTERNATIVES, assumptionCases, caseSettings } from "../../web/src/sensitivity";
import { DEFAULT_APP_SETTINGS, sanitize } from "../../web/src/settings";
import { type SimSource, kitFor } from "../../web/src/sim/run";

const DIR = path.join(import.meta.dirname, "..", "..", "data", "16.23");
const read = <T>(file: string): T => JSON.parse(readFileSync(path.join(DIR, file), "utf8")) as T;
const champions = new Map(read<ChampionDataset>("champions.json").champions.map((c) => [c.id, c]));
const source: SimSource = {
  champion: (id) => champions.get(id)!,
  records: async (id) => read<AbilityRecord[]>(path.join("abilities", `${id}.json`)),
  prices: read<{ statPrices: StatPrices }>("rules.json").statPrices,
  pets: (id) => (existsSync(path.join(DIR, "pets", `${id}.json`)) ? read<PetRecord[]>(path.join("pets", `${id}.json`)) : []),
  runes: read<RuneRecord[]>("runes.json"),
};

describe("the uncertain game-state assumptions a matchup is tested under", () => {
  it("name real options, each tried at values other than its default", () => {
    for (const [champion, options] of Object.entries(ASSUMPTION_ALTERNATIVES)) {
      for (const [key, values] of Object.entries(options)) {
        const option = KITS[champion]?.options?.[key];
        expect(option, `${champion}.${key}`).toBeDefined();
        expect(values.length).toBeGreaterThan(0);
        expect(values).not.toContain(option!.default);
      }
    }
  });

  it("compile every kit at every value tried", async () => {
    for (const [champion, options] of Object.entries(ASSUMPTION_ALTERNATIVES)) {
      for (const [key, values] of Object.entries(options)) {
        for (const to of values) {
          const settings = sanitize({ ...DEFAULT_APP_SETTINGS, kitOptions: { [champion]: { [key]: to } } });
          expect(settings.kitOptions[champion]?.[key], `${champion}.${key}=${to} survives the settings' checks`).toBe(to);
          await expect(kitFor(source, champion, settings), `${champion}.${key}=${to}`).resolves.toBeDefined();
        }
      }
    }
  }, 120_000);

  it("give both sides' cases, from the values as set", () => {
    const cases = assumptionCases("Nasus", "Garen", DEFAULT_APP_SETTINGS);
    expect(cases).toEqual([
      expect.objectContaining({ side: 0, champion: "Nasus", key: "siphoningStacks", from: 600, to: 300 }),
      expect.objectContaining({ side: 0, champion: "Nasus", key: "siphoningStacks", from: 600, to: 1200 }),
      expect.objectContaining({ side: 1, champion: "Garen", key: "courageStacks", from: 150, to: 75 }),
    ]);
    // A value the visitor set is the one compared from, and isn't tried again.
    const set = { ...DEFAULT_APP_SETTINGS, kitOptions: { Nasus: { siphoningStacks: 1200 } } };
    expect(assumptionCases("Nasus", "Darius", set).map((c) => [c.from, c.to])).toEqual([[1200, 300]]);
    expect(caseSettings(set, assumptionCases("Nasus", "Darius", set)[0]!).kitOptions.Nasus).toEqual({ siphoningStacks: 300 });
    expect(assumptionCases("Darius", "Fiora", DEFAULT_APP_SETTINGS)).toEqual([]);
  });
});

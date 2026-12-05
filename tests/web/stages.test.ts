import { beforeAll, describe, expect, it } from "vitest";
import { loadFighter } from "../../pipeline/kitData";
import { type PlainPages, loadPlainPages } from "../../pipeline/runes/pageBundle";
import { findChampion, loadSimData } from "../../pipeline/simData";
import { equipPlainPage } from "../../runes/pageData";
import { LATE_GAME, runeState } from "../../runes/gameState";
import { storedRuneState } from "../../runes/pageState";
import type { CombatRuneRules } from "../../runes/effectRules";
import { DEFAULT_APP_SETTINGS, fightKey, sanitize } from "../../web/src/settings";
import { STAGES, stageOf, withStage } from "../../web/src/stages";

let rules: CombatRuneRules;
let pages: PlainPages;
beforeAll(async () => { pages = (await loadPlainPages("16.23"))!; rules = pages.data.combat; });

describe("game-stage presets at level 20", () => {
  it("late game is the precomputed results' setup", () => {
    expect(stageOf(DEFAULT_APP_SETTINGS).id).toBe("late");
    const late = withStage(DEFAULT_APP_SETTINGS, "late");
    expect(fightKey(late)).toBe(fightKey(DEFAULT_APP_SETTINGS));
    expect(late.kitOptions).toEqual({});
    for (const selection of [[9103, 8128, 8451], [8236, 8345, 8106, 8105], [8226]]) {
      expect(runeState(rules, selection, "Mana", LATE_GAME)).toEqual(storedRuneState(rules, selection, "Mana"));
    }
  });

  it("an earlier stage sets less gold and scales the farmed stacks down", () => {
    const mid = withStage(DEFAULT_APP_SETTINGS, "mid");
    expect(mid.gold).toBe(STAGES.mid.gold);
    expect(mid.kitOptions.Nasus).toEqual({ siphoningStacks: 300 });
    expect(mid.kitOptions.Garen).toEqual({ courageStacks: 75 });
    expect(mid.kitOptions.Veigar).toEqual({ phenomenalEvilStacks: 175 });
    expect(mid.kitOptions.Thresh).toEqual({ souls: 75 });
    expect(fightKey(mid)).not.toBe(fightKey(DEFAULT_APP_SETTINGS));
    // Back to late game restores the defaults, keeping a choice the stages don't touch.
    const custom = { ...mid, kitOptions: { ...mid.kitOptions, Ziggs: { innerMineRadius: 120 } } };
    expect(withStage(custom, "late").kitOptions).toEqual({ Ziggs: { innerMineRadius: 120 } });
    expect(sanitize(withStage(DEFAULT_APP_SETTINGS, "early")).stage).toBe("early");
    expect(sanitize({ stage: "endgame" }).stage).toBe("late");
  });

  it("an earlier stage's rune history has less time and fewer stacks", () => {
    const late = runeState(rules, [9103, 8128, 8236], "Mana", LATE_GAME);
    const early = runeState(rules, [9103, 8128, 8236], "Mana", STAGES.early.runes);
    expect(early.matchSeconds).toBeLessThan(late.matchSeconds!);
    expect(early.legendPoints).toBeLessThan(late.legendPoints!);
    expect(early.darkHarvestSouls).toBe(1);
  });

  it("equips every champion's page at every stage", async () => {
    const data = await loadSimData("16.23");
    for (const id of Object.keys(pages.data.pages)) {
      const champion = findChampion(data.champions, id);
      const spec = (await loadFighter("16.23", champion)).spec;
      for (const stage of Object.values(STAGES)) {
        expect(() => equipPlainPage(spec, { id, adaptiveType: champion.adaptiveType }, pages.data, pages.shards, undefined, stage.runes), `${id} at ${stage.id}`).not.toThrow();
      }
    }
    // No bounty claimed means not this opponent's either.
    expect(runeState(rules, [8106], "Mana", STAGES.early.runes).ultimateHunter).toEqual({ bounties: 0, opponentClaimed: false });
  }, 300_000);
});

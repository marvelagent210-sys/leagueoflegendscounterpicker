/**
 * Runes reviewed as having no effect in a one-against-one duel: each keeps the words of its
 * pinned wiki template that place its effect outside a duel, can be selected in a manual duel,
 * and changes nothing in it.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { DATA_DIR } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { NO_DUEL_EFFECT_RUNES, NO_DUEL_EFFECT_RUNE_IDS, equipRuneEffects, validateCombatRuneSelection } from "../../runes/effects";
import { createWorld, runWorld } from "../../engine/sim/simulate";
import { kit } from "../kits/helpers";

const catalog = await loadRuneCatalog(path.join(DATA_DIR, "16.23", "rune-sources"));
const rules = await loadCombatRuneRules("16.23", catalog);

describe("runes without effects in a duel", () => {
  it("are the ten runes whose effects need gold, wards, trinkets, potions, out-of-combat time, turrets or allies", () => {
    expect([...NO_DUEL_EFFECT_RUNE_IDS].sort((a, b) => a - b)).toEqual([8135, 8137, 8140, 8141, 8306, 8321, 8352, 8360, 8446, 8465]);
    for (const id of NO_DUEL_EFFECT_RUNE_IDS) {
      const rune = catalog.runes.find((entry) => entry.id === id)!;
      expect(rune.name).toBe(NO_DUEL_EFFECT_RUNES[id]!.name);
      expect(rune.combatStatus).toBe("no-duel-effect");
      expect(rune.wiki.content).toContain(NO_DUEL_EFFECT_RUNES[id]!.quote);
      expect(rune.noDuelEffect).toBe(NO_DUEL_EFFECT_RUNES[id]!.reason);
    }
  });

  it("the committed catalog and report carry the status and its reason", () => {
    const committed = JSON.parse(readFileSync(path.join(DATA_DIR, "16.23", "rune-catalog.json"), "utf8")) as typeof catalog;
    expect(committed.runes.filter((entry) => entry.combatStatus === "no-duel-effect")).toHaveLength(10);
    const report = readFileSync(path.join(DATA_DIR, "16.23", "reports", "runes.md"), "utf8");
    expect(report).toContain("| Demolish | 8446 | No effect in a duel: it damages turrets, and a duel has none |");
  });

  it("can be selected on a legal page beside runes with effects, and say why they do nothing", () => {
    // Hextech Flashtraption (Inspiration row 1) beside Conqueror (Precision keystone).
    expect(validateCombatRuneSelection(catalog, [8010, 8306])).toEqual([8010, 8306]);
    const equipped = equipRuneEffects(kit("Darius").spec, [8306], catalog, rules);
    expect(equipped.selection).toEqual([8306]);
    expect(equipped.assumptions.some((text) => text.startsWith("Hextech Flashtraption has no effect in a duel:"))).toBe(true);
  });

  it("change nothing in a fight", () => {
    const fight = (spec: ReturnType<typeof kit>["spec"]) => runWorld(createWorld({ fighters: [spec, kit("Garen").spec], distance: 300, modes: ["fight", "fight"] }));
    const plain = fight(kit("Darius").spec);
    const selected = fight(equipRuneEffects(kit("Darius").spec, [8321, 8446], catalog, rules).spec);
    expect(selected.hp).toEqual(plain.hp);
    expect(selected.damage).toEqual(plain.damage);
    expect(selected.win).toEqual(plain.win);
    expect(selected.seconds).toBe(plain.seconds);
  });

  it("still fail when the selection cannot fit a page: two runes of one row", () => {
    // Cash Back and Hextech Flashtraption share Inspiration's first row.
    expect(() => validateCombatRuneSelection(catalog, [8306, 8321])).toThrow();
  });
});

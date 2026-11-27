import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { applyCC, applyEffect } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { createWorld } from "../../engine/sim/simulate";
import type { BuffStat, FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});
const equip = (spec: FighterSpec) => equipRuneEffects(spec, [8234], catalog, rules).spec;
const stock = () => fighter({ base: { moveSpeed: 350 } });
const worldFor = (spec: FighterSpec = equip(stock())) =>
  createWorld({ fighters: [spec, stock()], distance: 300, modes: ["idle", "idle"] });
const stat = (world: World, key: BuffStat, value: number) =>
  applyEffect(world, world.units[0], world.units[0], { type: "stat", stat: key, amount: { base: value }, duration: 3 }, { scale: 1 });

describe("Celerity movement-speed buckets", () => {
  it("provides 1% on the equipped side and preserves unequipped and clone speeds", () => {
    const world = worldFor();
    expect(derive(world.units[0]).moveSpeed).toBeCloseTo(353.5);
    expect(derive(world.units[1]).moveSpeed).toBe(350);
    expect(derive(worldFor(equip({ ...stock(), unitClass: "clone" })).units[0]).moveSpeed).toBe(350);
  });

  it.each([[45, 398.15], [-45, 301.85]])("amplifies the signed flat bonus %s before the 1% grant", (amount, flatPlusBase) => {
    const world = worldFor();
    stat(world, "moveSpeedFlat", amount);
    expect(derive(world.units[0]).rawMoveSpeed).toBeCloseTo(flatPlusBase * 1.01, 10);
  });

  it.each([[0.05, 1.06], [0.0501, 1.0601 * 1.07 - 0.07], [0.10, 1.1177]])(
    "uses the strict additive threshold for %s",
    (bonus, multiplier) => {
      const world = worldFor();
      stat(world, "moveSpeedPercent", bonus);
      expect(derive(world.units[0]).rawMoveSpeed).toBeCloseTo(350 * multiplier, 10);
    },
  );

  it("keeps an exact summed 5% at the threshold despite floating-point error", () => {
    const world = worldFor(), [self] = world.units;
    for (const amount of [0.1, 0.2, -0.25]) {
      self.statuses.push({ kind: "stat", key: "moveSpeedPercent", value: amount, source: 0, startTick: 0, endTick: 90 });
    }
    expect(derive(self).rawMoveSpeed).toBeCloseTo(350 * 1.06, 10);
  });

  it("adds one multiplicative bonus, then applies native slows and soft caps", () => {
    const world = worldFor(), [self, enemy] = world.units;
    stat(world, "moveSpeedMultiplier", 0.25);
    applyEffect(world, enemy, self, { type: "stat", stat: "moveSpeedMultiplier", amount: { base: 0.2 }, duration: 3 }, { scale: 1 });
    const raw = 350 * 1.01 * 1.25 * 1.2 * (1 + (0.25 + 0.2) * 0.07);
    expect(derive(self).rawMoveSpeed).toBeCloseTo(raw, 10);
    expect(derive(self).moveSpeed).toBeCloseTo(raw * 0.5 + 230, 10);
    expect(applyCC(world, enemy, self, "slow", 1, 0.25)).toBe(true);
    expect(derive(self).rawMoveSpeed).toBeCloseTo(raw * 0.75, 10);
  });

  it.each(["Elise", "Kled"])("tracks the signed form delta of %s on the same native body", (champion) => {
    const spec = kit(champion).spec;
    const world = worldFor(equip(spec)), self = world.units[0];
    const initialForm = self.spec.form!;
    const alternative = Object.keys(self.spec.forms!).find(key => key !== initialForm)!;
    const base = self.spec.base.moveSpeed;
    setForm(world, self, alternative);
    const alternate = self.spec.base.moveSpeed;
    expect(alternate).not.toBe(base);
    expect(derive(self).rawMoveSpeed).toBeCloseTo((alternate + (alternate - base) * 0.07) * 1.01, 10);
    setForm(world, self, initialForm);
    expect(derive(self).rawMoveSpeed).toBeCloseTo(base * 1.01, 10);
  });

  it("amplifies the native negative flat modifier from Urgot's Purge", () => {
    const spec = kit("Urgot").spec;
    const plain = worldFor(spec).units[0];
    const empowered = worldFor(equip(spec)).units[0];
    const flatPenalty = derive(plain).rawMoveSpeed - spec.base.moveSpeed;
    expect(flatPenalty).toBe(-125);
    expect(derive(empowered).rawMoveSpeed).toBeCloseTo((spec.base.moveSpeed + flatPenalty * 1.07) * 1.01, 10);
  });

  it("applies Celerity to the current movement pool after Cassiopeia's existing conversion", () => {
    const spec = kit("Cassiopeia").spec;
    const world = worldFor(equip(spec));
    stat(world, "moveSpeedFlat", 25);
    expect(derive(world.units[0]).rawMoveSpeed).toBeCloseTo(
      (spec.base.moveSpeed + 25 * spec.statConversions!.moveSpeedBonusEffectiveness! * 1.07) * 1.01, 10,
    );
  });
});

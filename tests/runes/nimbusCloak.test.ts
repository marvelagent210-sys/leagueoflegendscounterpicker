import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startCast } from "../../engine/sim/actions";
import { derive, hasState } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { equipBuild, loadItemCatalog, loadSpellCatalog } from "../../pipeline/itemData";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});
const stock = () => fighter({ base: { moveSpeed: 350 } });
const choose = (spec: FighterSpec, ids = [8275]) => equipRuneEffects(spec, ids, catalog, rules);
const arena = (spec = choose(stock()).spec) =>
  createWorld({ fighters: [spec, stock()], distance: 300, modes: ["idle", "idle"], settings: { log: true } });
const spell = (cooldown: number, key = `summoner:Fixture${cooldown}`): AbilitySpec =>
  ability({ key, slot: "other", countsAsCast: false, staticCooldown: true, cooldown, delivery: { kind: "self" } });
const speed = (world: World) => derive(world.units[0]).rawMoveSpeed;
function through(world: World, tick: number): void {
  while (world.tick <= tick) step(world, [idle, idle]);
}

describe("Nimbus Cloak accepted summoner casts", () => {
  it.each([[100, 0.15], [100.01, 0.35], [250, 0.35], [250.01, 0.45]])(
    "uses the effective cooldown bracket for %s seconds",
    (cooldown, boost) => {
      const world = arena(), [self, enemy] = world.units;
      startCast(world, self, spell(cooldown));
      expect(speed(world)).toBeCloseTo(350 * (1 + boost), 10);
      expect(hasState(self, "ghosted")).toBe(true);
      expect(derive(enemy).rawMoveSpeed).toBe(350);
      expect(hasState(enemy, "ghosted")).toBe(false);
    },
  );

  it("observes activation after the real loadout equips Ghost", async () => {
    const [items, spells] = await Promise.all([loadItemCatalog("16.21"), loadSpellCatalog("16.21")]);
    const selected = choose(stock()).spec;
    const world = arena(equipBuild(selected, [], items, { spells: { names: ["Ghost"], catalog: spells } }).spec);
    const self = world.units[0], ghost = self.spec.abilities.find(spell => spell.key === "summoner:Ghost")!;
    startCast(world, self, ghost);
    expect(world.log.some(entry => entry.text === "Nimbus Cloak grants 35% movement speed")).toBe(true);
    expect(hasState(self, "ghosted")).toBe(true);
  });

  it("applies summoner haste before bracketing and leaves ordinary ability haste out", () => {
    const ready = { ...stock(), bonus: { abilityHaste: 100, summonerSpellHaste: 20 } };
    const world = arena(choose(ready).spec);
    startCast(world, world.units[0], spell(300));
    expect(speed(world)).toBeCloseTo(350 * 1.35, 10);
    const ordinary = arena(choose({ ...stock(), bonus: { abilityHaste: 100 } }).spec);
    startCast(ordinary, ordinary.units[0], spell(300));
    expect(speed(ordinary)).toBeCloseTo(350 * 1.45, 10);
  });

  it("decays each bracket independently and reveals the overlapping grant", () => {
    const world = arena(), [self] = world.units;
    startCast(world, self, spell(300));
    through(world, 29);
    expect(speed(world)).toBeCloseTo(350 * (1 + 0.45 * 31 / 60), 10);
    startCast(world, self, spell(180));
    expect(speed(world)).toBeCloseTo(350 * 1.35, 10);
    through(world, 60);
    expect(speed(world)).toBeCloseTo(350 * 1.175, 10);
    expect(hasState(self, "ghosted")).toBe(true);
    through(world, 90);
    expect(speed(world)).toBe(350);
    expect(hasState(self, "ghosted")).toBe(false);
  });

  it("keeps two casts in the same bracket from stacking", () => {
    const world = arena(), [self] = world.units;
    startCast(world, self, spell(80));
    through(world, 29);
    startCast(world, self, spell(90));
    expect(speed(world)).toBeCloseTo(350 * 1.15);
    expect(self.statuses.filter(status => status.kind === "mark" && status.key.startsWith("rune:nimbus-cloak:"))).toHaveLength(1);
  });

  it("feeds its decaying additive grant through the native Celerity threshold", () => {
    const world = arena(choose(stock(), [8275, 8234]).spec);
    startCast(world, world.units[0], spell(100));
    expect(speed(world)).toBeCloseTo(350 * (1 + 0.16 * 1.07), 10);
    through(world, 40);
    expect(speed(world)).toBeCloseTo(350 * 1.06, 10);
  });

  it("walks through the opposing body only while ghosted", () => {
    const ordinary = arena();
    const ghosted = arena();
    const withWall = arena();
    for (const world of [ordinary, ghosted, withWall]) {
      world.units[0].x = 0;
      world.units[1].x = 70;
    }
    startCast(ghosted, ghosted.units[0], spell(100));
    startCast(withWall, withWall.units[0], spell(100));
    withWall.terrain.push({ id: 1, owner: 1, from: 60, to: 65, endTick: 100 });
    const walk = () => ({ kind: "move", direction: 1 } as const);
    let furthest = 0;
    for (let tick = 0; tick < 7; tick++) {
      step(ordinary, [walk, idle]);
      step(ghosted, [walk, idle]);
      step(withWall, [walk, idle]);
      furthest = Math.max(furthest, ghosted.units[0].x);
    }
    expect(ordinary.units[0].x).toBe(0);
    expect(furthest).toBeGreaterThan(70);
    expect(withWall.units[0].x).toBe(25);
  });

  it("leaves ordinary spells and item actives outside the trigger", () => {
    const world = arena(), [self] = world.units;
    startCast(world, self, spell(60, "Q"));
    startCast(world, self, spell(120, "item:Fixture"));
    expect(speed(world)).toBe(350);
    expect(hasState(self, "ghosted")).toBe(false);
  });

  it("awards the low bracket on Zoe's real collected Flash after the Axiom substitution", () => {
    const selected = choose(kit("Zoe", { spellShard: 1 }).spec, [8224]);
    expect(selected.selection).toEqual([8275]);
    const world = arena(selected.spec), [self] = world.units;
    const flash = self.spec.abilities.find(spell => spell.key === "W")!;
    startCast(world, self, flash);
    through(world, 1);
    expect(world.log.some(entry => entry.text === "Nimbus Cloak grants 15% movement speed")).toBe(true);
  });
});

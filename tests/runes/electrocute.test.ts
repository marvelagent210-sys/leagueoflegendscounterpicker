import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startAttack, startCast } from "../../engine/sim/actions";
import { dealDamage } from "../../engine/sim/combat";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, Effect, FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { equipRuneEffects } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle, lasting } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});
const packet = { type: "damage", damageType: "magic", amount: { base: 10 } } satisfies Effect;
const burn: Effect = { type: "dot", damageType: "magic", total: { base: 40 }, duration: 4, interval: 1 };
const target = () => fighter({ base: { hp: 10000, armor: 0, mr: 0 } });
const targeted = (key: string, effects: Effect[] = [packet]) => ability({
  key, delivery: { kind: "target", range: 600 }, onHit: effects,
});
const arena = (spec = fighter()) => createWorld({
  fighters: [equipRuneEffects(spec, [8112], catalog, rules).spec, target()],
  distance: 0, modes: ["idle", "idle"], settings: { log: true, maxSeconds: 30 },
});
const cast = (world: World, spell: AbilitySpec): void => { startCast(world, world.units[0], spell); };
const triggered = (world: World) => world.log.filter(event => event.text === "Electrocute triggers");
const impacts = (world: World) => world.log.filter(event => event.text.startsWith("Electrocute deals"));
const through = (world: World, tick: number): void => {
  while (world.tick <= tick && !world.result) step(world, [idle, idle]);
};
const three = (world: World): void => {
  for (const key of ["Q", "W", "E"]) cast(world, targeted(key));
};

describe("Electrocute cast grouping and timing", () => {
  it("counts stun, damage packets and DoT from the same cast only once", () => {
    const world = arena();
    cast(world, targeted("Q", [{ type: "cc", cc: "stun", duration: 0.5 }, packet, packet, burn]));
    through(world, 30);
    expect(triggered(world)).toHaveLength(0);
    cast(world, targeted("W"));
    expect(triggered(world)).toHaveLength(0);
    startAttack(world, world.units[0]);
    const windup = world.units[0].action;
    if (windup?.kind !== "windup") throw new Error("Expected a native windup");
    through(world, windup.launchTick);
    expect(triggered(world)).toHaveLength(1);
    expect(impacts(world)).toHaveLength(0);
    through(world, windup.launchTick + 7);
    expect(impacts(world)).toHaveLength(0);
    through(world, windup.launchTick + 8);
    expect(impacts(world).map(event => event.text)).toEqual(["Electrocute deals 260 magic damage"]);
  });

  it("uses a single non-refreshing window and ignores late pulses of old casts", () => {
    const world = arena();
    cast(world, targeted("Q", [burn]));
    through(world, 58);
    cast(world, targeted("W"));
    through(world, 89);
    cast(world, targeted("E"));
    through(world, 120);
    expect(triggered(world)).toHaveLength(0);
    cast(world, targeted("R"));
    expect(triggered(world)).toHaveLength(0);
    cast(world, targeted("Q2"));
    expect(triggered(world)).toHaveLength(1);
  });

  it("counts the application of a DoT before its first pulse", () => {
    const world = arena();
    cast(world, targeted("Q"));
    cast(world, targeted("W", [burn]));
    cast(world, targeted("E"));
    expect(triggered(world).map(event => event.tick)).toEqual([0]);
  });

  it.each(["blind", "cripple", "drowsy", "kinematics", "nearsight", "stasis"] as const)("excludes %s alone", cc => {
    const world = arena();
    cast(world, targeted("Q"));
    cast(world, targeted("W"));
    cast(world, targeted("E", [{ type: "cc", cc, duration: 1, strength: 0.5 }]));
    expect(triggered(world)).toHaveLength(0);
  });

  it("counts qualifying non-damage control and a stat debuff attached to a proc", () => {
    const world = arena();
    cast(world, targeted("Q", [{ type: "cc", cc: "silence", duration: 1 }]));
    cast(world, targeted("W", [{ ...packet, observedDamageKind: "proc" }]));
    cast(world, targeted("E"));
    expect(triggered(world)).toHaveLength(0);
    cast(world, targeted("R", [
      { type: "damage", damageType: "physical", amount: { base: 10 }, observedDamageKind: "proc" },
      { type: "stat", stat: "armorReductionPercent", amount: { base: 0.2 }, duration: 1 },
    ]));
    expect(triggered(world)).toHaveLength(1);
  });

  it("starts a twenty-second cooldown on the third stack", () => {
    const world = arena();
    three(world);
    through(world, 599);
    three(world);
    expect(triggered(world).map(event => event.tick)).toEqual([0, 600]);
  });
});

describe("Electrocute damage and delivery", () => {
  it.each([
    [{ ad: 100, ap: 40 }, "272 physical"],
    [{ ad: 50, ap: 100 }, "270 magic"],
    [{ ad: 20, ap: 100 }, "267 magic"],
  ] satisfies [FighterSpec["bonus"], string][])("uses formula contributions for type with %j", (bonus, expected) => {
    const world = arena(fighter({ bonus }));
    three(world);
    through(world, 8);
    expect(impacts(world).map(event => event.text)).toEqual([`Electrocute deals ${expected} damage`]);
  });

  it("strikes an untargetable champion and respects stasis", () => {
    for (const [key, allowed] of [["untargetable", true], ["stasis", false]] as const) {
      const world = arena();
      three(world);
      world.units[1].statuses.push(lasting("state", key));
      through(world, 8);
      expect(impacts(world)).toHaveLength(allowed ? 1 : 0);
    }
  });

  it("can finish after the owner dies", () => {
    const world = arena();
    three(world);
    dealDamage(world, world.units[1], world.units[0], 10000, "true");
    through(world, 8);
    expect(impacts(world)).toHaveLength(1);
    expect(world.result).toMatchObject({ winner: 1, tick: 8 });
  });

  it("gives Ambessa R separate suppression and damage stacks", () => {
    const world = arena(kit("Ambessa").spec);
    cast(world, targeted("Q-fixture"));
    const r = world.units[0].spec.abilities.find(entry => entry.key === "R")!;
    cast(world, r);
    through(world, 50);
    expect(triggered(world)).toHaveLength(1);
    const trigger = triggered(world)[0]!.tick;
    through(world, trigger + 8);
    expect(impacts(world).map(event => event.tick)).toEqual([trigger + 8]);
  });
});

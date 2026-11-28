import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startAttack, startCast } from "../../engine/sim/actions";
import { applyEffect, dealDamage } from "../../engine/sim/combat";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, FighterSpec } from "../../engine/sim/spec";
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
const damage = { type: "damage", damageType: "physical", amount: { base: 10 } } as const;
const blink = ability({ key: "blink", delivery: { kind: "blink", direction: "away", distance: 0 } });
const dash = ability({ key: "dash", delivery: { kind: "dash", direction: "toward", through: true, distance: 150, speed: 900, hitRadius: 100 }, onHit: [damage] });
const stock = () => fighter({ abilities: [blink, dash] });
const arena = (spec: FighterSpec = stock(), distance = 0) => createWorld({
  fighters: [equipRuneEffects(spec, [8143], catalog, rules).spec, fighter({ base: { hp: 10000 } })],
  distance, modes: ["idle", "idle"], settings: { log: true, maxSeconds: 30 },
});
const through = (world: World, tick: number): void => {
  while (world.tick <= tick && !world.result) step(world, [idle, idle]);
};
const cast = (world: World, spell: AbilitySpec): void => { startCast(world, world.units[0], spell); };
const hit = (world: World, amount = 10): void => { dealDamage(world, world.units[0], world.units[1], amount, "true"); };
const procs = (world: World) => world.log.filter(event => event.text.startsWith("Sudden Impact deals"));
const readied = (world: World) => world.log.filter(event => event.text === "Sudden Impact readies");

describe("Sudden Impact native movement", () => {
  it("arms before the through-dash's first hit, with one ready event per dash", () => {
    const world = arena();
    cast(world, dash);
    expect(readied(world).map(event => event.tick)).toEqual([0]);
    through(world, 6);
    expect(readied(world)).toHaveLength(1);
    expect(procs(world).map(event => event.text)).toEqual(["Sudden Impact deals 87 true damage"]);
    expect(procs(world)[0]!.tick).toBe(1);
  });

  it("arms a zero-range blink and accepts zero damage", () => {
    const world = arena();
    const x = world.units[0].x;
    cast(world, blink);
    expect(world.units[0].x).toBe(x);
    hit(world, 0);
    expect(procs(world)).toHaveLength(1);
    hit(world);
    expect(procs(world)).toHaveLength(1);
  });

  it("supports Talon's native close Q", () => {
    const world = arena(kit("Talon").spec);
    cast(world, world.units[0].spec.abilities.find(spell => spell.key === "Q")!);
    through(world, 40);
    expect(procs(world)).toHaveLength(1);
  });

  it("arms Talon's close Q before a separate hit in the first movement tick", () => {
    const world = arena(kit("Talon").spec);
    cast(world, world.units[0].spec.abilities.find(spell => spell.key === "Q")!);
    hit(world, 0);
    expect(procs(world).map(event => event.tick)).toEqual([0]);
    through(world, 40);
    expect(procs(world)).toHaveLength(1);
  });

  it("supports Kalista's native hop", () => {
    const world = arena(kit("Kalista").spec, 250), self = world.units[0];
    self.memory["kalista:hopDirection"] = -1;
    startAttack(world, self);
    through(world, 45);
    expect(readied(world)).toHaveLength(1);
    expect(procs(world)).toHaveLength(1);
  });

  it("arms from Ekko's immediate Phase Dive segment", () => {
    const world = arena(kit("Ekko").spec, 300);
    cast(world, world.units[0].spec.abilities.find(spell => spell.key === "E")!);
    through(world, 30);
    expect(readied(world)).toHaveLength(1);
    hit(world);
    expect(procs(world)).toHaveLength(1);
  });

  it("excludes Warwick's lunge, ordinary walking, and forced ground movement", () => {
    const world = arena(kit("Warwick").spec);
    const [self, enemy] = world.units;
    cast(world, self.spec.abilities.find(spell => spell.key === "Q")!);
    step(world, [() => ({ kind: "move", direction: -1 }), idle]);
    applyEffect(world, enemy, self, { type: "displace", direction: "away", distance: 120, duration: 0.4 }, { scale: 1 });
    through(world, 30);
    hit(world);
    expect(readied(world)).toHaveLength(0);
    expect(procs(world)).toHaveLength(0);
  });
});

describe("Sudden Impact stealth and timers", () => {
  it("detects stealth broken by a kit while its attack is in progress", () => {
    const world = arena(fighter({ hooks: {
      onAttackLaunch({ self }) { self.statuses = self.statuses.filter(status => status.key !== "invisible"); },
    }}));
    world.units[0].statuses.push(lasting("state", "invisible"));
    startAttack(world, world.units[0]);
    through(world, 35);
    expect(procs(world)).toHaveLength(1);
  });

  it("arms on natural camouflage expiry without arming on proximity", () => {
    const world = arena();
    world.units[0].statuses.push(lasting("state", "camouflage", 400, { endTick: 4 }));
    through(world, 2);
    hit(world);
    expect(procs(world)).toHaveLength(0);
    through(world, 4);
    hit(world);
    expect(procs(world)).toHaveLength(1);
  });

  it("does not spend the ready window during invulnerability", () => {
    const world = arena();
    cast(world, blink);
    world.units[1].statuses.push(lasting("state", "invulnerable", 0, { endTick: 5 }));
    hit(world);
    expect(procs(world)).toHaveLength(0);
    through(world, 6);
    hit(world);
    expect(procs(world)).toHaveLength(1);
  });

  it("refreshes an unused window on a new blink and starts cooldown on its proc", () => {
    const world = arena();
    cast(world, blink);
    through(world, 89);
    cast(world, blink);
    through(world, 120);
    hit(world);
    expect(procs(world).map(event => event.tick)).toEqual([121]);
    through(world, 419);
    cast(world, blink);
    hit(world);
    expect(procs(world)).toHaveLength(1);
    through(world, 420);
    cast(world, blink);
    hit(world);
    expect(procs(world).map(event => event.tick)).toEqual([121, 421]);
  });

  it("begins cooldown at the expiry of an unused ready window", () => {
    const world = arena();
    cast(world, blink);
    through(world, 119);
    hit(world);
    cast(world, blink);
    expect(procs(world)).toHaveLength(0);
    through(world, 418);
    cast(world, blink);
    hit(world);
    expect(procs(world)).toHaveLength(0);
    through(world, 419);
    cast(world, blink);
    hit(world);
    expect(procs(world).map(event => event.tick)).toEqual([420]);
  });
});

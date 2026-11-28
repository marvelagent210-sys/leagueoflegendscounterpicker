import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { perceive, react } from "../../engine/sim/behavior";
import { startCast } from "../../engine/sim/actions";
import { applyCC, applyEffect, dealDamage, notifyActualMovement } from "../../engine/sim/combat";
import { cooldownHasteFor, abilityHasteFor } from "../../engine/sim/cooldowns";
import { derive } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import type { AbilitySpec, FighterSpec } from "../../engine/sim/spec";
import type { World } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { biscuitsOption, riverOption, ultimateHunterOption } from "../../pipeline/runes/effectOptions";
import { equipRuneEffects, type RuneEquipOptions, validateCombatRuneSelection } from "../../runes/effects";
import { kit } from "../kits/helpers";
import { idle } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  rules = await loadCombatRuneRules("16.21", catalog);
});

const source = (): FighterSpec => ({
  ...fighter({ base: { hp: 1000, armor: 0, mr: 0, hpRegen: 0, radius: 0 } }),
  adaptiveType: "Physical",
});
const victim = (): FighterSpec => fighter({ id: "victim", base: { hp: 1000, armor: 0, mr: 0, hpRegen: 0, radius: 0 } });
function arena(ids: number[], options?: RuneEquipOptions, distance = 0, own = source(), target = victim()): World {
  return createWorld({ fighters: [equipRuneEffects(own, ids, catalog, rules, options).spec, target], distance, modes: ["idle", "idle"],
    settings: { log: true, maxSeconds: 60 } });
}
function advance(world: World, tick: number): void {
  while (world.tick <= tick && !world.result) step(world, [idle, idle]);
}
const castSpell = (world: World, spell: AbilitySpec) => startCast(world, world.units[0], spell);
const spellHit = (world: World, amount = 10) =>
  dealDamage(world, world.units[0], world.units[1], amount, "true", { observedDamageKind: "spell" });
const ownerEvents = (world: World, fragment: string) => world.log.filter(e => e.side === 0 && e.text.includes(fragment));

describe("Group 1 native duel effects", () => {
  it("registers the new effects within legal pages, while Guardian requires allies", () => {
    expect(validateCombatRuneSelection(catalog, [8229,8232,8106])).toEqual([8106,8229,8232]);
    expect(validateCombatRuneSelection(catalog, [8351,8345,8410,8106])).toEqual([8106,8345,8351,8410]);
    expect(() => validateCombatRuneSelection(catalog, [8229,8214])).toThrow();
    expect(() => validateCombatRuneSelection(catalog, [8347,8410])).toThrow();
    expect(() => validateCombatRuneSelection(catalog, [8465])).toThrow(/no combat implementation/);
  });

  it("launches Comet only on qualified damage and lands on tick 24 with capped range scaling", () => {
    const world = arena([8229], undefined, 900);
    dealDamage(world, world.units[0], world.units[1], 25, "true", { attack: true });
    spellHit(world, 0);
    expect(ownerEvents(world, "Comet launches")).toHaveLength(0);
    spellHit(world);
    advance(world, 23);
    expect(ownerEvents(world, "Comet deals")).toHaveLength(0);
    advance(world, 24);
    expect(ownerEvents(world, "Comet deals").map(e => e.text)).toEqual(["Arcane Comet deals 220 magic damage"]);
    spellHit(world);
    expect(ownerEvents(world, "Comet launches")).toHaveLength(1);
  });

  it("Comet misses moved centers and is intercepted by the native spell shield and projectile wall", () => {
    const move = arena([8229], undefined, 600);
    spellHit(move);
    move.units[1].x += 141;
    advance(move, 26);
    expect(ownerEvents(move, "Comet deals")).toHaveLength(0);

    const shield = arena([8229], undefined, 600);
    spellHit(shield);
    const enemy = shield.units[1];
    applyEffect(shield, enemy, enemy, { type: "state", state: "spellShield", duration: 2 }, { scale: 1 });
    advance(shield, 26);
    expect(shield.log.some(e => e.text === "spell shield blocks Arcane Comet")).toBe(true);

    const wall = arena([8229], undefined, 600);
    spellHit(wall);
    wall.zones.push({ id: wall.nextId++, owner: 1, kind: "projectileWall", x: 300, radius: 5, seenTick: 0, startTick: 0, endTick: 60 });
    advance(wall, 26);
    expect(ownerEvents(wall, "Comet deals")).toHaveLength(0);
    expect(wall.log.some(e => e.text.startsWith("blocks a projectile"))).toBe(true);
  });

  it("forecasts Comet's actual impact area so a reachable sidestep is considered", () => {
    const world = arena([8229], undefined, 600);
    spellHit(world);
    advance(world, 7);
    const view = perceive(world, 1);
    const threat = view.threats.find(entry => entry.ability?.name === "Arcane Comet");
    expect(threat?.area).toMatchObject({ from: 460, to: 740 });
    expect(react(view)).toMatchObject({ kind: "move" });
    while (world.tick <= 24) step(world, [idle, react]);
    expect(ownerEvents(world, "Comet deals")).toHaveLength(0);
  });

  it("Aery lands after 14 ticks, waits through its linger and returns before it can launch again", () => {
    const world = arena([8214]);
    const attack = () => dealDamage(world, world.units[0], world.units[1], 10, "true", { attack: true });
    attack();
    advance(world, 13);
    expect(ownerEvents(world, "Aery deals")).toHaveLength(0);
    advance(world, 14);
    expect(ownerEvents(world, "Aery deals").map(e => e.text)).toEqual(["Summon Aery deals 55 physical damage"]);
    advance(world, 72);
    attack();
    expect(ownerEvents(world, "Aery launches")).toHaveLength(1);
    advance(world, 74);
    attack();
    expect(ownerEvents(world, "Aery launches")).toHaveLength(2);
  });

  it("Deathfire Touch snapshots the burn and empowers only the last two single-target pulses", () => {
    const world = arena([8992]);
    const stats = world.units[0].spec.bonus = { ap: 0 };
    spellHit(world);
    stats.ap = 1000;
    advance(world, 120);
    expect(ownerEvents(world, "Deathfire Touch deals").map(e => e.tick)).toEqual([15,30,45,60,75,90,105,120]);
    expect(ownerEvents(world, "Deathfire Touch deals").map(e => e.text)).toEqual([
      ...Array(6).fill("Deathfire Touch deals 7 magic damage"), ...Array(2).fill("Deathfire Touch deals 11 magic damage"),
    ]);
  });

  it("Deathfire Touch distinguishes native area damage and keeps its original pulse phase", () => {
    const area = ability({
      key: "Q", slot: "Q", delivery: { kind: "aura", radius: 100 },
      onHit: [{ type: "damage", damageType: "true", amount: { base: 10 } }],
    });
    const world = arena([8992], undefined, 0, { ...source(), abilities: [area] });
    castSpell(world, area);
    advance(world, 21);
    castSpell(world, area);
    advance(world, 85);
    expect(ownerEvents(world, "Deathfire Touch deals").map(e => e.tick)).toEqual([15,30,45,60,75]);
  });

  it("Stormraider uses a rolling window and requires an accepted 25% threshold", () => {
    const world = arena([8230]);
    spellHit(world, 140);
    advance(world, 90);
    spellHit(world, 110);
    expect(ownerEvents(world, "Stormraider's Surge triggers")).toHaveLength(0);
    spellHit(world, 140);
    expect(ownerEvents(world, "Stormraider's Surge triggers")).toHaveLength(1);
    expect(world.units[0].statuses.find(status => status.key === "slowResist")?.value).toBe(0.5);
  });

  it("Glacial Augment applies one fixed ray from accepted native immobilization", () => {
    const world = arena([8351], undefined, 400);
    const [self, enemy] = world.units;
    applyCC(world, self, enemy, "root", 1);
    expect(enemy.statuses.find(status => status.key === "slow")?.value).toBe(0.2);
    const x = enemy.x;
    enemy.x = x + 1;
    notifyActualMovement(world, enemy, x, { kind: "walk", endTick: 0, ended: false });
    expect(enemy.statuses.some(status => status.key === "slow")).toBe(false);
  });

  it("First Strike queues a separate first true packet and loses readiness on unanswered first contact", () => {
    const first = arena([8369]);
    spellHit(first, 100);
    advance(first, 11);
    expect(ownerEvents(first, "First Strike deals")).toHaveLength(0);
    advance(first, 12);
    expect(ownerEvents(first, "First Strike deals").map(e => e.text)).toEqual(["First Strike deals 7 true damage"]);
    const second = arena([8369]);
    dealDamage(second, second.units[1], second.units[0], 100, "true", { attack: true });
    advance(second, 8);
    spellHit(second, 100);
    expect(ownerEvents(second, "First Strike triggers")).toHaveLength(0);
  });

  it("Ultimate Hunter adds ultimate haste and credits only a new champion bounty", () => {
    const world = arena([8106], { ultimateHunter: { bounties: 2, opponentClaimed: false } });
    const owner = world.units[0];
    expect(abilityHasteFor(owner, { slot: "R" })).toBe(16);
    expect(abilityHasteFor(owner, { slot: "Q" })).toBe(0);
    dealDamage(world, owner, world.units[1], 1000, "true");
    expect(abilityHasteFor(owner, { slot: "R" })).toBe(21);
    expect(ownerEvents(world, "Ultimate Hunter earns")).toHaveLength(1);
  });

  it("Approach Velocity uses total movement speed and checks facing during an owned slow", () => {
    const world = arena([8410], undefined, 600);
    const [self, enemy] = world.units;
    applyCC(world, self, enemy, "slow", 2, 0.25);
    expect(derive(self).rawMoveSpeed).toBeCloseTo(self.spec.base.moveSpeed * 1.15);
    self.facing = -1;
    advance(world, 1);
    expect(derive(self).rawMoveSpeed).toBe(self.spec.base.moveSpeed);
  });

  it("Cosmic Insight gives the correct distinct haste pools", () => {
    const world = arena([8347]);
    const entity = world.units[0];
    const make = (key: string) => ability({ key, slot: "other", staticCooldown: true, delivery: { kind: "self" } });
    expect(cooldownHasteFor(entity, make("summoner:Ghost"))).toBe(18);
    expect(cooldownHasteFor(entity, make("item:Example"))).toBe(10);
    expect(cooldownHasteFor(entity, make("Custom"))).toBe(0);
  });

  it("Biscuit Delivery tracks earned inventory, max health and queued regeneration", () => {
    const world = arena([8345], { matchSeconds: 360, biscuits: { used: 1, consumeAt: [0, 0] } });
    const owner = world.units[0];
    expect(derive(owner).maxHp).toBe(1030);
    owner.hp = 500;
    advance(world, 0);
    expect(derive(owner).maxHp).toBe(1060);
    expect(owner.hp).toBe(500);
    advance(world, 149);
    expect(derive(owner).maxHp).toBe(1060);
    advance(world, 150);
    expect(derive(owner).maxHp).toBe(1090);
    expect(owner.hp).toBeGreaterThan(550);
    expect(ownerEvents(world, "consumes a biscuit").map(e => e.tick)).toEqual([0,150]);
    expect(() => arena([8345], { matchSeconds: 119, biscuits: { used: 0, consumeAt: [0] } })).toThrow(/earned biscuits/);
  });

  it("Waterwalking drops adaptive force on exit and decays flat speed for one second", () => {
    const world = arena([8232], { waterwalkingRiver: [-1,1] }, 400);
    const self = world.units[0];
    expect(derive(self).bonusAd).toBe(19.2);
    expect(derive(self).rawMoveSpeed - self.spec.base.moveSpeed).toBe(10);
    self.x = 2;
    notifyActualMovement(world, self, 0, { kind: "walk", endTick: 0, ended: false });
    expect(derive(self).bonusAd).toBe(0);
    advance(world, 15);
    expect(derive(self).rawMoveSpeed - self.spec.base.moveSpeed).toBe(5);
    advance(world, 30);
    expect(derive(self).rawMoveSpeed - self.spec.base.moveSpeed).toBe(0);
  });

  it("supports native Braum interception and Yorick's documented First Strike substitution", () => {
    const world = arena([8229], undefined, 600, source(), kit("Braum").spec);
    spellHit(world);
    const braum = world.units[1];
    startCast(world, braum, braum.spec.abilities.find(entry => entry.key === "E")!);
    advance(world, 24);
    expect(ownerEvents(world, "Arcane Comet deals").map(e => e.text)).toEqual(["Arcane Comet deals 0 magic damage"]);
    expect(equipRuneEffects(kit("Yorick").spec, [8351], catalog, rules).selection).toEqual([8369]);
  });

  it("parses explicit bounty, biscuit and river setup through the normal CLI validators", () => {
    expect(ultimateHunterOption(["--ultimate-bounties", "2,claimed"], "--ultimate-bounties", [8106])).toEqual({ bounties: 2, opponentClaimed: true });
    expect(biscuitsOption(["--biscuits", "1,0,5.25"], "--biscuits", [8345])).toEqual({ used: 1, consumeAt: [0, 5.25] });
    expect(riverOption(["--river", "-100,400"], [[8232]])).toEqual([-100,400]);
    expect(() => riverOption(["--river", "all"], [[8229]])).toThrow(/Waterwalking/);
  });
});

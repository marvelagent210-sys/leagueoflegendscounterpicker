import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { startAttack, startCast } from "../../engine/sim/actions";
import { abilityHit, applyEffect, dealDamage, heal, hookContext } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { setForm } from "../../engine/sim/forms";
import { createWorld, step } from "../../engine/sim/simulate";
import type { FighterSpec } from "../../engine/sim/spec";
import { cloneWorld, newUnit } from "../../engine/sim/state";
import { datasetDir } from "../../pipeline/config";
import { loadRuneCatalog } from "../../pipeline/runes/catalog";
import { loadCombatRuneRules } from "../../pipeline/runes/effects";
import { loadShardRules } from "../../pipeline/runes/shardRules";
import { equipRuneEffects } from "../../runes/effects";
import type { RuneEquipOptions } from "../../runes/equipOptions";
import { equipShards } from "../../runes/shards";
import { kit } from "../kits/helpers";
import { idle, lasting } from "../sim/helpers";
import { ability, fighter } from "../sim/kits";

const ID = 8233;
const FORCE = 564 / 17;
const AD = 1692 / 85;
let catalog: Awaited<ReturnType<typeof loadRuneCatalog>>;
let rules: Awaited<ReturnType<typeof loadCombatRuneRules>>;
let shards: Awaited<ReturnType<typeof loadShardRules>>;
beforeAll(async () => {
  catalog = await loadRuneCatalog(path.join(datasetDir("16.21"), "rune-sources"));
  [rules, shards] = await Promise.all([loadCombatRuneRules("16.21", catalog), loadShardRules("16.21", catalog)]);
});

const dummy = (adaptiveType: "Physical" | "Magic" = "Physical", options: Parameters<typeof fighter>[0] = {}): FighterSpec => ({
  ...fighter({ ...options, base: { armor: 0, mr: 0, ...options.base } }), adaptiveType,
});
const equip = (spec: FighterSpec, ids = [ID], options?: RuneEquipOptions) => equipRuneEffects(spec, ids, catalog, rules, options).spec;
const arena = (self: FighterSpec, enemy = dummy(), hp: [number, number] = [1, 1]) => createWorld({
  fighters: [self, enemy], hp, distance: 0, modes: ["idle", "idle"], settings: { maxSeconds: 6, log: true },
});

describe("Absolute Focus native health threshold", () => {
  it.each([[0.69999, false], [0.7, false], [0.70001, true], [1, true]] as const)(
    "uses starting share %s both during the kit hook and after the initial pools settle",
    (share, active) => {
      const spec = dummy("Magic", { hooks: { onStart(ctx) { ctx.memory.startAp = derive(ctx.self).ap; } } });
      const world = arena(equip(spec), equip(dummy()), [share, share]);
      const [self, other] = world.units;
      expect(derive(self).ap).toBeCloseTo(active ? FORCE : 0, 12);
      expect(self.memory.startAp).toBeCloseTo(active ? FORCE : 0, 12);
      expect(derive(other).bonusAd).toBeCloseTo(active ? AD : 0, 12);
      expect(self.hp).toBe(derive(self).maxHp * share);
      expect(self.absoluteFocus?.startingEligible).toBeUndefined();
    },
  );

  it("updates within one tick after native damage and healing before a later spell reads AP", () => {
    const spec = dummy("Magic", { hooks: { onDamageTaken(ctx) { ctx.memory.apAfterDamage = derive(ctx.self).ap; } } });
    const world = arena(equip(spec)), [self, enemy] = world.units;
    expect(derive(self).ap).toBeCloseTo(FORCE, 12);
    dealDamage(world, enemy, self, 600, "true");
    expect(self.hp).toBe(1400);
    expect(self.memory.apAfterDamage).toBe(0);
    expect(derive(self).ap).toBe(0);
    heal(world, self, 1);
    expect(derive(self).ap).toBeCloseTo(FORCE, 12);
    applyEffect(world, self, enemy, { type: "damage", damageType: "magic", amount: { base: 0, ratios: { AP: 1 } } }, { scale: 1 });
    expect(enemy.totals.damageTaken).toBeCloseTo(FORCE, 12);
    expect(world.tick).toBe(0);
  });

  it("uses the post-payment stats for an instant health-cost spell", () => {
    const spell = ability({
      key: "Q", delivery: { kind: "self" }, cost: 35, costType: "health",
      onSelf: [{ type: "heal", amount: { base: 0, ratios: { AP: 1 } } }],
    });
    const world = arena(equip(dummy("Magic", { abilities: [spell] })), dummy(), [0.71, 1]);
    const [self] = world.units;
    expect(derive(self).ap).toBeCloseTo(FORCE, 12);
    startCast(world, self, spell);
    expect(self.hp).toBe(1385);
    expect(self.totals.healing).toBe(0);
    expect(derive(self).ap).toBe(0);
  });

  it("keeps an attack in progress when the owner's health crosses the threshold", () => {
    const world = arena(equip(dummy()));
    const [self, enemy] = world.units;
    startAttack(world, self);
    expect(self.action?.kind).toBe("windup");
    const launch = self.action?.kind === "windup" ? self.action.launchTick : 0;
    dealDamage(world, enemy, self, 601, "true");
    expect(derive(self).bonusAd).toBe(0);
    expect(self.action?.kind).toBe("windup");
    while (world.tick <= launch) step(world, [idle, idle]);
    expect(enemy.totals.damageTaken).toBe(100);
  });

  it("reevaluates when a native maximum-health status changes at constant current health", () => {
    const world = arena(equip(dummy()), dummy(), [0.65, 1]), [self, enemy] = world.units;
    expect(derive(self).bonusAd).toBe(0);
    applyEffect(world, enemy, self, { type: "stat", stat: "health", amount: { base: -200 }, duration: 1 }, { scale: 1 });
    expect(self.hp).toBe(1300);
    expect(derive(self).maxHp).toBe(1800);
    expect(derive(self).bonusAd).toBeCloseTo(AD, 12);
    while (world.tick < 31) step(world, [idle, idle]);
    expect(self.hp).toBe(1300);
    expect(derive(self).maxHp).toBe(2000);
    expect(derive(self).bonusAd).toBe(0);
  });

  it("uses the active projection for Crimson Pact without creating healing or a feedback loop", () => {
    const vlad = { ...kit("Vladimir").spec, bonus: { ap: 50 } };
    const base = derive(arena(vlad).units[0]);
    const activeMax = base.maxHp + FORCE * vlad.statConversions!.apToHealth!;
    const below = arena(equip(vlad), dummy(), [0.7, 1]).units[0];
    expect(below.hp).toBe(base.maxHp * 0.7);
    expect(derive(below).ap).toBe(base.ap);
    const world = arena(equip(vlad), dummy(), [0.701, 1]);
    const [self, enemy] = world.units;
    expect(self.hp).toBeCloseTo(activeMax * 0.701, 11);
    expect(derive(self).maxHp).toBeCloseTo(activeMax, 11);
    dealDamage(world, enemy, self, self.hp - activeMax * 0.7 + 1, "true");
    expect(self.hp / base.maxHp).toBeGreaterThan(0.7);
    expect(derive(self).ap).toBe(base.ap);
    expect(derive(self).maxHp).toBe(base.maxHp);
    heal(world, self, 2);
    expect(self.hp).toBeCloseTo(activeMax * 0.7 + 1, 11);
    expect(self.totals.healing).toBe(2);
    expect(derive(self).ap).toBeCloseTo(base.ap + FORCE, 12);
    expect(derive(self).maxHp).toBeCloseTo(activeMax, 11);
  });
});

describe("Absolute Focus adaptive stat origin", () => {
  it.each([
    ["Magic", { ad: 20, ap: 19 }, 20 + AD, 19],
    ["Physical", { ad: 20, ap: 21 }, 20, 21 + FORCE],
    ["Magic", { ad: 20, ap: 20 }, 20, 20 + FORCE],
    ["Physical", { ad: 20, ap: 20 }, 20 + AD, 20],
  ] as const)("resolves %s ties before application and preserves purchases", (type, bonus, ad, ap) => {
    const world = arena(equip(dummy(type, { bonus }))), [self] = world.units;
    expect(derive(self).bonusAd).toBeCloseTo(ad, 12);
    expect(derive(self).ap).toBeCloseTo(ap, 12);
    expect(self.spec.bonus).toEqual(bonus);
  });

  it.each([false, true])("keeps the exact pre-shard tie across a branched form change with reversed equipment order %s", reversed => {
    const first = { ...dummy("Magic", { bonus: { ad: 0.1, ap: 0.1 } }), form: "first" };
    const second = { ...dummy(), form: "second" };
    const forms: Record<string, FighterSpec> = { first, second };
    forms.first = { ...first, forms };
    forms.second = { ...second, forms };
    const withShards = (spec: FighterSpec) => equipShards(spec, [5008, 5008, 5011], catalog, shards, { adaptiveType: "Magic" }).spec;
    const spec = reversed ? withShards(equip(forms.first)) : equip(withShards(forms.first));
    const world = arena(spec);
    const branch = cloneWorld(world);
    const [self] = branch.units;
    self.statuses.push(lasting("stat", "AP", 500));
    setForm(branch, self, "second");
    expect(derive(self).bonusAd).toBeCloseTo(0.1 + AD, 12);
    expect(derive(self).ap).toBeCloseTo(518.1, 11);
    expect(derive(world.units[0]).bonusAd).toBeCloseTo(0.1, 12);
    expect(derive(world.units[0]).ap).toBeCloseTo(18.1 + FORCE, 12);
  });

  it("shares the same adaptive choice with Gathering Storm and drops only the health-gated grant", () => {
    const world = arena(equip(dummy("Magic"), [ID, 8236], { matchSeconds: 600 }));
    const [self, enemy] = world.units;
    expect(derive(self).ap).toBeCloseTo(8 + FORCE, 12);
    dealDamage(world, enemy, self, 600, "true");
    expect(derive(self).ap).toBe(8);
    heal(world, self, 1);
    expect(derive(self).ap).toBeCloseTo(8 + FORCE, 12);
  });

  it("rechecks Vladimir's threshold when a timed AP award changes his maximum without healing", () => {
    const vlad = kit("Vladimir").spec;
    const spec = { ...vlad, base: { ...vlad.base, hpRegen: 0 } };
    const world = arena(equip(spec, [ID, 8236], { matchSeconds: 599.5 }), dummy(), [0.7001, 1]);
    const [self] = world.units;
    const hp = self.hp;
    expect(derive(self).ap).toBeCloseTo(FORCE, 12);
    while (world.tick < 16) step(world, [idle, idle]);
    expect(derive(self).ap).toBe(8);
    expect(self.hp).toBe(hp);
    expect(self.totals.healing).toBe(0);
  });

  it("uses the combat AP for Kai’Sa’s damage while retaining the item-only evolution threshold", () => {
    const kaisa = { ...kit("Kaisa").spec, bonus: { ap: 90 } };
    const damage = (spec: FighterSpec) => {
      const world = arena(spec), [self, enemy] = world.units;
      const w = self.spec.abilities.find(row => row.key === "W")!;
      abilityHit(world, self, enemy, w, w.onHit!);
      return { amount: enemy.totals.damageTaken, plasma: enemy.statuses.find(status => status.key === "kaisa:plasma")?.value };
    };
    const plain = damage(kaisa), focused = damage(equip(kaisa));
    expect(focused.amount).toBeGreaterThan(plain.amount);
    expect(focused.plasma).toBe(2);
    expect(damage({ ...kaisa, bonus: { ap: 100 } }).plasma).toBe(3);
  });

  it("equips the real champion body and excludes clone and pet-marked paths", () => {
    const clone = arena(equip({ ...dummy(), unitClass: "clone" }));
    expect(clone.units[0].absoluteFocus).toBeUndefined();
    expect(derive(clone.units[0]).bonusAd).toBe(0);
    const owned = arena(equip(dummy()), dummy());
    expect(owned.units[0].absoluteFocus).toBeDefined();
    expect(owned.units[1].absoluteFocus).toBeUndefined();
    const pet = newUnit(owned.units[0].spec, 0, 0, 2000, 0);
    pet.petId = 1;
    pet.spec.hooks?.onStart?.(hookContext(owned, pet));
    expect(pet.absoluteFocus).toBeUndefined();
  });
});

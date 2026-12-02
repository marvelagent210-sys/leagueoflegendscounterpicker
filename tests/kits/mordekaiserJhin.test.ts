import { describe, expect, it } from "vitest";
import { startCast } from "../../engine/sim/actions";
import { abilityHit, hookContext } from "../../engine/sim/combat";
import { derive } from "../../engine/sim/derived";
import { createWorld } from "../../engine/sim/simulate";
import { kit } from "./helpers";

describe("Mordekaiser's Realm of Death against a fixed attack speed", () => {
  it("steals Jhin's attack speed as bonus attack speed through his base, not his ratio of 0: his stats stay finite", () => {
    const mordekaiser = kit("Mordekaiser"), jhin = kit("Jhin");
    expect(jhin.spec.base.attackSpeed.ratio).toBe(0);
    const world = createWorld({ fighters: [mordekaiser.spec, jhin.spec], distance: 100, modes: ["idle", "idle"] });
    const [self, enemy] = world.units;
    const r = self.spec.abilities.find((a) => a.key === "R")!;
    const before = derive(enemy);
    startCast(world, self, r);
    abilityHit(world, self, enemy, r, r.onHit ?? []);
    self.spec.hooks?.onAbilityHit?.({ ...hookContext(world, self, r), target: enemy } as never);
    const after = derive(enemy);
    for (const value of [after.bonusAd, after.ad, after.attackSpeed, after.bonusAttackSpeed, after.moveSpeed]) expect(Number.isFinite(value)).toBe(true);
    // A tenth of his total attack speed, over his base, comes off his bonus attack speed (and so his AD).
    expect(after.bonusAttackSpeed).toBeLessThan(before.bonusAttackSpeed);
    expect(after.bonusAd).toBeLessThan(before.bonusAd);
  });
});

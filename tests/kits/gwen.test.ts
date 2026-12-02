import { describe, expect, it } from "vitest";
import { startCast } from "../../engine/sim/actions";
import { perceive } from "../../engine/sim/behavior";
import { createWorld, fork, step } from "../../engine/sim/simulate";
import type { World } from "../../engine/sim/state";
import { kit } from "./helpers";

const gwen = kit("Gwen"), chogath = kit("Chogath");

/** Gwen at 0, Cho'Gath `distance` away, both fighting; Cho'Gath starts Rupture on her. */
function rupture(distance: number): World {
  const world = createWorld({ fighters: [gwen.spec, chogath.spec], distance, modes: ["fight", "fight"], settings: { reactionTime: 0 } });
  world.units[0].x = 0; world.units[1].x = distance;
  const q = world.units[1].spec.abilities.find((a) => a.key === "Q")!;
  // Direction 1 is toward the enemy: the area lands on Gwen.
  startCast(world, world.units[1], q, { direction: 1, distance });
  step(world, [() => undefined, () => undefined]);
  return world;
}

describe("Hallowed Mist against an ability from beyond it", () => {
  it("raises the mist when Cho'Gath casts Rupture from beyond its 480 radius", () => {
    const world = rupture(700);
    expect(perceive(world, 0).threats.some((t) => t.source === "Q")).toBe(true);
    expect(gwen.spec.behavior!(perceive(world, 0))).toEqual({ kind: "cast", ability: "W" });
  });

  it("does not spend it on a Rupture cast from inside the radius, which the mist would not keep out", () => {
    const world = rupture(300);
    expect(gwen.spec.behavior!(perceive(world, 0))).not.toEqual({ kind: "cast", ability: "W" });
  });

  it("keeps out a Rupture from beyond it, and not one from inside it", () => {
    const land = (distance: number, mist: boolean) => {
      // The default reaction time: with none, Gwen would always step out of Rupture.
      const world = createWorld({ fighters: [gwen.spec, chogath.spec], distance, modes: ["idle", "idle"] });
      world.units[0].x = 0; world.units[1].x = distance;
      const idle = () => undefined;
      if (mist) {
        startCast(world, world.units[0], world.units[0].spec.abilities.find((a) => a.key === "W")!);
        for (let i = 0; i < 3; i++) step(world, [idle, idle]);
      }
      const before = world.units[0].hp;
      startCast(world, world.units[1], world.units[1].spec.abilities.find((a) => a.key === "Q")!, { direction: 1, distance });
      let knockedUp = false;
      for (let i = 0; i < 45; i++) {
        // The branch where Rupture lands (fork keeps the world it is given as that branch).
        const splits = step(world, [idle, idle]);
        if (splits.length) fork(world, splits);
        if (world.units[0].statuses.some((status) => status.kind === "cc")) knockedUp = true;
      }
      return { damage: before - world.units[0].hp, knockedUp };
    };
    expect(land(700, false)).toMatchObject({ knockedUp: true });
    expect(land(700, false).damage).toBeGreaterThan(0);
    expect(land(700, true)).toEqual({ damage: 0, knockedUp: false });
    expect(land(300, true).knockedUp).toBe(true);
    expect(land(300, true).damage).toBeGreaterThan(0);
  });
});

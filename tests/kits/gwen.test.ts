import { describe, expect, it } from "vitest";
import { startCast } from "../../engine/sim/actions";
import { perceive } from "../../engine/sim/behavior";
import { createWorld, step } from "../../engine/sim/simulate";
import type { World } from "../../engine/sim/state";
import { kit } from "./helpers";

const gwen = kit("Gwen"), chogath = kit("Chogath");

/** Gwen at 0, Cho'Gath `distance` away, both fighting; Cho'Gath starts Rupture on her. */
function rupture(distance: number): World {
  const world = createWorld({ fighters: [gwen.spec, chogath.spec], distance, modes: ["fight", "fight"], settings: { reactionTime: 0 } });
  world.units[0].x = 0; world.units[1].x = distance;
  const q = world.units[1].spec.abilities.find((a) => a.key === "Q")!;
  startCast(world, world.units[1], q, { direction: -1, distance });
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
});

import { describe, expect, it } from "vitest";
import { derive } from "../../engine/sim/derived";
import { createWorld, step } from "../../engine/sim/simulate";
import { KITS } from "../../kits/champions/index";
import { kit } from "./helpers";

/** What a level-20 full build has collected by then (about 25-30 minutes), as the project owner gave them on 3 December 2026. */
const DEFAULTS: Record<string, Record<string, number>> = {
  Veigar: { phenomenalEvilStacks: 350 },
  Senna: { mist: 120 },
  Swain: { souls: 60 },
  Kindred: { marks: 10 },
  Sona: { accelerando: 120 },
  Thresh: { souls: 150 },
  Nasus: { siphoningStacks: 600 },
  Smolder: { dragonPractice: 315 },
  AurelionSol: { stardust: 300 },
  Sion: { soulFurnaceHealth: 1800 },
};

describe("stacks collected by level 20", () => {
  it("default to a level-20 full build's", () => {
    for (const [champion, options] of Object.entries(DEFAULTS)) {
      for (const [key, value] of Object.entries(options)) expect(KITS[champion]!.options?.[key]?.default, `${champion} ${key}`).toBe(value);
    }
  });

  it("start Thresh's fight with his 150 souls: 150 ability power and armor more than none", () => {
    const at = (souls: number) => {
      const world = createWorld({ fighters: [kit("Thresh", { souls }).spec, kit("Garen").spec], distance: 1000, modes: ["idle", "idle"] });
      step(world, [() => undefined, () => undefined]);
      return derive(world.units[0]);
    };
    const none = at(0), full = at(150);
    expect(full.ap - none.ap).toBeCloseTo(150, 9);
    expect(full.armor.bonus - none.armor.bonus).toBeCloseTo(150, 9);
  });
});

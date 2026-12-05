/**
 * How much a matchup depends on the uncertain game-state assumptions of its two kits
 * (docs/IMPROVEMENT_ROADMAP.md step 7): stacks, souls, charges and other history a level-20 duel
 * can only declare. Each is tried at a lower and a higher value than the one set, the other
 * settings unchanged, and the matchup's plain-stat score is compared with the score as set.
 *
 * The values below are illustrative readings of an earlier or later, poorer or richer game, not
 * measured distributions: half and double a farmed default where the kit allows it, the ends of
 * a small count (turrets, graves), and on and off for a yes-or-no assumption. Mechanics that the
 * kits interpret from unmeasured geometry (Ziggs's bounce share, Zyra's targeters) and policies
 * (Jinx's weapon choice) are not game state and are left out, as are Udyr's ranks, which each
 * matchup already chooses.
 */
import { KITS } from "../../kits/champions/index";
import type { AppSettings } from "./settings";

/** The values tried for each uncertain assumption, by champion and option. */
export const ASSUMPTION_ALTERNATIVES: Readonly<Record<string, Readonly<Record<string, readonly number[]>>>> = {
  AurelionSol: { stardust: [150, 600] },
  Bard: { chimes: [20, 80] },
  Belveth: { lavender: [20, 80], trueForm: [1] },
  Chogath: { feastStacks: [6, 12] },
  Draven: { adoration: [100] },
  Garen: { courageStacks: [75] },
  Gnar: { rage: [0, 100] },
  Heimerdinger: { turrets: [1] },
  Kindred: { marks: [5, 20], targetMarked: [1] },
  Nasus: { siphoningStacks: [300, 1200] },
  Senna: { mist: [60, 240] },
  Sett: { facebreakerStun: [0] },
  Shyvana: { scalemail: [15, 60] },
  Sion: { soulFurnaceHealth: [900, 3600] },
  Smolder: { dragonPractice: [160, 630] },
  Sona: { accelerando: [0, 60] },
  Swain: { souls: [30, 120] },
  Thresh: { souls: [75, 300] },
  Veigar: { phenomenalEvilStacks: [175, 700] },
  Yorick: { graves: [1, 4] },
  Zyra: { initialSeeds: [4, 8] },
};

/** One case: a side's champion with one option at another value. */
export interface AssumptionCase {
  side: 0 | 1;
  champion: string;
  key: string;
  label: string;
  /** The value as set, and the value tried. */
  from: number;
  to: number;
}

/** The cases for a matchup under `settings`: each uncertain option of each side, at each other value. */
export function assumptionCases(you: string, enemy: string, settings: AppSettings): AssumptionCase[] {
  const cases: AssumptionCase[] = [];
  ([you, enemy] as const).forEach((champion, side) => {
    const options = KITS[champion]?.options ?? {};
    for (const [key, values] of Object.entries(ASSUMPTION_ALTERNATIVES[champion] ?? {})) {
      const option = options[key];
      if (!option) continue;
      const from = settings.kitOptions[champion]?.[key] ?? option.default;
      for (const to of values) if (to !== from) cases.push({ side: side as 0 | 1, champion, key, label: option.label, from, to });
    }
  });
  return cases;
}

/** The settings of a case: the option changed for that champion, everything else as set. */
export function caseSettings(settings: AppSettings, entry: AssumptionCase): AppSettings {
  return { ...settings, kitOptions: { ...settings.kitOptions, [entry.champion]: { ...settings.kitOptions[entry.champion], [entry.key]: entry.to } } };
}

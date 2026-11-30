import { describe, expect, it } from "vitest";
import { SCENARIOS, SCENARIO_WEIGHTS } from "../../engine/sim/scenarios";
import { SAMPLES, SPREAD, nearbyWeights, rankStability, settledTop } from "../../web/src/stability";

const weights = { ...SCENARIO_WEIGHTS };
const all = (value: number) => SCENARIOS.map(() => value);

describe("ranking stability under nearby scenario weights", () => {
  it("samples the same weights every time, each between half and double the one set", () => {
    const samples = nearbyWeights(weights);
    expect(samples).toHaveLength(SAMPLES);
    expect(nearbyWeights(weights)).toEqual(samples);
    for (const sample of samples) {
      for (const id of SCENARIOS) {
        expect(sample[id]).toBeGreaterThanOrEqual(weights[id] / SPREAD - 1e-12);
        expect(sample[id]).toBeLessThanOrEqual(weights[id] * SPREAD + 1e-12);
      }
    }
  });

  it("keeps a pick ahead on every scenario in its place", () => {
    const rows = [{ id: "a", scenarios: all(0.8) }, { id: "b", scenarios: all(0.2) }, { id: "c", scenarios: all(-0.5) }];
    const stability = rankStability(rows, weights);
    expect(stability.get("a")).toEqual({ best: 1, worst: 1, aheadOfNext: 1 });
    expect(stability.get("c")).toEqual({ best: 3, worst: 3, aheadOfNext: 1 });
    expect(settledTop(rows, stability, 3)).toBe(3);
  });

  it("shows two picks ahead in different scenarios trading places", () => {
    // One wins the all-ins, the other everything else, at about the same score.
    const engage = SCENARIOS.map((id) => (id === "youEngage" || id === "enemyEngages" || id === "brawl" ? 0.6 : -0.2));
    const others = SCENARIOS.map((id) => (id === "youEngage" || id === "enemyEngages" || id === "brawl" ? -0.1 : 0.9));
    const rows = [{ id: "a", scenarios: engage }, { id: "b", scenarios: others }];
    const stability = rankStability(rows, weights);
    expect(stability.get("a")!.worst).toBe(2);
    expect(stability.get("b")!.best).toBe(1);
    expect(stability.get("a")!.aheadOfNext).toBeGreaterThan(0);
    expect(stability.get("a")!.aheadOfNext).toBeLessThan(1);
    expect(settledTop(rows, stability, 2)).toBe(0);
  });

  it("leaves out scenarios that don't apply, as the scores do", () => {
    const rows = [{ id: "a", scenarios: SCENARIOS.map((_, i) => (i === 4 ? null : 0.5)) }, { id: "b", scenarios: all(0.1) }];
    expect(rankStability(rows, weights).get("a")).toEqual({ best: 1, worst: 1, aheadOfNext: 1 });
  });
});

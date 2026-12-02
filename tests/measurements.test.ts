/**
 * In-game measurements (docs/MEASUREMENTS.md): every recorded case must agree with the model
 * within its tolerance. A disagreement fails here until the model is fixed or the measurement
 * is shown wrong; planned cases only have to be playable.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { type MeasurementContext, type MeasurementsFile, checkMeasurements, loadMeasurements, measurementContext, validateMeasurements } from "../pipeline/measurements";

let file: MeasurementsFile;
let context: MeasurementContext;
beforeAll(async () => {
  file = await loadMeasurements("16.23");
  context = await measurementContext("16.23");
});

describe("in-game measurements", () => {
  it("are well formed: unique ids, known kinds, and observations that say who, when, on which version and how", () => {
    expect(file.cases.length).toBeGreaterThan(0);
    const base = file.cases[0]!;
    const broken = (change: object) => () => validateMeasurements({ ...file, cases: [{ ...base, ...change }] } as MeasurementsFile, "16.23");
    expect(broken({ observed: { value: 100, recordedBy: "", recordedAt: "2026-12-01", gameVersion: "26.23", method: "x" } })).toThrow(/observation needs/);
    expect(broken({ kind: "dps" })).toThrow(/unknown kind/);
    expect(broken({ kind: "stat", stat: undefined })).toThrow(/a stat case names one of/);
    expect(broken({ kind: "stat", stat: "lifeSteal" })).toThrow(/a stat case names one of/);
    expect(broken({ kind: "damage", stat: "armor" })).toThrow(/only a stat case names a stat/);
    expect(() => validateMeasurements({ ...file, cases: [base, base] }, "16.23")).toThrow(/repeated/);
  });

  it("agree with the model where recorded, and are playable where planned", async () => {
    const results = await checkMeasurements(file, context);
    for (const result of results) {
      expect(Number.isFinite(result.predicted), result.id).toBe(true);
      if (result.observed !== undefined) expect(result.ok, `${result.id}: game ${result.observed}, model ${result.predicted}`).toBe(true);
      // A planned damage case that deals nothing is set up wrong (out of range, a dummy that can't be hit).
      if (file.cases.find((c) => c.id === result.id)!.kind === "damage") expect(result.predicted, result.id).toBeGreaterThan(0);
    }
  }, 600_000);

  it("read the stat panel, cooldowns and rune pages as the game shows them", async () => {
    const predict = async (id: string, change: object = {}) => {
      const entry = file.cases.find((c) => c.id === id)!;
      return (await checkMeasurements({ ...file, cases: [{ ...entry, ...change }] }, context))[0]!.predicted;
    };
    // The protocol's Ability Haste shard is 8 ability haste; four crit items are every attack a crit.
    expect(await predict("annie-stat-ability-haste")).toBe(8);
    expect(await predict("jinx-stat-crit-chance-four-items")).toBeCloseTo(1, 9);
    // A cooldown after haste: base × 100 / (100 + haste), and Malignance's ultimate haste shortens R.
    expect(await predict("annie-q-cooldown") * (100 + 8) / 100).toBeCloseTo(4, 6);
    expect(await predict("annie-r-cooldown-malignance")).toBeLessThan(await predict("annie-r-cooldown"));
    // The rune page adds Electrocute's damage to the same three hits.
    const electrocute = file.cases.find((c) => c.id === "annie-electrocute")!;
    const without = await predict("annie-electrocute", { setup: { ...electrocute.setup, runes: undefined } });
    expect(await predict("annie-electrocute")).toBeGreaterThan(without + 100);
  }, 120_000);

  it("compare a recorded value against the tolerance", async () => {
    const entry = file.cases.find((c) => c.id === "garen-basic-attack")!;
    const [predicted] = await checkMeasurements({ ...file, cases: [entry] }, context);
    const record = (value: number) => ({ ...entry, observed: { value, recordedBy: "test", recordedAt: "2026-12-01", gameVersion: "26.23", method: "dummy health" } });
    const [close] = await checkMeasurements({ ...file, cases: [record(predicted!.predicted + 0.5)] }, context);
    const [far] = await checkMeasurements({ ...file, cases: [record(predicted!.predicted * 1.2)] }, context);
    expect(close!.ok).toBe(true);
    expect(far!.ok).toBe(false);
  }, 120_000);
});

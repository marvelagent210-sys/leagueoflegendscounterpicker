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
  file = await loadMeasurements("16.21");
  context = await measurementContext("16.21");
});

describe("in-game measurements", () => {
  it("are well formed: unique ids, known kinds, and observations that say who, when, on which version and how", () => {
    expect(file.cases.length).toBeGreaterThan(0);
    const base = file.cases[0]!;
    const broken = (change: object) => () => validateMeasurements({ ...file, cases: [{ ...base, ...change }] } as MeasurementsFile, "16.21");
    expect(broken({ observed: { value: 100, recordedBy: "", recordedAt: "2026-12-01", gameVersion: "26.21", method: "x" } })).toThrow(/observation needs/);
    expect(broken({ kind: "dps" })).toThrow(/unknown kind/);
    expect(() => validateMeasurements({ ...file, cases: [base, base] }, "16.21")).toThrow(/repeated/);
  });

  it("agree with the model where recorded, and are playable where planned", async () => {
    const results = await checkMeasurements(file, context);
    for (const result of results) {
      expect(Number.isFinite(result.predicted), result.id).toBe(true);
      if (result.observed !== undefined) expect(result.ok, `${result.id}: game ${result.observed}, model ${result.predicted}`).toBe(true);
    }
  }, 300_000);

  it("compare a recorded value against the tolerance", async () => {
    const entry = file.cases.find((c) => c.id === "garen-basic-attack")!;
    const [predicted] = await checkMeasurements({ ...file, cases: [entry] }, context);
    const record = (value: number) => ({ ...entry, observed: { value, recordedBy: "test", recordedAt: "2026-12-01", gameVersion: "26.21", method: "dummy health" } });
    const [close] = await checkMeasurements({ ...file, cases: [record(predicted!.predicted + 0.5)] }, context);
    const [far] = await checkMeasurements({ ...file, cases: [record(predicted!.predicted * 1.2)] }, context);
    expect(close!.ok).toBe(true);
    expect(far!.ok).toBe(false);
  }, 120_000);
});

/**
 * npm run check:measurements [-- --dataset 16.21]
 *
 * Plays every in-game measurement case (data/<dataset>/measurements.json, docs/MEASUREMENTS.md)
 * in the engine: for a recorded case, whether the game's value is within its tolerance; for a
 * planned one, what the model predicts, for whoever records it. Exits 1 when a recorded case
 * disagrees with the model.
 */
import { DATA_DIR } from "../config";
import { latestDataset } from "../datasets";
import { checkMeasurements, loadMeasurements, measurementContext } from "../measurements";

const args = process.argv.slice(2);
const at = args.indexOf("--dataset");
const dataset = at >= 0 ? args[at + 1]! : await latestDataset(DATA_DIR, "measurements.json");
const file = await loadMeasurements(dataset);
const results = await checkMeasurements(file, await measurementContext(dataset));
const unit = (id: string) => (file.cases.find((c) => c.id === id)!.kind === "firstHit" ? " s" : "");
const number = (value: number, id: string) => `${unit(id) ? value.toFixed(3) : value.toFixed(1)}${unit(id)}`;
for (const result of results) {
  const line = result.observed === undefined
    ? `planned   ${result.id}: the model predicts ${number(result.predicted, result.id)}`
    : `${result.ok ? "ok      " : "MISMATCH"}  ${result.id}: game ${number(result.observed, result.id)}, model ${number(result.predicted, result.id)} (allowed ±${number(result.allowed!, result.id)})`;
  console.log(line);
}
const recorded = results.filter((r) => r.observed !== undefined);
const failed = recorded.filter((r) => !r.ok);
console.log(`\n${results.length} cases: ${recorded.length} recorded (${failed.length} disagree), ${results.length - recorded.length} planned.`);
if (failed.length) process.exit(1);

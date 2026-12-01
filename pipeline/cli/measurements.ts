/**
 * npm run check:measurements [-- --dataset 16.21] [--checklist]
 *
 * Plays every in-game measurement case (data/<dataset>/measurements.json, docs/MEASUREMENTS.md)
 * in the engine: for a recorded case, whether the game's value is within its tolerance; for a
 * planned one, what the model predicts, for whoever records it. Exits 1 when a recorded case
 * disagrees with the model. --checklist prints the planned cases instead, as a list to play
 * through with each prediction (docs/measurement-checklist.md).
 */
import { DATA_DIR } from "../config";
import { latestDataset } from "../datasets";
import { checkMeasurements, loadMeasurements, measurementContext } from "../measurements";

const args = process.argv.slice(2);
const at = args.indexOf("--dataset");
const dataset = at >= 0 ? args[at + 1]! : await latestDataset(DATA_DIR, "measurements.json");
const file = await loadMeasurements(dataset);
const results = await checkMeasurements(file, await measurementContext(dataset));
const unit = (id: string) => (["firstHit", "cooldown"].includes(file.cases.find((c) => c.id === id)!.kind) ? " s" : "");
// Rates read to three decimals (attack speed, crit chance, seconds); the rest to one.
const fine = (id: string) => { const c = file.cases.find((entry) => entry.id === id)!; return unit(id) !== "" || c.stat === "attackSpeed" || c.stat === "critChance"; };
const number = (value: number, id: string) => `${fine(id) ? value.toFixed(3) : value.toFixed(1)}${unit(id)}`;
if (args.includes("--checklist")) {
  // The planned cases as a list to play through, grouped in the order docs/MEASUREMENTS.md suggests.
  const groups: Array<[string, (c: (typeof file.cases)[number]) => boolean]> = [
    ["C. Stat panel and cooldowns (screenshots)", (c) => c.kind === "stat" || c.kind === "cooldown"],
    ["A. Damage with items and dummy settings", (c) => c.kind === "damage" && !c.setup.runes?.length],
    ["D. Runes on the dummy", (c) => c.kind === "damage" && !!c.setup.runes?.length],
    ["B. Timing (60 fps recording)", (c) => c.kind === "firstHit"],
  ];
  const lines = [`# Measurement checklist, dataset ${file.dataset}`, "", "Each line: what to do, then what the model predicts. Write what you read next to it; docs/MEASUREMENTS.md has the setup.", ""];
  for (const [title, member] of groups) {
    const planned = results.filter((r) => r.observed === undefined && member(file.cases.find((c) => c.id === r.id)!));
    if (!planned.length) continue;
    lines.push(`## ${title}`, "");
    for (const result of planned) {
      const c = file.cases.find((entry) => entry.id === result.id)!;
      const dummy = c.kind === "damage" || c.kind === "firstHit" ? ` Dummy: ${c.setup.target.hp} health, ${c.setup.target.armor} armor, ${c.setup.target.mr} magic resistance.` : "";
      lines.push(`- [ ] **${c.id}** (${c.champion}): ${c.steps}${dummy} Model: **${number(result.predicted, result.id)}**. Game: ____`);
    }
    lines.push("");
  }
  console.log(lines.join("\n"));
  process.exit(0);
}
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

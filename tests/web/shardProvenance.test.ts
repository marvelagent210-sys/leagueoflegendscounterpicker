import { readFile } from "node:fs/promises";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { REPO_ROOT } from "../../pipeline/config";
import { buildsProvenance, simulationProvenance } from "../../pipeline/sim/fingerprint";
import { pairInputs } from "../../pipeline/sim/pairKeys";

vi.mock("node:fs/promises", async () => {
  const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
  return { ...actual, readFile: vi.fn(actual.readFile) };
});
const actual = await vi.importActual<typeof import("node:fs/promises")>("node:fs/promises");
afterEach(() => vi.mocked(readFile).mockImplementation(actual.readFile));

describe("browser shard provenance and default pairing reuse", () => {
  it.each([
    // Both matrices play the stored rune pages, so the shards (and the hook composition the
    // runes share with items) reach both workers.
    ["runes/shards.ts", true, true],
    ["pipeline/runes/shardRules.ts", true, true],
    // Pair keys read a data file's content, which a trailing newline doesn't change.
    ["data/16.23/rune-shard-sources.json", false, false],
    ["items/equip.ts", true, true],
  ] as const)("changing %s invalidates browser results without hiding default-worker dependencies", async (file, changesBuildWorker, changesPlainWorker) => {
    const [plain, builds, plainPairs, buildPairs] = await Promise.all([
      simulationProvenance("16.23"), buildsProvenance("16.23"),
      pairInputs("16.23", "sim"), pairInputs("16.23", "builds", "sixItems"),
    ]);
    // A code change: pair keys read code as it runs, so a module needs a statement, not a newline.
    appendTo(file, file.endsWith(".ts") ? "\nexport const provenanceProbe = 1;\n" : "\n");
    const [changedPlain, changedBuilds, changedPlainPairs, changedBuildPairs] = await Promise.all([
      simulationProvenance("16.23"), buildsProvenance("16.23"),
      pairInputs("16.23", "sim"), pairInputs("16.23", "builds", "sixItems"),
    ]);
    expect(changedPlain.fingerprint).not.toBe(plain.fingerprint);
    expect(changedBuilds.fingerprint).not.toBe(builds.fingerprint);
    expect(changedPlainPairs.kits).toEqual(plainPairs.kits);
    if (changesPlainWorker) expect(changedPlainPairs.shared).not.toBe(plainPairs.shared);
    else expect(changedPlainPairs).toEqual(plainPairs);
    expect(changedBuildPairs.kits).toEqual(buildPairs.kits);
    if (changesBuildWorker) expect(changedBuildPairs.shared).not.toBe(buildPairs.shared);
    else expect(changedBuildPairs).toEqual(buildPairs);
  });

  it("keeps every pairing when a module's comments change, and still marks the browser's results", async () => {
    const [plain, plainPairs, buildPairs] = await Promise.all([simulationProvenance("16.23"), pairInputs("16.23", "sim"), pairInputs("16.23", "builds", "sixItems")]);
    appendTo("items/equip.ts", "\n/** A note: what runs is unchanged. */\n");
    const [changedPlain, changedPlainPairs, changedBuildPairs] = await Promise.all([simulationProvenance("16.23"), pairInputs("16.23", "sim"), pairInputs("16.23", "builds", "sixItems")]);
    expect(changedPlain.fingerprint).not.toBe(plain.fingerprint);
    expect(changedPlainPairs).toEqual(plainPairs);
    expect(changedBuildPairs).toEqual(buildPairs);
  });
});

/** Reads `file` (from the repository) with `text` appended, until the test ends. */
function appendTo(file: string, text: string): void {
  const target = path.join(REPO_ROOT, file);
  vi.mocked(readFile).mockImplementation(async (...args) => {
    const value = await actual.readFile(...args);
    if (path.resolve(String(args[0])) !== target) return value;
    return typeof value === "string" ? `${value}${text}` : Buffer.concat([value, Buffer.from(text)]);
  });
}

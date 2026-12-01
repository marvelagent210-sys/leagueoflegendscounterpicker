import path from "node:path";
import { describe, expect, it } from "vitest";
import { DATA_DIR } from "../pipeline/config";
import { changes, compareBy, datasetDiff } from "../pipeline/cli/datasetDiff";

describe("the parsed data a new patch changes (npm run diff:datasets)", () => {
  it("lists leaf changes by path, comparing arrays of plain values whole", () => {
    expect(changes({ a: 1, b: { c: [1, 2], d: "x" } }, { a: 1, b: { c: [1, 3], d: "y" }, e: true })).toEqual([
      { path: "b.c", from: [1, 2], to: [1, 3] },
      { path: "b.d", from: "x", to: "y" },
      { path: "e", from: undefined, to: true },
    ]);
    expect(changes([{ v: 1 }], [{ v: 1 }, { v: 2 }])).toEqual([{ path: "[1]", from: undefined, to: { v: 2 } }]);
  });

  it("keys entries, leaving out provenance", () => {
    const from = [{ name: "A", gold: 100, page: { title: "A", revid: 1 } }, { name: "B", gold: 5 }];
    const to = [{ name: "A", gold: 100, page: { title: "A", revid: 2 } }, { name: "C", gold: 5 }];
    expect(compareBy(from, to, (e) => e.name, (e) => e)).toEqual({ added: ["C"], removed: ["B"], changed: [] });
    expect(compareBy(from, [{ ...from[0]!, gold: 120 }], (e) => e.name, (e) => e).changed).toEqual([{ key: "A", changes: [{ path: "gold", from: 100, to: 120 }] }]);
  });

  it("reports patch 26.21's changes against 26.20", async () => {
    const report = await datasetDiff(path.join(DATA_DIR, "16.20"), path.join(DATA_DIR, "16.21"));
    expect(report).toContain("# Parsed data changes, patch 26.20 → 26.21");
    expect(report).toContain("- **Jinx**: `forms[0].stats.attackDamage.perLevel`: 3.25 → 3; `forms[0].stats.hp.base`: 630 → 610");
    expect(await datasetDiff(path.join(DATA_DIR, "16.21"), path.join(DATA_DIR, "16.21"))).toContain("- Champions: 0 with changed base stats.");
  });
});

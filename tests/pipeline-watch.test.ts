import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { type WatchReport, areasOf, datasetPins, diffUrl, pinsIn, reportMarkdown } from "../pipeline/cli/watchSources";

const dirs: string[] = [];
afterAll(async () => { for (const dir of dirs) await rm(dir, { recursive: true, force: true }); });
const champions = new Map([["Darius", "Darius"], ["Lee Sin", "LeeSin"], ["LeeSin", "LeeSin"]]);

describe("patch monitoring (npm run watch:sources)", () => {
  it("finds every pinned page in a dataset's files, with the files that pin it, and skips results", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), "watch-"));
    dirs.push(dir);
    await mkdir(path.join(dir, "abilities"));
    await writeFile(path.join(dir, "wiki-revisions.json"), JSON.stringify({ Darius: 10, "Module:ItemData/data": 20 }));
    await writeFile(path.join(dir, "abilities", "Darius.json"), JSON.stringify([{ name: "Decimate", page: { title: "Template:Data Darius/Decimate", revid: 30 } }]));
    await writeFile(path.join(dir, "items.json"), JSON.stringify({ sources: { itemData: { title: "Module:ItemData/data", revid: 20 } } }));
    await writeFile(path.join(dir, "simulated.json"), JSON.stringify({ x: { title: "Not a source", revid: 1 } }));
    const pins = await datasetPins(dir);
    expect(pins).toEqual([
      { title: "Darius", revid: 10, files: ["wiki-revisions.json"] },
      { title: "Module:ItemData/data", revid: 20, files: ["items.json", "wiki-revisions.json"] },
      { title: "Template:Data Darius/Decimate", revid: 30, files: ["abilities/Darius.json"] },
    ]);
    expect(pinsIn([{ a: { title: "X", revid: 1, b: [{ title: "Y", revid: 2 }] } }])).toEqual([{ title: "X", revid: 1 }, { title: "Y", revid: 2 }]);
  });

  it("says what a page feeds: its champion's kit, the shared items, spells, runes or champion data, or the rules", () => {
    const pin = (title: string, ...files: string[]) => ({ title, revid: 1, files });
    expect(areasOf(pin("Template:Data Lee Sin/Safeguard", "abilities/LeeSin.json"), champions)).toEqual({ areas: ["champion"], champion: "LeeSin" });
    expect(areasOf(pin("Darius", "wiki-revisions.json"), champions)).toEqual({ areas: ["champion"], champion: "Darius" });
    expect(areasOf(pin("Module:ChampionData/data", "manifest.json"), champions)).toEqual({ areas: ["championData"] });
    // The spell data module is the spells' first, and also feeds the kit that quotes it.
    expect(areasOf(pin("Module:SpellData/data", "abilities/Zoe.json", "summoners.json"), champions)).toEqual({ areas: ["spells", "champion"], champion: "Zoe" });
    expect(areasOf(pin("Combat status", "items.json", "rune-combat-sources.json"), champions)).toEqual({ areas: ["items", "runes"] });
    expect(areasOf(pin("Haste", "wiki-revisions.json"), champions)).toEqual({ areas: ["rules"] });
  });

  it("writes a report with a diff to review for each changed page", () => {
    const report: WatchReport = {
      dataset: "16.21", patch: "26.21", checkedAt: "2026-11-30T00:00:00.000Z", pages: 3, missing: [],
      ddragon: { pinned: "16.21.1", latest: "16.23.1" }, cdragon: { pinned: "a", latest: "a" },
      changed: [{ title: "Template:Data Darius/Decimate", revid: 30, latest: 31, timestamp: "2026-11-20T00:00:00Z", files: ["abilities/Darius.json"], areas: ["champion"], champion: "Darius", diff: diffUrl("Template:Data Darius/Decimate", 30, 31) }],
    };
    const markdown = reportMarkdown(report);
    expect(markdown).toContain("Data Dragon: **16.23.1** (the dataset has 16.21.1)");
    expect(markdown).toContain("Community Dragon: a, unchanged");
    expect(markdown).toContain("1 champions' kits change, so their pairings would be computed again: Darius.");
    expect(markdown).toContain("diff=31&oldid=30");
    expect(reportMarkdown({ ...report, changed: [] })).toContain("No pinned wiki page has changed.");
  });
});

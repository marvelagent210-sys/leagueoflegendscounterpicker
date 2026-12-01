import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { rebundle, reportMarkdown } from "../../pipeline/runes/sourceBundles";

const sha = (text: string) => createHash("sha256").update(text).digest("hex");
const page = (title: string, revid: number, content: string, pageid?: number) => ({ title, ...(pageid !== undefined ? { pageid } : {}), revid, timestamp: "2026-01-01T00:00:00Z", content, sha256: sha(content) });

describe("a new patch's rune source bundles", () => {
  const previous = { schema: 1 as const, dataset: "16.21", patch: "26.21", pages: [page("Conqueror", 10, "old", 5), page("Rune", 20, "same")] };
  const current = new Map([
    ["Conqueror", { title: "Conqueror", pageid: 5, revid: 11, timestamp: "2026-11-30T00:00:00Z", content: "new" }],
    ["Rune", { title: "Rune", pageid: 6, revid: 20, timestamp: "2026-01-01T00:00:00Z", content: "same" }],
  ]);

  it("take the same pages, in order, at their current revisions and hashes, under the new dataset", () => {
    const { bundle, changed } = rebundle(previous, current, "16.23", "26.23", "combat");
    expect(bundle).toMatchObject({ dataset: "16.23", patch: "26.23" });
    expect(bundle.pages.map((p) => [p.title, p.revid, p.sha256])).toEqual([["Conqueror", 11, sha("new")], ["Rune", 20, sha("same")]]);
    // The previous bundle's shape is kept: a page id only where it had one.
    expect("pageid" in bundle.pages[1]!).toBe(false);
    expect(changed).toEqual([{ bundle: "combat", title: "Conqueror", from: 10, to: 11, diff: "https://wiki.leagueoflegends.com/en-us/index.php?title=Conqueror&diff=11&oldid=10" }]);
  });

  it("fail on a page the wiki no longer serves", () => {
    expect(() => rebundle(previous, new Map([["Rune", current.get("Rune")!]]), "16.23", "26.23", "combat")).toThrow(/Conqueror wasn't downloaded/);
  });

  it("report each changed page with its diff, and whether the client perks changed", () => {
    const { changed } = rebundle(previous, current, "16.23", "26.23", "combat");
    const report = reportMarkdown("16.23", "16.21", changed, true);
    expect(report).toContain("- combat: [Conqueror](https://wiki.leagueoflegends.com/en-us/index.php?title=Conqueror&diff=11&oldid=10) 10 → 11");
    expect(report).toContain("The client perks file changed");
    expect(reportMarkdown("16.23", "16.21", [], false)).toContain("No wiki page changed.");
  });
});

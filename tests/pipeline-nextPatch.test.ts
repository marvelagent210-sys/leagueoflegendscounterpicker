import { describe, expect, it } from "vitest";
import { datasetOf, isNewer, pullRequestBody } from "../pipeline/cli/nextPatch";

describe("patch preparation (pipeline/cli/nextPatch.ts)", () => {
  it("names a Data Dragon version's dataset and compares datasets as versions", () => {
    expect(datasetOf("16.25.1")).toBe("16.25");
    expect(() => datasetOf("lolpatch_16.25")).toThrow();
    expect(isNewer("16.25", "16.23")).toBe(true);
    expect(isNewer("17.1", "16.24")).toBe(true);
    expect(isNewer("16.9", "16.23")).toBe(false);
    expect(isNewer("16.23", "16.23")).toBe(false);
  });

  it("describes what is left: the review list, failed steps, rune sources, pages and refresh", () => {
    const body = pullRequestBody({
      dataset: "16.25", previous: "16.23", runUrl: "https://example.test/run",
      problems: "- **Shaco, kit**: Shaco kit, Backstab: the wiki no longer says \"20 – 35\"\n- **Galio, curated evidence**: revision changed\n",
      failures: { "build:items": "ItemDataError: Voltaic Cyclosword: the wiki no longer says \"8%\"" },
      runeSources: "# Rune sources for 16.25\n\n- combat: [Kill](https://wiki) 1 → 2\n",
      diff: "# Parsed data changes, patch 26.23 → 26.25\n\n- Champions: 1 with changed base stats.\n\n## Base stats\n",
    });
    expect(body).toContain("Dataset 16.25, fetched and built by the patch preparation workflow ([run](https://example.test/run)), beside 16.23");
    expect(body).toContain("- [ ] Review the 2 curated passages, profiles and kits below");
    expect(body).toContain("- [ ] `build:items` failed (output below).");
    expect(body).toContain('{ "dataset": "16.25", "buildsFrom": "16.23" }');
    expect(body).toContain("- **Shaco, kit**: Shaco kit, Backstab");
    expect(body).toContain("## Rune sources\n\n- combat: [Kill]");
    expect(body).toContain("## Parsed data changes, patch 26.23 → 26.25");
    expect(body).toContain("### Base stats");
  });

  it("says so when every passage and kit checks out", () => {
    const body = pullRequestBody({ dataset: "16.25", previous: "16.23", problems: "", failures: {}, runeSources: "# Rune sources\n", diff: "# Parsed data changes\n" });
    expect(body).toContain("- [x] Every curated passage and kit checks out.");
    expect(body).not.toContain("failed (output below)");
  });
});

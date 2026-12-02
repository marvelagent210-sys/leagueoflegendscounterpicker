import { describe, expect, it } from "vitest";
import { parseRoute, routeHash } from "../../web/src/routes";
import { isSaved } from "../../web/src/saved";
import { parseList } from "../../web/src/stored";

const isId = (value: unknown): value is string => typeof value === "string";

describe("lists kept on the device: the champion pool and saved comparisons", () => {
  it("read a stored list, dropping malformed entries, and give the same array for the same text", () => {
    expect(parseList('["Darius", 3, "Garen"]', isId)).toEqual(["Darius", "Garen"]);
    expect(parseList("not json", isId)).toEqual([]);
    expect(parseList('{"a": 1}', isId)).toEqual([]);
    expect(parseList(null, isId)).toEqual([]);
    expect(parseList('["Fiora"]', isId)).toBe(parseList('["Fiora"]', isId));
  });

  it("keep a comparison only with its matchup, its time, its model and its settings", () => {
    const entry = { you: "Garen", enemy: "Darius", savedAt: "2026-11-30T00:00:00Z", patch: "26.23", dataset: "16.23", fingerprint: "abc", results: "plain", settingsKey: "k", score: 0.4 };
    expect(isSaved(entry)).toBe(true);
    expect(isSaved({ ...entry, score: undefined })).toBe(true);
    expect(isSaved({ ...entry, fingerprint: undefined })).toBe(false);
    expect(isSaved({ ...entry, score: "high" })).toBe(false);
  });

  it("have a page of their own", () => {
    expect(parseRoute("#/saved")).toEqual({ page: "saved" });
    expect(routeHash({ page: "saved" })).toBe("#/saved");
  });
});

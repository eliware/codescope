import { TEST_FILE_PATTERN } from "../../src/find/extensions.mjs";
import isCodeExtension from "../../src/find/extensions.mjs";
import matchesFile from "../../src/find/matches-file.mjs";
test("recognizes supported implementation extensions", () => {
  expect(isCodeExtension(".mjs")).toBe(true);
  expect(isCodeExtension(".ts")).toBe(true);
  expect(isCodeExtension([".js", ".cjs", ".mjs", ".ts"])).toBe(true);
  expect(isCodeExtension([".MJS"])).toBe(true);
  expect(isCodeExtension(".md")).toBe(false);
});
test("matches code and exact test extensions", () => {
  expect(matchesFile("app.MJS", ".mjs", false, false)).toBe(true);
  expect(matchesFile("app.mjs", ".MJS", false, false)).toBe(true);
  expect(matchesFile("app.MJS", [".MJS"], false, false)).toBe(true);
  expect(matchesFile("app.md", ".mjs", false, false)).toBe(false);
  expect(matchesFile("README.md", ".md", false, false)).toBe(true);
  expect(matchesFile("RELEASE_NOTES.md", ".md", false, false)).toBe(false);
  expect(matchesFile("release_notes.md", "", false, false)).toBe(true);
  expect(matchesFile("app.test.ts", ".ts", false, true)).toBe(false);
  expect(matchesFile("app.test.mjs", [".js", ".mjs", ".cjs", ".ts"], false, true)).toBe(false);
  expect(matchesFile("app.test.mjs", [".js", ".mjs", ".cjs", ".ts"], true, false)).toBe(true);
  expect(matchesFile("app.test.ts", [".js", ".mjs", ".cjs", ".ts"], true, false)).toBe(true);
  expect(matchesFile("app.ts", [".js", ".cjs", ".mjs", ".ts"], true, false)).toBe(false);
  expect(TEST_FILE_PATTERN.test("app.test.cjs")).toBe(true);
  expect(matchesFile("app.mjs", "", false, false)).toBe(true);
  expect(matchesFile("app.test.mjs", ".mjs", false, false)).toBe(true);
});

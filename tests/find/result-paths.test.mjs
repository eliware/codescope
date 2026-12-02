import path from "node:path";
import relativeResultPath from "../../src/find/result-paths.mjs";
import sortResultPaths from "../../src/find/sort-result-paths.mjs";

test("formats a portable relative result path", () => {
  expect(relativeResultPath(path.win32, "C:\\repo", "C:\\repo\\src", "file.mjs")).toBe(
    "src/file.mjs",
  );
});

test("sorts result paths in place", () => {
  const results = ["b.mjs", "a.mjs", "a.mjs"];
  expect(sortResultPaths(results)).toEqual(["a.mjs", "a.mjs", "b.mjs"]);
});

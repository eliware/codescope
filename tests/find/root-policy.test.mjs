import validateScanMode from "../../src/find/validate-scan/mode.mjs";
import validateScanRoot from "../../src/find/root-policy.mjs";
import validateScanRootMetadata from "../../src/find/validate-scan/root-metadata.mjs";

test("accepts native roots and rejects foreign Windows roots", () => {
  expect(() => validateScanRoot("repo", "linux")).not.toThrow();
  expect(() => validateScanRoot("C:\\repo", "win32")).not.toThrow();
  expect(() => validateScanRoot("C:\\repo", "linux")).toThrow(/Windows-style/);
  expect(() => validateScanRoot("\\\\server\\share", "linux")).toThrow(/Windows-style/);
  expect(() => validateScanRoot("//server/share", "linux")).toThrow(/Windows-style/);
  expect(() => validateScanRoot(null, "linux")).toThrow(/path string/);
});

test("rejects invalid roots and incompatible scan modes", () => {
  expect(() => validateScanMode(true, true)).toThrow(/both/);
});

test("rejects contradictory scan modes and symlink roots", () => {
  expect(() => validateScanMode(false, false)).not.toThrow();
  expect(() => validateScanMode(true, true)).toThrow(/both/);
  expect(() =>
    validateScanRootMetadata({ isSymbolicLink: () => true, isDirectory: () => true }),
  ).toThrow(/symlinked/);
  expect(() =>
    validateScanRootMetadata({ isSymbolicLink: () => false, isDirectory: () => true }),
  ).not.toThrow();
  expect(() =>
    validateScanRootMetadata({ isSymbolicLink: () => false, isDirectory: () => false }),
  ).toThrow(/directories/);
  expect(() => validateScanRootMetadata({ isSymbolicLink: () => false })).toThrow(/metadata/);
});

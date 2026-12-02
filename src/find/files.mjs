import { lstat, readdir } from "node:fs/promises";
import path from "node:path";
import isIgnoredDirectory from "./policies.mjs";
import matchesFile from "./matches-file.mjs";
import validateScanMode from "./validate-scan/mode.mjs";
import validateScanRoot from "./root-policy.mjs";
import validateScanRootMetadata from "./validate-scan/root-metadata.mjs";
import classifyEntry from "./entry-types.mjs";
import readDirectoryEntries from "./read-entries.mjs";
import walkDirectories from "./walk.mjs";
import relativeResultPath from "./result-paths.mjs";
import sortResultPaths from "./sort-result-paths.mjs";

async function findFiles(
  root,
  extension,
  {
    readDirectory = readdir,
    noTests = false,
    testsOnly = false,
    inspectRoot = lstat,
    platform = process.platform,
  } = {},
) {
  validateScanRoot(root, platform);
  validateScanMode(noTests, testsOnly);

  const pathApi = platform === "win32" ? path.win32 : path.posix;
  root = pathApi.resolve(root);

  try {
    const metadata = await inspectRoot(root);
    validateScanRootMetadata(metadata);
  } catch (cause) {
    if (readDirectory === readdir || cause?.code !== "ENOENT") throw cause;
  }

  const results = [];
  await walkDirectories(root, {
    readEntries: (directory, scanRoot) =>
      readDirectoryEntries(readDirectory, directory, scanRoot, pathApi),
    classify: (entry, directory, scanRoot) =>
      classifyEntry(entry, pathApi.relative(scanRoot, directory)),
    shouldDescend: (name, directory, scanRoot) =>
      !isIgnoredDirectory(name, pathApi.relative(scanRoot, directory)),
    resolveChild: (directory, name) => pathApi.resolve(directory, name),
    onFile: (name, directory, scanRoot) => {
      if (matchesFile(name, extension, testsOnly, noTests))
        results.push(relativeResultPath(pathApi, scanRoot, directory, name));
    },
  });
  return sortResultPaths(results);
}

export { findFiles as default };

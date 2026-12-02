import { readFile } from "node:fs/promises";
import readBatches from "../../batches.mjs";
import readSourceFile from "../../read/file.mjs";
import resolveTestSpecPath from "../resolve-test-spec-path.mjs";

function readTestSpecRecords(
  specsRoot,
  files,
  {
    concurrency = 8,
    maxChars = Number.POSITIVE_INFINITY,
    readFileContents = readFile,
    inspectFile,
    platform = process.platform,
  } = {},
) {
  return readBatches(files, {
    batchSize: concurrency,
    maxChars,
    read: async (relativePath) => {
      const portablePath = resolveTestSpecPath(specsRoot, relativePath, platform);
      const evidencePath = "test/specs/conventions/" + relativePath;
      const contents = await readSourceFile(evidencePath, portablePath, {
        readFileContents,
        inspectFile,
        validateSymlinks: true,
        maxChars,
        failOnTruncation: true,
      });
      return contents;
    },
  });
}

export { readTestSpecRecords as default };

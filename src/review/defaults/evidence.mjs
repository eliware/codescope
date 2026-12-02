import { fs } from "@eliware/common";
import combineFiles from "../../combine/files.mjs";
import { lstat } from "node:fs/promises";

function createEvidenceDefaults() {
  return {
    combine: (root, options) => combineFiles(root, [".js", ".mjs", ".cjs", ".ts"], options),
    maxSourceChars: 3_000_000,
    inspectFile: lstat,
    readFile: fs.promises.readFile,
  };
}

export { createEvidenceDefaults as default };

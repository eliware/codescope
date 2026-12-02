import { lstat, readFile } from "node:fs/promises";
import path from "node:path";
import assertWithinLimit from "./assert-within-limit.mjs";
import formatSourceSection from "./section/format.mjs";
import readSourceFile from "./read/file.mjs";

async function combinePackageJson(root, options = {}) {
  const readFileContents = options.readFileContents ?? readFile;
  const inspectFile = options.inspectFile ?? lstat;
  const pathApi = options.platform === "win32" ? path.win32 : path.posix;
  const packagePath = pathApi.join(root, "package.json");
  try {
    const contents = await readSourceFile("package.json", packagePath, {
      readFileContents,
      inspectFile,
      validateSymlinks: true,
      maxChars: options.maxChars,
    });
    if (Number.isFinite(options.maxChars)) assertWithinLimit(contents.length, options.maxChars);
    return formatSourceSection("package.json", contents);
  } catch (cause) {
    if (cause?.message === "Cannot read package.json: symlinked source files are not supported")
      throw new Error("Cannot read package.json: symlinked package.json is not supported", {
        cause,
      });
    throw new Error(`Cannot read package.json: ${cause.message}`, { cause });
  }
}

export { combinePackageJson as default };

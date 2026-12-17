import findFiles from "../find/files.mjs";
import matchesFile from "../find/matches-file.mjs";
import isGeneratedArtifactPath from "./content-path.mjs";
import isEnvironmentFile from "./inventory/environment-entry.mjs";

async function selectFiles(
  root,
  extension,
  { files, readDirectory, noTests = false, testsOnly = false, platform = process.platform },
) {
  return files
    ? files.filter(
        (relativePath) =>
          !isGeneratedArtifactPath(relativePath) &&
          !isEnvironmentFile(relativePath) &&
          matchesFile(relativePath.split(/[\\/]/u).at(-1), extension, testsOnly, noTests),
      )
    : (await findFiles(root, extension, { readDirectory, noTests, testsOnly, platform })).filter(
        (relativePath) =>
          !isGeneratedArtifactPath(relativePath) && !isEnvironmentFile(relativePath),
      );
}

export { selectFiles as default };

import { lstat } from "node:fs/promises";
import getEnvironmentFileGitStatus from "./get-environment-file-git-status.mjs";

async function formatEnvironmentFileEntry(
  rootPath,
  filePath,
  relativePath,
  { inspectFile = lstat, executeGit } = {},
) {
  const metadata = await inspectFile(filePath, { bigint: true });
  if (metadata.isSymbolicLink())
    throw new Error(`symlinked inventory files are not supported: ${relativePath}`);
  if (!metadata.isFile()) throw new Error(`inventory path is not a regular file: ${relativePath}`);

  const status = await getEnvironmentFileGitStatus(rootPath, relativePath, executeGit);
  return `${relativePath} | environment file | content omitted | Git status: ${status}`;
}

export { formatEnvironmentFileEntry as default };

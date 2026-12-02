import runGitCommand from "./run-git-command.mjs";

async function getEnvironmentFileGitStatus(rootPath, relativePath, executeGit = runGitCommand) {
  const tracked = await executeGit(rootPath, ["ls-files", "--error-unmatch", "--", relativePath]);
  if (tracked === 0) return "tracked";
  if (tracked !== 1) return "unknown";

  const ignored = await executeGit(rootPath, [
    "check-ignore",
    "--quiet",
    "--no-index",
    "--",
    relativePath,
  ]);
  if (ignored === 0) return "untracked and ignored";
  if (ignored === 1) return "untracked and not ignored";
  return "unknown";
}

export { getEnvironmentFileGitStatus as default };

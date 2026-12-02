import { execFile as execFileCallback } from "node:child_process";
import { promisify } from "node:util";

const execFile = promisify(execFileCallback);

const GIT_TIMEOUT_MS = 2_000;

async function runGitCommand(cwd, args, executeFile = execFile) {
  try {
    await executeFile("git", ["--literal-pathspecs", ...args], {
      cwd,
      encoding: "utf8",
      maxBuffer: 65_536,
      timeout: GIT_TIMEOUT_MS,
      windowsHide: true,
    });
    return 0;
  } catch (error) {
    return typeof error.code === "number" && !error.killed ? error.code : null;
  }
}

export { runGitCommand as default };

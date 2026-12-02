import os from "node:os";
import path from "node:path";

function defaultEnvFile() {
  return path.join(os.homedir(), ".codescope");
}

export { defaultEnvFile as default };

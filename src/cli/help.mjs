import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const helpPath = fileURLToPath(new URL("../../docs/quick-start.md", import.meta.url));

function usage({ readFile = readFileSync } = {}) {
  return readFile(helpPath, "utf8");
}

export { usage as default };

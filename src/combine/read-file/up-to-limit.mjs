import { open } from "node:fs/promises";
import readHandleUpToLimit from "./read-handle-up-to-limit.mjs";

async function readFileUpToLimit(filePath, maxBytes, { openFile = open } = {}) {
  const handle = await openFile(filePath, "r");
  try {
    return await readHandleUpToLimit(handle, maxBytes);
  } finally {
    await handle.close();
  }
}

export { readFileUpToLimit as default };

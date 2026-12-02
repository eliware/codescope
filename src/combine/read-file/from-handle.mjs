import { open } from "node:fs/promises";

async function readFileFromHandle(filePath, { openFile = open, readHandle }) {
  const handle = await openFile(filePath, "r");
  try {
    return await readHandle(handle);
  } finally {
    await handle.close();
  }
}

export { readFileFromHandle as default };

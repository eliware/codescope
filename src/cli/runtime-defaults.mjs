import createDefaultWriter from "./default-writer.mjs";

function createCliRuntimeDefaults() {
  return { output: console.log, error: console.error, write: createDefaultWriter() };
}

export { createCliRuntimeDefaults as default };

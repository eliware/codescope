import createDefaultWriter from "../../cli/default-writer.mjs";

function createOutputDefaults() {
  return { write: createDefaultWriter() };
}

export { createOutputDefaults as default };

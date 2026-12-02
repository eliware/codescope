import readConfigSource from "./source.mjs";
import readConfigSample from "./sample.mjs";
import formatConfigSection from "../format-config-section.mjs";

async function readConfigEntry(root, relativePath, options = {}) {
  const source = await readConfigSource(root, relativePath, options);
  const sample = readConfigSample(source, {
    readerProvided: Boolean(options.readFileContents),
    relativePath,
  });
  return sample.binary ? "" : formatConfigSection(relativePath, sample);
}

export { readConfigEntry as default };

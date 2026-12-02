import collectAllSections from "./all/sections.mjs";
import joinCombinedSections from "./combined-source.mjs";
async function combineAllFiles(root, options = {}) {
  const sections = await collectAllSections(root, options);
  return joinCombinedSections(
    [
      sections.packageJson,
      sections.testSpecs,
      sections.json,
      sections.yaml,
      sections.configs,
      sections.md,
      sections.implementation,
      sections.tests,
      sections.other,
    ],
    options.maxChars,
  );
}

export { combineAllFiles as default };

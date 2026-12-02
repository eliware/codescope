import describeOtherFiles from "./other/files.mjs";
import formatInventorySection from "./inventory/format/section.mjs";

async function collectInventorySection(root, inventory, options) {
  const { entries, totalEntries } = await describeOtherFiles(root, inventory, options);
  return formatInventorySection(entries, options.maxChars, totalEntries);
}

export { collectInventorySection as default };

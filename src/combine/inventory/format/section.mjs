import formatInventorySectionResult from "./inventory-section-result.mjs";

function formatInventorySection(
  entries,
  maxChars = Number.POSITIVE_INFINITY,
  totalEntries = entries.length,
) {
  return formatInventorySectionResult(entries, maxChars, totalEntries).section;
}

export { formatInventorySection as default };

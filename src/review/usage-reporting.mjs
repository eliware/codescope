import formatUsageMetadata from "./format-usage-metadata.mjs";

function formatSingleRequestUsage(output, response, model) {
  return `${output}\n${formatUsageMetadata(response, model)}`;
}

export { formatSingleRequestUsage as default };

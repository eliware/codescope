import isIncludedJson from "../json/policy.mjs";
import isGeneratedArtifactPath from "../content-path.mjs";
import isEnvironmentFile from "../inventory/environment-entry.mjs";

const CODE_EXTENSIONS = [".js", ".mjs", ".cjs", ".ts"];

export const MAX_OTHER_FILE_BYTES = 100_000;

function isIncludedContent(relativePath) {
  if (isEnvironmentFile(relativePath)) return false;
  const lower = relativePath.toLowerCase();
  if (isGeneratedArtifactPath(relativePath)) return false;
  if (lower === "release_notes.md" || lower.endsWith("/release_notes.md")) return false;
  if (isIncludedJson(relativePath)) return true;
  if (lower.endsWith(".yaml") || lower.endsWith(".yml")) return true;
  if (lower === "package.json" || lower.endsWith(".md")) return true;
  if (lower.startsWith(".github/") || lower.startsWith(".knit/")) return true;
  return CODE_EXTENSIONS.some((extension) => lower.endsWith(extension));
}

export { isIncludedContent as default };

import isPackageLock from "./is-package-lock.mjs";

function isIncludedJson(relativePath) {
  const normalized = relativePath.replaceAll("\\", "/");
  const lower = normalized.toLowerCase();
  if (!lower.endsWith(".json") || lower === "package.json" || isPackageLock(lower)) return false;
  return true;
}

export { isIncludedJson as default };

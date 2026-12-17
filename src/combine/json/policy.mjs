import isPackageLock from "./is-package-lock.mjs";
import isEnvironmentFile from "../inventory/environment-entry.mjs";

function isIncludedJson(relativePath) {
  const normalized = relativePath.replaceAll("\\", "/");
  const lower = normalized.toLowerCase();
  if (
    !lower.endsWith(".json") ||
    lower === "package.json" ||
    isPackageLock(lower) ||
    isEnvironmentFile(normalized)
  )
    return false;
  return true;
}

export { isIncludedJson as default };

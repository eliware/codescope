function isPackageLock(relativePath) {
  const normalized = relativePath.replaceAll("\\", "/").toLowerCase();
  return normalized === "package-lock.json" || normalized.endsWith("/package-lock.json");
}

export { isPackageLock as default };

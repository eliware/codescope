function normalizeTestSpecPath(relativePath) {
  return String(relativePath).replaceAll("\\", "/").toLowerCase();
}

export { normalizeTestSpecPath as default };

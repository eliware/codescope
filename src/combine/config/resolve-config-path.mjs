import path from "node:path";

function resolveConfigPath(root, relativePath, platform = process.platform) {
  const pathApi = platform === "win32" ? path.win32 : path.posix;
  const portable = platform === "win32" ? relativePath.replaceAll("/", "\\") : relativePath;
  const normalized = pathApi.normalize(portable);
  if (normalized === ".." || normalized.startsWith("../"))
    throw new Error(`Configuration path escapes repository root: ${relativePath}`);
  if (platform === "win32" && normalized.startsWith("..\\"))
    throw new Error(`Configuration path escapes repository root: ${relativePath}`);
  return pathApi.resolve(root, normalized);
}

export { resolveConfigPath as default };

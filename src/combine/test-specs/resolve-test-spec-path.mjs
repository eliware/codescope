import path from "node:path";

function resolveTestSpecPath(specsRoot, relativePath, platform = process.platform) {
  const portable = String(relativePath).replaceAll("\\", "/");
  const normalized = path.posix.normalize(portable);
  if (/^\/|(?:^|\/)[a-z]:/i.test(normalized) || normalized === ".." || normalized.startsWith("../"))
    throw new Error(`Test-spec path escapes specs root: ${relativePath}`);
  const pathApi = platform === "win32" ? path.win32 : path.posix;
  return pathApi.resolve(specsRoot, ...normalized.split("/"));
}

export { resolveTestSpecPath as default };

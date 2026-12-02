import path from "node:path";

function resolveInventoryPath(rootPath, relativePath, pathApi) {
  const portablePath = pathApi.sep === "\\" ? relativePath.replaceAll("\\", "/") : relativePath;
  if (
    path.posix.isAbsolute(portablePath) ||
    path.win32.isAbsolute(portablePath) ||
    /^(?:\\\\|\/\/)/u.test(portablePath)
  )
    throw new Error(`Inventory path escapes repository root: ${relativePath}`);
  const portableRelative = pathApi.normalize(portablePath);
  const resolvedPath = pathApi.resolve(rootPath, portableRelative);
  const resolvedRelative = pathApi.relative(rootPath, resolvedPath);
  if (
    resolvedRelative === ".." ||
    resolvedRelative.startsWith(`..${pathApi.sep}`) ||
    pathApi.isAbsolute(resolvedRelative)
  )
    throw new Error(`Inventory path escapes repository root: ${relativePath}`);
  return resolvedPath;
}

export { resolveInventoryPath as default };

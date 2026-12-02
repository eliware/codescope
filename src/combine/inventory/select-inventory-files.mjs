import resolveInventoryPath from "./paths.mjs";

function selectInventoryFiles(root, inventory, pathApi, isIncludedContent) {
  const rootPath = pathApi.resolve(root);
  for (const relativePath of inventory)
    if (typeof relativePath !== "string") throw new Error("Inventory paths must be strings");
  return inventory
    .map((relativePath) =>
      pathApi.sep === "\\" ? relativePath.replaceAll("\\", "/") : relativePath,
    )
    .map((relativePath) => {
      resolveInventoryPath(rootPath, relativePath, pathApi);
      return relativePath;
    })
    .filter((relativePath) => !isIncludedContent(relativePath))
    .sort((left, right) => (left < right ? -1 : left > right ? 1 : 0));
}

export { selectInventoryFiles as default };

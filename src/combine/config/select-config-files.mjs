import isGeneratedArtifactPath from "../content-path.mjs";
import isEnvironmentFile from "../inventory/environment-entry.mjs";

const CONTENT_EXTENSIONS = [".json", ".yaml", ".yml", ".md", ".js", ".mjs", ".cjs", ".ts"];

function selectConfigFiles(inventory, platform = process.platform) {
  return inventory
    .map((relativePath) =>
      platform === "win32" ? relativePath.replaceAll("\\", "/") : relativePath,
    )
    .filter((relativePath) => {
      const normalized = relativePath.toLowerCase();
      if (isGeneratedArtifactPath(relativePath) || isEnvironmentFile(relativePath)) return false;
      const isCollectedElsewhere = CONTENT_EXTENSIONS.some((extension) =>
        normalized.endsWith(extension),
      );
      return (
        !isCollectedElsewhere &&
        (normalized.startsWith(".github/") || normalized.startsWith(".knit/"))
      );
    });
}

export { selectConfigFiles as default };

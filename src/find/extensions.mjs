export const TEST_FILE_PATTERN = /\.test\.(?:js|cjs|mjs|ts)$/iu;

function isCodeExtension(extension) {
  return (
    [".js", ".cjs", ".mjs", ".ts"].includes(extension) ||
    (Array.isArray(extension) &&
      extension.some((value) => [".js", ".cjs", ".mjs", ".ts"].includes(value.toLowerCase())))
  );
}

export { isCodeExtension as default };

import combineFiles from "./files.mjs";

function combineYamlFiles(root, options = {}) {
  return combineFiles(root, [".yaml", ".yml"], options);
}

export { combineYamlFiles as default };

import combineSelectedFiles from "../combine/selected.mjs";

function createProfileCombiner(profileFiles, mode) {
  const [implementation, tests, docs] = profileFiles;
  const reviewSources = mode === "review";
  return (root, options) =>
    combineSelectedFiles(root, {
      ...options,
      implementation: reviewSources || implementation,
      tests: reviewSources || tests,
      docs: reviewSources || docs,
    });
}

export { createProfileCombiner as default };

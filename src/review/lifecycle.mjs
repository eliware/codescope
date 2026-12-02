import resolveReviewOptions from "./resolve-options.mjs";
import runReviewPipeline from "./run/review-pipeline.mjs";

async function runReview(cwd, options) {
  const resolved = resolveReviewOptions(cwd, options);
  return runReviewPipeline(cwd, resolved);
}

export { runReview as default };

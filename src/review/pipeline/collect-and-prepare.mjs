import collectReviewEvidence from "../evidence.mjs";
import prepareReview from "../prepare-review.mjs";

async function collectAndPrepare(cwd, options) {
  const { combined } = await collectReviewEvidence({
    cwd,
    combine: options.combine,
    readDirectory: options.readDirectory,
    readFile: options.readFile,
    maxSourceChars: options.maxSourceChars,
    platform: options.platform,
  });
  const { client } = await prepareReview({
    envFile: options.envFile,
    envFileExplicit: options.envFileExplicit,
    openEnvFile: options.openEnvFile,
    inspectFile: options.inspectFile,
    environment: options.environment,
    createClient: options.createClient,
  });
  return { combined, client };
}

export { collectAndPrepare as default };

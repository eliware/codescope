import loadReviewEnvironment from "./environment.mjs";

async function resolveReviewSetup({
  envFile,
  envFileExplicit,
  openEnvFile,
  inspectFile,
  environment: processEnvironment,
}) {
  const environment = await loadReviewEnvironment({
    envFile,
    envFileExplicit,
    openEnvFile,
    inspectFile,
    environment: processEnvironment,
  });
  const token = environment.OPENAI_API_TOKEN?.trim();
  if (!token) throw new Error("OPENAI_API_TOKEN is missing from ~/.codescope or the environment");
  return { token };
}

export { resolveReviewSetup as default };

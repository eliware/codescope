import { defaultPrompt } from "../profiles/prompt/sources.mjs";
import createOutputDefaults from "./defaults/output.mjs";
import createEnvironmentDefaults from "./defaults/environment.mjs";
import createProviderDefaults from "./defaults/provider.mjs";
import createEvidenceDefaults from "./defaults/evidence.mjs";
import createLifecycleDefaults from "./defaults/lifecycle.mjs";
import validateReviewOptions from "./options/validate/all.mjs";

function resolveReviewOptions(cwd, options = {}) {
  const defaults = {
    ...createOutputDefaults(),
    ...createEnvironmentDefaults(),
    ...createProviderDefaults(),
    ...createEvidenceDefaults(),
    ...createLifecycleDefaults(),
    prompt: defaultPrompt,
    platform: process.platform,
  };
  const resolved = { ...defaults, ...options };
  resolved.envFileExplicit = Object.hasOwn(options, "envFile");
  resolved.openEnvFile ??= defaults.openEnvFile;
  validateReviewOptions(cwd, resolved);
  return resolved;
}

export { resolveReviewOptions as default };

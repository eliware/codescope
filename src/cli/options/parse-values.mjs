import validateEffort from "../option-validation.mjs";
import validateModel from "../../model-policy.mjs";
import scanOptionStream from "./scan-option-stream.mjs";

function parseOptionValues(tokens, options) {
  const values = scanOptionStream(tokens, options);
  const {
    effort: effortTokens,
    model: modelTokens,
    dryRun: dryRunCount,
    usage: usageTokenCount,
    debugRequest: debugRequestCount,
    webSearch: webSearchCount,
  } = values;
  if (effortTokens.length > 1) throw new Error("Only one `--effort` option is allowed");
  if (modelTokens.length > 1) throw new Error("Only one --model option is allowed");
  if (dryRunCount > 1) throw new Error("Only one --dry-run option is allowed");
  if (debugRequestCount > 1) throw new Error("Only one --debug-request option is allowed");
  if (webSearchCount > 1) throw new Error("Only one --web-search option is allowed");
  const effort = effortTokens[0]?.slice("--effort=".length);
  const model = modelTokens[0]?.slice("--model=".length);
  validateEffort(effort);
  validateModel(model);
  return {
    effort,
    model,
    dryRun: dryRunCount > 0,
    ...(usageTokenCount > 0 ? { usage: true } : {}),
    ...(debugRequestCount > 0 ? { debugRequest: true } : {}),
    ...(webSearchCount > 0 ? { webSearch: true } : {}),
    add: values.add,
    remaining: values.remaining,
    ...(options?.leadingOnly ? { consumed: values.consumed } : {}),
    ...(options?.leadingOnly ? { usageCount: usageTokenCount } : {}),
    ...(options?.leadingOnly ? { debugRequestCount } : {}),
  };
}

export { parseOptionValues as default };

import { PROFILE_NAMES } from "../profiles/profile/selection.mjs";
import parseCommandOptions from "./options/command-options.mjs";
import parseOptionValues from "./options/parse-values.mjs";

function parseGroupedArgs(mode, tokens) {
  const usage = "Usage: codescope `review`|`suggest` <profile> [options]";
  const values = parseOptionValues(tokens);
  const [profile, ...profileTokens] = values.remaining;
  if (!profile) throw new Error(usage);
  if (!["review", "suggest"].includes(mode)) throw new Error(`Unknown profile mode: ${mode}`);
  if (!PROFILE_NAMES.includes(profile)) throw new Error(`Unknown command profile: ${profile}`);
  if (mode === "review" && profile === "new-features")
    throw new Error("new-features is suggestion-only. Use suggest new-features");
  const profileValues = parseCommandOptions(
    profileTokens,
    usage,
    new Set(["--usage", "--debug-request", "--web-search", "--help", "-h", "--version", "-v"]),
  );
  return {
    command: `analyze-${profile}`,
    mode,
    option: profileValues.remaining[0],
    options: profileValues.remaining,
    effort: values.effort,
    model: values.model,
    ...(values.usage ? { usage: true } : {}),
    ...(values.webSearch || profileValues.webSearch ? { webSearch: true } : {}),
    ...(profileValues.debugRequest ? { debugRequest: true } : {}),
    add: values.add,
    ...(values.dryRun ? { dryRun: true } : {}),
  };
}

export { parseGroupedArgs as default };

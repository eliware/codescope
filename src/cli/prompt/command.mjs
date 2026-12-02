import getProfile from "../../profiles/index.mjs";
import applyEffort from "./options.mjs";

async function runPromptCommand({
  cwd,
  write,
  review,
  promptText,
  model,
  effort,
  webSearch = false,
  usage = false,
  add = [],
  debugRequest,
}) {
  const { combine, prompt: profilePrompt } = getProfile("all", "review", webSearch);
  const prompt = applyEffort(profilePrompt, effort);
  await review(cwd, {
    combine,
    prompt,
    plainText: promptText,
    webSearch,
    model,
    write,
    add,
    usage,
    debugRequest,
  });
  return 0;
}

export { runPromptCommand as default };

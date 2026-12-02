import getProfileFiles from "./profile/selection.mjs";
import getPromptRouting from "./prompt/routing.mjs";
import createProfileCombiner from "./source-selection.mjs";
import decorateProfilePrompt from "./tool-decoration.mjs";
function getProfile(profile, mode = "review", webSearch = false) {
  const profileFiles = getProfileFiles(profile);
  if (!["review", "suggest"].includes(mode)) throw new Error(`Unknown profile mode: ${mode}`);
  const combine = createProfileCombiner(profileFiles, mode);
  const { promptSource, suggestionCategories } = getPromptRouting(profile, mode);
  const prompt = decorateProfilePrompt(promptSource, mode, suggestionCategories, webSearch);
  return { combine, prompt };
}

export { getProfile as default };

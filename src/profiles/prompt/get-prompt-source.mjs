import { reviewTool } from "../review-tool.mjs";
import createReviewPromptSources from "../prompt-sources/review.mjs";
import createSuggestionPromptSources from "../prompt-sources/suggestions.mjs";
import createAnalysisPromptSources from "../prompt-sources/analysis.mjs";
import createProfilePrompt from "./sources.mjs";

const profilePrompt = (focus, tool = reviewTool, options = {}) =>
  createProfilePrompt(focus, tool, options);

const review = createReviewPromptSources(profilePrompt);

const analysis = createAnalysisPromptSources(profilePrompt);

const promptSources = Object.freeze({
  ...review.sources,
  ...createSuggestionPromptSources(profilePrompt),
  ...analysis.sources,
});

function getPromptSource(profile) {
  return promptSources[profile];
}

export { getPromptSource as default };

import fillPrompt from "../../../../profiles/prompt-sources/fill-prompt.mjs";

function frameReviewContent(repositoryContent) {
  return fillPrompt("boundary-content.md", { CONTENT: repositoryContent });
}

export { frameReviewContent as default };

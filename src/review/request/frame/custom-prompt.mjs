import fillPrompt from "../../../profiles/prompt-sources/fill-prompt.mjs";

function frameCustomPrompt(repositoryContent, prompt) {
  return fillPrompt("boundary-custom.md", { CONTENT: repositoryContent, PROMPT: prompt });
}

export { frameCustomPrompt as default };

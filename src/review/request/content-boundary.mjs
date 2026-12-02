import fillPrompt from "../../profiles/prompt-sources/fill-prompt.mjs";

function frameRepositoryContent(content) {
  return fillPrompt("boundary-repository.md", { CONTENT: content });
}

export { frameRepositoryContent as default };

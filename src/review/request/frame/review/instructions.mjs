import fillPrompt from "../../../../profiles/prompt-sources/fill-prompt.mjs";

function frameReviewInstructions(instructions) {
  return fillPrompt("boundary-instructions.md", { INSTRUCTIONS: instructions });
}

export { frameReviewInstructions as default };

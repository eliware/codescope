const START = "[[CODESCOPE_TEST_SPEC_PROMPT:";

const END = "[[/CODESCOPE_TEST_SPEC_PROMPT]]";

function frameTestSpecPromptContext(instructions) {
  return `${START}${instructions.length}]]\n${instructions}\n${END}`;
}

export { frameTestSpecPromptContext as default };

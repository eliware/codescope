import readPrompt from "./read-content.mjs";

function fillPrompt(name, values) {
  let prompt = readPrompt(name);
  for (const [key, value] of Object.entries(values)) {
    prompt = prompt.replaceAll("{{" + key + "}}", () => value);
  }
  return prompt;
}

export { fillPrompt as default };

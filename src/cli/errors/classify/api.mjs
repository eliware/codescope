import { EXIT_CODES } from "../exit-codes.mjs";

function classifyApiMessage(text) {
  return /OpenAI|API request|initialize OpenAI|authentication/u.test(text)
    ? EXIT_CODES.API
    : undefined;
}

export { classifyApiMessage as default };

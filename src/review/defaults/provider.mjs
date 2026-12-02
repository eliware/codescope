import { createOpenAI } from "@eliware/openai";

function createProviderDefaults() {
  return { createClient: createOpenAI };
}

export { createProviderDefaults as default };

import OpenAI from "openai";

function createProviderDefaults() {
  return { createClient: (options) => new OpenAI(options) };
}

export { createProviderDefaults as default };

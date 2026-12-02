import { PROFILE_DEFINITIONS } from "./definitions.mjs";

function getSuggestionCategories(profile) {
  return PROFILE_DEFINITIONS[profile]?.suggestions;
}

export { getSuggestionCategories as default };

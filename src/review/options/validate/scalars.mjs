import validateReviewScalarValues from "./scalar-values.mjs";
import validatePromptRequest from "../validate-prompt/request.mjs";

function validateReviewScalars(options) {
  validateReviewScalarValues(options);
  validatePromptRequest(options);
}

export { validateReviewScalars as default };

import createReviewSession from "../create-review-context.mjs";

function createRequest(options, combined) {
  return createReviewSession({
    prompt: options.prompt,
    combined,
    model: options.model,
    plainText: options.plainText,
    webSearch: options.webSearch,
    add: options.add,
  });
}

export { createRequest as default };

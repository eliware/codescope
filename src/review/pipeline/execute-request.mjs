import finalizeReviewSession from "../finalize-review.mjs";
import runReviewSession from "../run/review.mjs";

async function executeRequest({ client, request, controller, options }) {
  const session = await finalizeReviewSession({
    register: options.register,
    controller,
    execute: (signal) =>
      runReviewSession({
        client,
        request,
        signal,
        write: options.write,
        dryRun: options.dryRun,
        usage: options.usage,
        plainText: options.plainText,
        debugRequest: options.debugRequest,
      }),
  });
  return session.output;
}

export { executeRequest as default };

import writePhaseFailure from "./write-phase-failure.mjs";

async function runReviewPhase(action, failureOptions = {}) {
  try {
    return await action();
  } catch (cause) {
    return writePhaseFailure({ ...failureOptions, cause });
  }
}

export { runReviewPhase as default };

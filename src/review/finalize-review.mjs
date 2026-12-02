import removeSignalHandlers from "./cleanup.mjs";
import registerReviewSignals from "./signals.mjs";

async function finalizeReviewSession({ register, controller, execute }) {
  const signals = registerReviewSignals(register, controller);
  try {
    return await execute(controller.signal);
  } finally {
    controller.abort();
    removeSignalHandlers(signals);
  }
}

export { finalizeReviewSession as default };

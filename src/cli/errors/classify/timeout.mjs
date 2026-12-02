import { EXIT_CODES } from "../exit-codes.mjs";

function classifyTimeoutMessage(text) {
  return /timed out/u.test(text) ? EXIT_CODES.TIMEOUT : undefined;
}

export { classifyTimeoutMessage as default };

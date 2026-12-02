import { redactText } from "@eliware/common";

export const MAX_REDACTED_TEXT_LENGTH = 500_000;

function redactTextOutput(value) {
  return redactText(value, { maxOutputLength: MAX_REDACTED_TEXT_LENGTH });
}

export { redactTextOutput as default };

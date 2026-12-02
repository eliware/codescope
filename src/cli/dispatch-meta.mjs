import usage from "./help.mjs";
import { VERSION } from "./version.mjs";

function dispatchMeta(command, option, output) {
  if (option && ["--help", "-h"].includes(option)) {
    output(usage());
    return true;
  }
  if (option === "--version" || option === "-v") {
    output(VERSION);
    return true;
  }
  if (command === "help") {
    output(usage());
    return true;
  }
  if (command === "version") {
    output(VERSION);
    return true;
  }
  return false;
}

export { dispatchMeta as default };

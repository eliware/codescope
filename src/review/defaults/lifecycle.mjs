import { registerSignals } from "@eliware/common";

function createLifecycleDefaults() {
  return { register: registerSignals, usage: false, dryRun: false, model: undefined };
}

export { createLifecycleDefaults as default };

import countInputTokens from "./dry-run/count-input-units.mjs";
import createDryRunOutput from "./dry-run/create-output.mjs";

async function runDryRun({ client, request, signal, model, usage }) {
  const inputTokens = await countInputTokens(client, request, signal);
  return createDryRunOutput(inputTokens, { model, usage });
}

export { runDryRun as default };

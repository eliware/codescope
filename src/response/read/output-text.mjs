import getFunctionToolName from "../../review/request/function-tool-name.mjs";

function readOutputText(response, request) {
  const name = getFunctionToolName(request);
  const output = response?.output;
  if (output !== undefined && !Array.isArray(output))
    throw new Error("Provider response output was not an array");
  const calls = (output ?? []).filter((item) => item?.type === "function_call");
  const matchingCalls = name ? calls.filter((item) => item.name === name) : calls;
  if (name && matchingCalls.length === 0)
    throw new Error(`Provider response did not contain required function call: ${name}`);
  if (matchingCalls.length > 1)
    throw new Error("Provider response contained multiple matching function calls");
  const call = matchingCalls[0];
  if (call) {
    if (typeof call.arguments !== "string")
      throw new Error("Provider function-call arguments were not raw text");
    return call.arguments;
  }
  if (typeof response?.output_text === "string") return response.output_text;
  throw new Error("Provider response did not contain usable output");
}

export { readOutputText as default };

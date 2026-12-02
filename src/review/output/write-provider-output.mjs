import serializeOutput from "../serialize-output.mjs";
import assertCompleteWrite from "./validate-write-result.mjs";

async function writeProviderResult(write, output, label = "review") {
  try {
    const text = typeof output === "string" ? output : serializeOutput(output);
    const result = await write(text);
    assertCompleteWrite(result, text);
  } catch (cause) {
    throw new Error(
      `Cannot write ${label} output: ${cause instanceof Error ? cause.message : String(cause)}`,
      { cause },
    );
  }
}

export { writeProviderResult as default };

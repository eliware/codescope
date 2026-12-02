import classifyErrorCode from "../../../../src/cli/errors/classify/code.mjs";
import { EXIT_CODES } from "../../../../src/cli/errors/exit-codes.mjs";
import OpenAI from "openai";
import createProviderFailure from "../../../../src/review/provider/failure.mjs";

test("maps typed provider and response failures", () => {
  expect(classifyErrorCode({ code: "API" })).toBe(EXIT_CODES.API);
  expect(classifyErrorCode({ code: "INVALID_RESPONSE" })).toBe(EXIT_CODES.RESPONSE);
  expect(classifyErrorCode({ code: "ETIMEDOUT" })).toBe(EXIT_CODES.TIMEOUT);
  expect(classifyErrorCode({ code: "ECONNABORTED" })).toBe(EXIT_CODES.TIMEOUT);
  expect(classifyErrorCode({ cause: { code: "UND_ERR_CONNECT_TIMEOUT" } })).toBe(
    EXIT_CODES.TIMEOUT,
  );
});

test("prioritizes nested termination signals and ignores unknown codes", () => {
  expect(classifyErrorCode({ cause: { code: "SIGINT" } })).toBe(EXIT_CODES.SIGINT);
  expect(classifyErrorCode({ code: "API", cause: { code: "SIGTERM" } })).toBe(EXIT_CODES.SIGTERM);
  expect(classifyErrorCode({ code: "OTHER" })).toBeUndefined();
});

test.each(["SIGINT", "SIGTERM"])(
  "classifies an official SDK abort with its %s signal reason",
  async (signalName) => {
    const client = new OpenAI({
      apiKey: "test-key",
      fetch: (_url, { signal }) =>
        new Promise((_, reject) => {
          signal.addEventListener("abort", () => reject(signal.reason), { once: true });
        }),
    });
    const controller = new AbortController();
    const pending = client.responses.create(
      { model: "gpt-6-luna", input: "test" },
      { signal: controller.signal },
    );
    controller.abort(Object.assign(new Error(`Received ${signalName}`), { code: signalName }));
    const sdkError = await pending.catch((cause) => cause);
    const providerFailure = createProviderFailure(sdkError);

    expect(classifyErrorCode(providerFailure)).toBe(
      signalName === "SIGINT" ? EXIT_CODES.SIGINT : EXIT_CODES.SIGTERM,
    );
  },
);

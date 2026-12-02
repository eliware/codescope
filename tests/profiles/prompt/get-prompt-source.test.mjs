import method from "../../../src/profiles/prompt/get-prompt-source.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

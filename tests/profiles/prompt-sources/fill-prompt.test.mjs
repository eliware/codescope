import method from "../../../src/profiles/prompt-sources/fill-prompt.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

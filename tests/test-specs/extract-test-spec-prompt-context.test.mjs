import method from "../../src/test-specs/extract-test-spec-prompt-context.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

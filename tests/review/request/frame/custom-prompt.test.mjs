import method from "../../../../src/review/request/frame/custom-prompt.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

import method from "../../../../../src/review/request/frame/review/instructions.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

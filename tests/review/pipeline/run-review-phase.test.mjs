import method from "../../../src/review/pipeline/run-review-phase.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

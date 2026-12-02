import method from "../../../src/review/environment-file/create-inspection-error.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

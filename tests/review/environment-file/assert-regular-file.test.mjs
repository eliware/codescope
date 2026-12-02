import method from "../../../src/review/environment-file/assert-regular-file.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

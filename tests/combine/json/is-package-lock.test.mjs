import method from "../../../src/combine/json/is-package-lock.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

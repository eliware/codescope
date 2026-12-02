import method from "../../../src/combine/test-specs/resolve-test-spec-path.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

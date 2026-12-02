import method from "../../../src/combine/config/resolve-config-path.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

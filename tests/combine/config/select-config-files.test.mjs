import method from "../../../src/combine/config/select-config-files.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

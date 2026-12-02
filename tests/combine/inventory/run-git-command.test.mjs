import method from "../../../src/combine/inventory/run-git-command.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

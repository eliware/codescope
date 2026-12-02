import method from "../../../src/review/dotenv/parse-dotenv-value.mjs";

test("exports its method as the default", () => {
  expect(typeof method).toBe("function");
});

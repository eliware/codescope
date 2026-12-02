import calculateUsageCost from "../../../src/pricing/calculate-usage/cost.mjs";

test("returns the estimated total cost", () => {
  expect(calculateUsageCost("gpt-6-luna", { input_tokens: 100 })).toBe(0.00001);
});

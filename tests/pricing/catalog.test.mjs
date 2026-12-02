import API_PRICING from "../../src/pricing/catalog.mjs";

test("provides the supported model pricing catalog", () => {
  expect(Object.keys(API_PRICING)).toEqual([
    "gpt-6-astra",
    "gpt-6-sol",
    "gpt-6.1-sol",
    "gpt-6-luna",
    "gpt-5.6-luna",
    "gpt-5.6-terra",
    "gpt-5.6-sol",
  ]);
  expect(Object.isFrozen(API_PRICING)).toBe(true);
  expect(API_PRICING["gpt-6-luna"]).toEqual({
    input: 0.1,
    cachedInput: 0.01,
    output: 0.5,
    cacheWriteMultiplier: 1.25,
  });
});

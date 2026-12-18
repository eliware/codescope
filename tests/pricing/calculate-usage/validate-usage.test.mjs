import validateUsage from "../../../src/pricing/calculate-usage/validate-usage.mjs";

test("normalizes token counts", () => {
  expect(validateUsage()).toEqual({ input: 0, cachedInput: 0, cacheWrite: 0, output: 0 });
  expect(
    validateUsage({
      input_tokens: 10,
      input_tokens_details: { cached_tokens: 4, cache_write_tokens: 2 },
      output_tokens: 3,
    }),
  ).toEqual({ input: 10, cachedInput: 4, cacheWrite: 2, output: 3 });
});

test("rejects invalid token counts and cache totals", () => {
  expect(() => validateUsage(null)).toThrow("Usage must be an object");
  expect(() => validateUsage({ input_tokens: -1 })).toThrow("Invalid usage field");
  expect(() =>
    validateUsage({ input_tokens: 1, input_tokens_details: { cached_tokens: 2 } }),
  ).toThrow("Cached usage");
});

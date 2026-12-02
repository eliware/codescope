import calculateUsageCostBreakdown from "../../../src/pricing/calculate-usage/cost-breakdown.mjs";

test("calculates uncached, cached, cache-write, and output costs", () => {
  expect(
    calculateUsageCostBreakdown("gpt-6-luna", {
      input_tokens: 1_000,
      input_tokens_details: { cached_tokens: 200, cache_write_tokens: 100 },
      output_tokens: 50,
    }),
  ).toEqual({
    model: "gpt-6-luna",
    input_tokens: 1_000,
    cached_tokens: 200,
    cache_write_tokens: 100,
    output_tokens: 50,
    long_context: false,
    uncached_input_cost_usd: 0.00007,
    cached_input_cost_usd: 0.000002,
    cache_write_cost_usd: 0.000013,
    output_cost_usd: 0.000025,
    estimated_cost_usd: 0.00011,
  });
});

test("applies long-context rates", () => {
  expect(
    calculateUsageCostBreakdown("gpt-6-luna", {
      input_tokens: 272_001,
      output_tokens: 2,
    }),
  ).toMatchObject({
    long_context: true,
    uncached_input_cost_usd: 0.0544,
    output_cost_usd: 0.000002,
  });
});

test("defaults missing token counts to zero", () => {
  expect(calculateUsageCostBreakdown("gpt-6-luna")).toMatchObject({
    input_tokens: 0,
    cached_tokens: 0,
    cache_write_tokens: 0,
    output_tokens: 0,
    estimated_cost_usd: 0,
  });
});

test("rejects an unsupported model", () => {
  expect(() => calculateUsageCostBreakdown("unknown-model", {})).toThrow(
    "Unknown pricing model: unknown-model",
  );
});

test.each([null, -1, 1.5])("rejects invalid token usage %p", (inputTokens) => {
  expect(() => calculateUsageCostBreakdown("gpt-6-luna", { input_tokens: inputTokens })).toThrow();
});

test("rejects cache counts above input usage", () => {
  expect(() =>
    calculateUsageCostBreakdown("gpt-6-luna", {
      input_tokens: 10,
      input_tokens_details: { cached_tokens: 8, cache_write_tokens: 3 },
    }),
  ).toThrow("Cached usage must be no more than input usage");
});

test("rejects a non-object usage value", () => {
  expect(() => calculateUsageCostBreakdown("gpt-6-luna", null)).toThrow("Usage must be an object");
});

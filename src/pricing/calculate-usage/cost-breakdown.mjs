import API_PRICING from "../catalog.mjs";

const LONG_CONTEXT_INPUT_THRESHOLD = 272_000;
const LONG_CONTEXT_INPUT_MULTIPLIERS = Object.freeze({ input: 2, output: 1.5 });
const MILLION = 1_000_000;

function validateUsageCount(usage, key) {
  const value = usage?.[key] === undefined ? 0 : usage[key];
  if (!Number.isInteger(value) || value < 0) {
    const error = new Error(`Invalid usage field: ${key}`);
    error.code = "INVALID_USAGE";
    throw error;
  }
  return value;
}

function validateUsage(usage = {}) {
  if (!usage || typeof usage !== "object") {
    const error = new Error("Usage must be an object");
    error.code = "INVALID_USAGE";
    throw error;
  }
  const input = validateUsageCount(usage, "input_tokens");
  const cachedInput = validateUsageCount(usage.input_tokens_details, "cached_tokens");
  const cacheWrite = validateUsageCount(usage.input_tokens_details, "cache_write_tokens");
  validateUsageCount(usage, "output_tokens");
  if (cachedInput + cacheWrite > input) {
    const error = new Error("Cached usage must be no more than input usage");
    error.code = "INVALID_USAGE";
    throw error;
  }
  return { input, cachedInput, cacheWrite, output: usage.output_tokens ?? 0 };
}

function roundCost(value) {
  return Number(value.toFixed(6));
}

function roundTotalCost(value) {
  return Math.round((value + Number.EPSILON) * MILLION) / MILLION;
}

function calculateUsageCostBreakdown(model, usage) {
  const rates = API_PRICING[model];
  if (!rates) throw new Error(`Unknown pricing model: ${model}`);
  const normalized = validateUsage(usage);
  const longContext = normalized.input > LONG_CONTEXT_INPUT_THRESHOLD;
  const inputMultiplier = longContext ? LONG_CONTEXT_INPUT_MULTIPLIERS.input : 1;
  const outputMultiplier = longContext ? LONG_CONTEXT_INPUT_MULTIPLIERS.output : 1;
  const uncachedInput = Math.max(
    0,
    normalized.input - normalized.cachedInput - normalized.cacheWrite,
  );
  const uncached = (uncachedInput * rates.input * inputMultiplier) / MILLION;
  const cached = (normalized.cachedInput * rates.cachedInput * inputMultiplier) / MILLION;
  const cacheWriteCost =
    (normalized.cacheWrite * rates.input * rates.cacheWriteMultiplier * inputMultiplier) / MILLION;
  const output = (normalized.output * rates.output * outputMultiplier) / MILLION;
  return {
    model,
    input_tokens: normalized.input,
    cached_tokens: normalized.cachedInput,
    cache_write_tokens: normalized.cacheWrite,
    output_tokens: normalized.output,
    long_context: longContext,
    uncached_input_cost_usd: roundCost(uncached),
    cached_input_cost_usd: roundCost(cached),
    cache_write_cost_usd: roundCost(cacheWriteCost),
    output_cost_usd: roundCost(output),
    estimated_cost_usd: roundTotalCost(uncached + cached + cacheWriteCost + output),
  };
}

export { calculateUsageCostBreakdown as default };

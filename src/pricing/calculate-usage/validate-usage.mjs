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

export { validateUsage as default };

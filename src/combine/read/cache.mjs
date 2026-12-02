function createReadCache(readFileContents) {
  if (!readFileContents) return undefined;
  const cache = new Map();
  return async (filePath, encoding) => {
    const key = createCacheKey(filePath, encoding);
    if (key === undefined) return readFileContents(filePath, encoding);
    if (cache.has(key)) return cache.get(key);
    const pending = Promise.resolve(readFileContents(filePath, encoding));
    cache.set(key, pending);
    try {
      return await pending;
    } catch (cause) {
      cache.delete(key);
      throw cause;
    }
  };
}

function createCacheKey(filePath, options) {
  let optionsKey;
  if (options !== null && typeof options === "object") {
    if (!isCacheableOptions(options)) return undefined;
    optionsKey = JSON.stringify(options);
  } else {
    optionsKey = `${typeof options}:${String(options)}`;
  }
  return `${filePath}\u0000${optionsKey}`;
}

function isCacheableOptions(value, ancestors = new Set()) {
  if (value === null) return true;
  if (typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "object" || ancestors.has(value)) return false;
  if (!Array.isArray(value)) {
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) return false;
    if (Object.getOwnPropertySymbols(value).length) return false;
  }
  const nextAncestors = new Set(ancestors).add(value);
  return Object.values(value).every((item) => isCacheableOptions(item, nextAncestors));
}

export { createReadCache as default };

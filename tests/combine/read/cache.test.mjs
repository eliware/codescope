import createReadCache from "../../../src/combine/read/cache.mjs";

class CustomOption {}

test("does not create a cache without a reader", () => {
  expect(createReadCache()).toBeUndefined();
});

test("caches identical content reads", async () => {
  let reads = 0;
  const read = createReadCache(async () => {
    reads += 1;
    return "content";
  });
  await expect(read("file", "utf8")).resolves.toBe("content");
  await expect(read("file", "utf8")).resolves.toBe("content");
  expect(reads).toBe(1);
});

test("keeps distinct reader options in separate cache entries", async () => {
  const calls = [];
  const read = createReadCache(async (_filePath, options) => {
    calls.push(options.maxBytes);
    return `limit ${options.maxBytes}`;
  });
  await expect(read("file", { maxBytes: 100 })).resolves.toBe("limit 100");
  await expect(read("file", { maxBytes: 10 })).resolves.toBe("limit 10");
  await expect(read("file", { maxBytes: 100 })).resolves.toBe("limit 100");
  expect(calls).toEqual([100, 10]);
});

test("caches nested plain reader options by their values", async () => {
  let reads = 0;
  const read = createReadCache(async () => {
    reads += 1;
    return "content";
  });
  await read("file", { values: ["utf8", true, null, 10] });
  await read("file", { values: ["utf8", true, null, 10] });
  expect(reads).toBe(1);
});

test.each([
  ["circular option values", (options) => ((options.self = options), options)],
  ["non-plain option objects", () => new CustomOption()],
  ["symbol option values", () => ({ value: Symbol("option") })],
  ["undefined option values", () => ({ value: undefined })],
  ["non-finite numbers", () => ({ value: Number.POSITIVE_INFINITY })],
  ["symbol option keys", () => ({ [Symbol("option")]: true })],
])("does not cache %s", async (_description, createOptions) => {
  let reads = 0;
  const read = createReadCache(async () => {
    reads += 1;
    return reads;
  });
  const options = createOptions({});
  await read("file", options);
  await read("file", options);
  expect(reads).toBe(2);
});

test("evicts failed cached reads so later consumers can retry", async () => {
  let reads = 0;
  const read = createReadCache(async () => {
    reads += 1;
    if (reads === 1) throw new Error("temporary");
    return "content";
  });
  await expect(read("file", "utf8")).rejects.toThrow("temporary");
  await expect(read("file", "utf8")).resolves.toBe("content");
  expect(reads).toBe(2);
});

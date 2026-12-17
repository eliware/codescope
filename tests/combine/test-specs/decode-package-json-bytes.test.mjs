import decodePackageJsonBytes from "../../../src/combine/test-specs/decode-package-json-bytes.mjs";

test("decodes UTF-8 package content and removes the byte order mark", () => {
  expect(decodePackageJsonBytes(Buffer.from("\uFEFF{}"))).toBe("{}");
});

test("rejects invalid UTF-8 package content", () => {
  expect(() => decodePackageJsonBytes(Buffer.from([0xff]))).toThrow();
});

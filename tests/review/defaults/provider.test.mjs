import createProviderDefaults from "../../../src/review/defaults/provider.mjs";

test("creates provider defaults", () => {
  const client = createProviderDefaults().createClient({ apiKey: "test-key" });
  expect(client.responses.create).toEqual(expect.any(Function));
});

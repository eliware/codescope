import runReviewCommand from "../../src/cli/review-command.mjs";

test("routes prompt commands to the custom-prompt handler with public arguments", async () => {
  let received;
  await expect(
    runReviewCommand("prompt", {
      cwd: "repo",
      write: () => {},
      review: async (_cwd, options) => {
        received = options;
        return { raw_response: "text" };
      },
      promptText: "summarize",
      model: "gpt-6-luna",
      effort: "low",
      add: ["focus on changed files"],
    }),
  ).resolves.toBe(0);
  expect(received).toMatchObject({
    plainText: "summarize",
    model: "gpt-6-luna",
    add: ["focus on changed files"],
  });
  expect(received.prompt.reasoning.effort).toBe("low");
});

test("routes profile commands to the profile handler", async () => {
  let received;
  await expect(
    runReviewCommand("analyze-all", {
      cwd: "repo",
      write: () => {},
      review: async (_cwd, options) => {
        received = options;
      },
      add: ["focus on implementation"],
    }),
  ).resolves.toBe(0);
  expect(received).toMatchObject({ add: ["focus on implementation"], dryRun: undefined });
  expect(received.prompt).toBeDefined();
});

test("runs refactor through the plain-text prompt path", async () => {
  let received;
  await expect(
    runReviewCommand("analyze-refactor", {
      cwd: "repo",
      write: () => {},
      review: async (_cwd, options) => {
        received = options;
      },
      usage: true,
      add: ["focus on changed files"],
    }),
  ).resolves.toBe(0);
  expect(received.plainText).toContain(
    "Find concrete cases where a module owns multiple responsibilities.",
  );
  expect(received.plainText).toContain("report exactly 'No actionable findings'.");
  expect(received.plainText).toContain(
    "Mirror every `src/<path>.mjs` file with one matching `tests/<path>.test.mjs` file.",
  );
  expect(received.plainText).toContain(
    "Do not suggest a test file without its matching source file.",
  );
  expect(received.plainText).toContain("`src/module/part1.mjs` with `tests/module/part1.test.mjs`");
  expect(received.plainText).toContain("`src/module/part2.mjs` with `tests/module/part2.test.mjs`");
  expect(received.plainText).toContain(
    "Do not suggest flat `src/module-part1.mjs` and `src/module-part2.mjs` files.",
  );
  expect(received.plainText).toContain("Do not suggest flat `tests/module-part1.test.mjs`");
  expect(received).toMatchObject({
    usage: true,
    add: ["focus on changed files"],
    webSearch: false,
  });
});

test("runs conventions through the plain-text prompt path", async () => {
  let received;
  await expect(
    runReviewCommand("analyze-conventions", {
      cwd: "repo",
      write: () => {},
      review: async (_cwd, options) => {
        received = options;
      },
    }),
  ).resolves.toBe(0);
  expect(received.plainText).toContain("List each case where the repository does not follow");
  expect(received.webSearch).toBe(false);
});

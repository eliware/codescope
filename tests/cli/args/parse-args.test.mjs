import parseArgs from "../../../src/cli/args/parse-args.mjs";

test("merges leading and command options while preserving addition order", () => {
  expect(parseArgs(["--usage", "--add", "first", "all", "--add", "last"])).toMatchObject({
    command: "analyze-all",
    usage: true,
    add: ["first", "last"],
  });
});

test("accepts shared options before or after the command", () => {
  expect(parseArgs(["all"])).toMatchObject({ command: "analyze-all" });
  expect(parseArgs(["all", "--dry-run"])).toMatchObject({
    command: "analyze-all",
    dryRun: true,
  });
  expect(parseArgs(["all", "--add", "first", "--effort=medium", "-a", "second"])).toMatchObject({
    effort: "medium",
    add: ["first", "second"],
  });
  expect(parseArgs(["--usage", "all", "--add=note"])).toMatchObject({
    command: "analyze-all",
    usage: true,
    add: ["note"],
  });
  expect(parseArgs(["--usage", "all", "--add", "note"])).toMatchObject({
    command: "analyze-all",
    usage: true,
    add: ["note"],
  });
  expect(parseArgs(["--effort=low", "all"])).toMatchObject({ effort: "low" });
  expect(parseArgs(["--effort=low", "all", "--dry-run"])).toMatchObject({ dryRun: true });
  expect(parseArgs(["all", "--debug-request"])).toMatchObject({ debugRequest: true });
  expect(parseArgs(["all"]).webSearch).toBeUndefined();
  expect(parseArgs(["all", "--web-search"])).toMatchObject({ webSearch: true });
  expect(parseArgs(["review", "all", "--web-search"])).toMatchObject({ webSearch: true });
  expect(parseArgs(["--web-search", "all"])).toMatchObject({ webSearch: true });
  expect(parseArgs(["--debug-request", "all"])).toMatchObject({ debugRequest: true });
  expect(parseArgs(["review", "all", "--debug-request"])).toMatchObject({
    command: "analyze-all",
    debugRequest: true,
  });
  expect(parseArgs(["review", "all", "--effort=high", "--model=gpt-6-sol"])).toMatchObject({
    command: "analyze-all",
    effort: "high",
    model: "gpt-6-sol",
  });
  expect(() => parseArgs(["--debug-request", "all", "--debug-request"])).toThrow(/Only one/);
});

test("preserves additions before and after grouped profile names", () => {
  expect(parseArgs(["review", "--add", "before", "all", "--add=after"])).toMatchObject({
    command: "analyze-all",
    add: ["before", "after"],
  });
  expect(parseArgs(["suggest", "architecture", "--add", "focus reliability"])).toMatchObject({
    command: "analyze-architecture",
    add: ["focus reliability"],
  });
});

test.each(["--help", "--version"])(
  "accepts grouped profile metadata options with shared options",
  (option) => {
    expect(parseArgs(["review", "all", option, "--effort=low"])).toMatchObject({
      command: "analyze-all",
      option,
      effort: "low",
    });
  },
);

test("parses a command with options on both sides of its name", () => {
  expect(parseArgs(["--effort=low", "all", "--dry-run"])).toMatchObject({
    command: "analyze-all",
    effort: "low",
    dryRun: true,
  });
});

test("applies a leading scalar option to a custom prompt", () => {
  expect(parseArgs(["--effort=low", "prompt", "Explain risks"])).toMatchObject({
    command: "prompt",
    promptText: "Explain risks",
    effort: "low",
  });
});

test("accepts additions before bare help without applying them", () => {
  expect(parseArgs(["--add", "note"])).toMatchObject({
    command: "help",
    add: ["note"],
  });
});

test("keeps provider request flags from changing help output", () => {
  expect(parseArgs(["--debug-request", "help"])).toMatchObject({ command: "help" });
});

test.each([
  ["--usage", "help", "--usage is not supported for help or version commands"],
  ["--dry-run", "help", "--dry-run is not supported for help or version commands"],
  ["--usage", "version", "--usage is not supported for help or version commands"],
  ["--dry-run", "version", "--dry-run is not supported for help or version commands"],
])("rejects leading %s before %s", (option, command, message) => {
  expect(() => parseArgs([option, command])).toThrow(message);
});

test("preserves addition order around a custom prompt command", () => {
  expect(parseArgs(["--add", "before", "prompt", "Explain risks", "--add", "after"])).toMatchObject(
    { command: "prompt", add: ["before", "after"] },
  );
});

test("rejects usage and dry-run options for plain-text profile commands", () => {
  for (const args of [
    ["conventions", "--usage"],
    ["conventions", "--dry-run"],
    ["refactor", "--usage"],
    ["refactor", "--dry-run"],
    ["review", "conventions", "--dry-run"],
    ["review", "refactor", "--dry-run"],
  ])
    expect(() => parseArgs(args)).toThrow(
      "Options --usage and --dry-run are not valid for plain-text commands",
    );
});

test.each([
  ["prompt", "question", "--dry-run"],
  ["--dry-run", "prompt", "question"],
])("rejects dry-run on custom prompts in every option position", (...args) => {
  expect(() => parseArgs(args)).toThrow("Usage: codescope prompt <prompt text>");
});

function mergeCommandOptions(parsed, values) {
  if (parsed.command === "help" || parsed.command === "version") {
    if (values.usage) throw new Error("--usage is not supported for help or version commands");
    if (values.dryRun) throw new Error("--dry-run is not supported for help or version commands");
  }
  if (values.effort !== undefined && parsed.effort !== undefined)
    throw new Error("Only one `--effort` option is allowed");
  if (values.model !== undefined && parsed.model !== undefined)
    throw new Error("Only one --model option is allowed");
  if (values.dryRun && parsed.dryRun) throw new Error("Only one --dry-run option is allowed");
  if (values.usageCount + (parsed.usage ? 1 : 0) > 1)
    throw new Error("Only one --usage option is allowed");
  if (values.debugRequest && parsed.debugRequest)
    throw new Error("Only one --debug-request option is allowed");
  if (values.webSearch && parsed.webSearch)
    throw new Error("Only one --web-search option is allowed");
  if (parsed.command === "prompt" && values.dryRun)
    throw new Error(
      "Usage: codescope prompt <prompt text> [`--effort=...`] [--model=...] [--debug-request] [--web-search]",
    );
  return {
    ...parsed,
    effort: values.effort ?? parsed.effort,
    model: values.model ?? parsed.model,
    ...(values.dryRun || parsed.dryRun ? { dryRun: true } : {}),
    usage: values.usageCount > 0 || parsed.usage || undefined,
    debugRequest: values.debugRequest || parsed.debugRequest || undefined,
    webSearch: values.webSearch || parsed.webSearch || undefined,
    add: [...values.add, ...parsed.add],
  };
}

export { mergeCommandOptions as default };

function createInspectionError(envFile, cause, message = "Cannot inspect") {
  return new Error(
    `${message} ${envFile}: ${cause instanceof Error ? cause.message : String(cause)}`,
    { cause },
  );
}

export { createInspectionError as default };

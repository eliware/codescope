function assertRegularFile(envFile, metadata) {
  if (typeof metadata?.isFile !== "function")
    throw new Error(`${envFile} inspection did not provide regular-file metadata`);
  if (!metadata.isFile()) throw new Error(`${envFile} must be a regular file`);
}

export { assertRegularFile as default };

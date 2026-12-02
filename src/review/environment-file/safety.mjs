function assertNotSymbolicLink(envFile, metadata) {
  if (typeof metadata?.isSymbolicLink !== "function")
    throw new Error(`${envFile} inspection did not provide symbolic-link metadata`);
  if (metadata.isSymbolicLink()) throw new Error(`${envFile} must not be a symbolic link`);
}

export { assertNotSymbolicLink as default };

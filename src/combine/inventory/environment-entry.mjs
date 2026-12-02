function isEnvironmentFile(relativePath) {
  const name = relativePath.split("/").at(-1);
  return /^\.env(?:$|\.)/iu.test(name);
}

export { isEnvironmentFile as default };

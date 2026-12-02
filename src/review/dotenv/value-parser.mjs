function parseDotenvAssignment(line) {
  const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/u);
  if (!match) return null;
  return { name: match[1], value: match[2] };
}

export { parseDotenvAssignment as default };

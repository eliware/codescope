function validateScanMode(noTests, testsOnly) {
  if (noTests && testsOnly) throw new Error("noTests and testsOnly cannot both be enabled");
}

export { validateScanMode as default };

import assertNotSymbolicLink from "./safety.mjs";
import assertRegularFile from "./assert-regular-file.mjs";
import createInspectionError from "./create-inspection-error.mjs";

async function inspectEnvironmentFile(envFile, inspectFile, envFileExplicit = false) {
  try {
    const metadata = await inspectFile(envFile);
    assertNotSymbolicLink(envFile, metadata);
    assertRegularFile(envFile, metadata);
    return true;
  } catch (cause) {
    if (cause?.code === "ENOENT" && !envFileExplicit) return null;
    throw createInspectionError(envFile, cause);
  }
}

export { inspectEnvironmentFile as default };

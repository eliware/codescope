import addBatchLength from "./add-batch-length.mjs";
import assertWithinLimit from "./assert-within-limit.mjs";

async function readBatches(files, { batchSize, maxChars, read }) {
  if (!Number.isInteger(batchSize) || batchSize < 1)
    throw new Error("Batch length must be a positive integer");
  const sections = Array(files.length);
  let totalChars = 0;
  let nextIndex = 0;
  let failed = false;
  async function worker() {
    while (!failed && nextIndex < files.length) {
      const index = nextIndex++;
      let section;
      try {
        section = await read(files[index]);
      } catch (error) {
        failed = true;
        throw error;
      }
      totalChars = addBatchLength(totalChars, section.length, 1);
      try {
        assertWithinLimit(totalChars, maxChars);
      } catch (cause) {
        failed = true;
        throw cause;
      }
      sections[index] = section;
    }
  }
  await Promise.all(Array.from({ length: Math.min(batchSize, files.length) }, worker));
  return sections;
}

export { readBatches as default };

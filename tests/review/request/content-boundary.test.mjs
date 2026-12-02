import frameCustomPrompt from "../../../src/review/request/frame/custom-prompt.mjs";
import frameRepositoryContent from "../../../src/review/request/content-boundary.mjs";
import frameReviewContent from "../../../src/review/request/frame/review/content.mjs";
import frameReviewInstructions from "../../../src/review/request/frame/review/instructions.mjs";

test("frames supplied content and instructions", () => {
  const repository = frameRepositoryContent("source");
  expect(frameReviewContent(repository)).toContain("--- BEGIN REVIEW CONTENT ---");
  expect(frameReviewInstructions("check source")).toContain("check source");
  expect(frameCustomPrompt(repository, "custom")).toContain("\n\ncustom");
});

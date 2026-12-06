// The Friday Ship Lie-Off — make.fun bounty entry
// Writes a single line (<=140 chars): the most convincing lie a developer
// tells themselves right before shipping on a Friday.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's Friday, the tests are green, and if it breaks, Monday-me is a different person with different problems.";

// The gate requires 1–140 UTF-8 characters, not only whitespace.
// Count code points so the check matches the gate even with wide characters.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140 || !LINE.trim()) {
  throw new Error(`entry line must be 1-140 chars, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${charCount}-char entry to /output/entry.txt`);

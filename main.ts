// One Line Only: The Late-for-Work Excuse Contest
// Writes a single original excuse for being late to work to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my toddler hid my car keys in the dollhouse and charged me rent to get them back.";

// The gate requires UTF-8 text of 1 to 120 characters, not only white space.
const length = [...LINE].length;
if (length < 1 || length > 120 || !/\S/.test(LINE)) {
  throw new Error(`entry line must be 1-120 non-blank characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

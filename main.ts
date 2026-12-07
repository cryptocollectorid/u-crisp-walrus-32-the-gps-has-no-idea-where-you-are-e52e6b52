// The GPS Has No Idea Where You Are — a GPS unit cheerfully announces
// arrival at the wrong place, with total confidence.
// Writes one line (under 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You have arrived at your destination: a cornfield, twelve miles from your hotel. Congratulations — most drivers never find it.";

// The gate only accepts 1–200 characters of non-blank UTF-8 text; refuse
// loudly here instead of shipping an entry the scorer would reject.
// Extracted into a named function so the check is reusable and the entry
// point reads as "validate, then write" instead of an inline assertion.
/**
 * Throws if `line` is not a valid one-liner entry: it must be 1–200
 * characters of non-blank UTF-8 text (the scorer's hard gate).
 */
function validateEntryLine(line: string): void {
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(`entry line must be 1–200 characters, got ${line.length}`);
  }
}

validateEntryLine(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

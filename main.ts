// Entry for make.fun "Your Houseplant's One-Line Review of You".
// Writes the houseplant's one-line review of its caretaker to entry.txt.
// Runs on Node 22.18+ with no dependencies and no network access.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars for the pot. One star for the man who waters me the way he answers texts: eventually, maybe, never.";

// The gate requires 1-199 characters, not only whitespace. Fail loudly
// instead of writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 199 || /^\s*$/.test(LINE)) {
  throw new Error(`entry line must be 1-199 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

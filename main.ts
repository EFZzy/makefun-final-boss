// Entry for make.fun bounty "Name the Final Boss"
// (u-shino-name-the-final-boss-bba81f6d).
//
// Writes the chosen boss name — and nothing else — to entry.txt.
// The name is a fixed, deterministic string: no input, no network,
// no randomness, no reads outside this repository.
//
// Output directory: $OUTPUT_DIR if set, otherwise /output (the path
// the grading sandbox provides). If that directory cannot be written,
// fall back to ./output next to this file so a plain local run works.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const NAME = "The Last Silence";

// The bounty requires exactly 1–3 words; this entry is exactly 3.
// Fail loudly instead of writing an invalid name.
const wordCount = NAME.trim().split(/\s+/).filter(Boolean).length;
if (wordCount !== 3) {
  console.error(`Invalid boss name: expected exactly 3 words, got ${wordCount} in ${JSON.stringify(NAME)}`);
  process.exit(1);
}

const primaryDir = process.env.OUTPUT_DIR ?? "/output";

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, NAME, "utf8");
  return outPath;
}

let outPath: string;
try {
  outPath = writeEntry(primaryDir);
} catch {
  // Local run without a writable /output: write next to this file.
  const localDir = join(dirname(fileURLToPath(import.meta.url)), "output");
  outPath = writeEntry(localDir);
}

console.log(`Wrote entry to ${outPath}`);

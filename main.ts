// The Absurd Clause Contest — u-donrulezz-the-absurd-clause-contest-035cc0f1
//
// Writes one original English sentence (140 characters) to entry.txt.
// Deterministic: no clock, no randomness, no network, no file reads.
// Only the Node.js standard library is used.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single original sentence, phrased as a clause buried deep
// inside a terms-of-service agreement.
const ENTRY =
  "The User acknowledges that the Company's mascot, a goose named Gerald, is a senior executive whose decisions are final, binding, and honked.";

// Gate self-check (competition.yaml): /output/entry.txt must be UTF-8 text
// of 1 to 200 characters, and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry fails gate: ${ENTRY.length} characters (must be 1-200)`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry fails gate: entry is only white space");
}
// The entry must be a single sentence: one terminating full stop, no
// embedded newlines.
if (!ENTRY.endsWith(".") || ENTRY.includes("\n")) {
  throw new Error("entry fails gate: entry must be a single sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters)`);

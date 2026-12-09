// Your Cat's One-Line Review of Your Life Choices — entry for make.fun
// The joke, in the cat's own voice: the human traded sleep, sunlight and a
// social life for a laptop and a deadline, then wonders why the only warm
// thing left in the house is the cat. Closes with a one-star verdict and a
// refusal to re-adopt — feline judgment on career, hours and relationships.
// Entry length: 160 characters, single line.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "She traded sleep, sunlight and a social life for a laptop and a deadline, then wonders why the only warm thing in the house is me. One star, would not re-adopt.";

const MAX_CHARS = 199;
if (!ENTRY) {
  console.error("Entry must not be blank.");
  process.exit(1);
}
if (ENTRY.length > MAX_CHARS) {
  console.error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS}-char limit.`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\t")) {
  console.error("Entry must be a single line with no newline or tab.");
  process.exit(1);
}
if (ENTRY !== ENTRY.trim()) {
  console.error("Entry must not have leading or trailing whitespace.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

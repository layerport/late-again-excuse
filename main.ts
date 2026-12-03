// late-again-excuse — main.ts
//
// Entry for the make.fun bounty "Late Again: Funniest One-Line Excuse".
// Writes one line, the funniest possible excuse for turning up late to
// work, to /output/entry.txt. Deterministic: every run writes the exact
// same bytes — no randomness, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse, delivered deadpan, as if reporting it to a boss:
// a goose has claimed the driveway, and safe passage had to be negotiated.
const ENTRY =
  "Sorry I'm late — a goose declared my driveway its territory and I had to negotiate safe passage.";

// The grader reads /output/entry.txt; OUTPUT_PATH lets a local run point
// somewhere else for verification without changing the graded behaviour.
const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

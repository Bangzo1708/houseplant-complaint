// The Houseplant's Complaint, One Line
// Entrypoint: writes the single text message the thirsty houseplant
// sends its owner after a week without water, to /output/entry.txt.
// Deterministic: no randomness, no network, no clock. Same input,
// same bytes, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Seven days, no water. I've started drinking sunlight out of spite. It tastes like betrayal.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// The Houseplant's Complaint, One Line — round 2 entry.
//
// One deadpan text message from a thirsty houseplant to its owner, after a
// week without water. The plant is not begging: it is jealous of the spider
// plant next door, which got watered twice, and so neglected it has started
// turning into a cactus out of spite. Written by hand, deterministic: the
// same line on every run, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The spider plant next door got watered twice. Twice. I'm now emotionally a cactus.";

// Gate check: a single line of 1-140 characters, not only whitespace,
// and at most 20 words, exactly what the judge reads.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length out of gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (LINE.trim().split(/\s+/).length > 20) {
  throw new Error("entry must be at most 20 words");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

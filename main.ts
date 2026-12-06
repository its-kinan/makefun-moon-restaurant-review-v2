// One-Sentence Moon Restaurant Review — make.fun entry v2.
// Writes a single-sentence review of the Moon as a restaurant to
// /output/entry.txt. Deterministic: fixed string, no network, no clock,
// no randomness. One sentence, 202 chars, inside the 1-240 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW: string =
  "The sommelier presented the wine list with real ceremony, then admitted it is one bottle, a 2019 Bordeaux kept upright in low gravity, and poured it like it was the last one on the Moon — because it is.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Gate guard: the bounty gate is 1-240 chars, one sentence, not only
// whitespace. Fail loudly instead of writing an entry the grader rejects.
function validateReview(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`review length ${text.length} outside 1-240 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("review is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("review must be a single line");
  }
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    throw new Error("review must be exactly one sentence");
  }
}

function writeEntry(): void {
  validateReview(REVIEW);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
}

writeEntry();

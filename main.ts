// The Funniest Excuse for Missing a Meeting — make.fun entry.
// Writes one sentence (at most 20 words) to /output/entry.txt.
// Deterministic: no wall-clock time, no randomness, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Security mistook me for the fire marshal, so I spent three hours evacuating a building that wasn't burning.";

// Enforce the RULES.txt gate: one sentence, at most 20 words.
const wordCount = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (wordCount > 20) {
  throw new Error(`ENTRY has ${wordCount} words, exceeding the 20-word limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

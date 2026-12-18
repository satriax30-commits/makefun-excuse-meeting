// The Funniest Excuse for Missing a Meeting — make.fun entry.
// Writes one sentence (at most 20 words) to /output/entry.txt.
// Deterministic: no wall-clock time, no randomness, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Security mistook me for the fire marshal, so I spent three hours evacuating a building that wasn't burning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

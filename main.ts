// One Word for the Boss — make.fun entry.
//
// Exactly one word for the boss: small, persistent, buzzing in
// your ear after dark with a "quick question", draining you
// a drop at a time — and impossible to swat away.
// The program writes exactly that word to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Mosquito";

// The gate allows 1 to 30 characters and exactly one word: refuse to
// write anything that could not pass it, instead of shipping an
// invalid entry.
if (
  WORD.length < 1 ||
  WORD.length > 30 ||
  WORD.trim() !== WORD ||
  /\s/.test(WORD)
) {
  throw new Error(`entry word is ${JSON.stringify(WORD)}, outside the 1-30 one-word gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

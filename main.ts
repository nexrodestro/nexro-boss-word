// One Word for the Boss — make.fun entry.
//
// Exactly one word for the boss: he never sleeps, he only appears
// after dark with a "quick question", and Monday morning finds you
// a little more drained than Friday left you.
// The program writes exactly that word to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Vampire";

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

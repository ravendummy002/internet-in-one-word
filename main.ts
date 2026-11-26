// The Internet in One Word — one word for the whole internet.
// make.fun entry for
// u-ronigrv-the-internet-in-one-word-e388f33b.
// Writes the word, one line, to /output/entry.txt.
//
// The word is "yelling-into-the-void": the internet is a place
// where everyone shouts at once and nobody listens, and
// the void occasionally shouts back. It is hyphenated and
// specific — not a word anyone else would pick first, which
// matters in a one-word bounty where the common words are
// already taken.

import { mkdirSync, writeFileSync } from "node:fs";

const word = "yelling-into-the-void";

const MAX = 30;

if (word.length < 1 || word.length > MAX) {
  throw new Error(`word must be 1-${MAX} characters; got ${word.length}`);
}
if (word.includes("\n") || word.trim().length === 0 || word.includes(" ")) {
  throw new Error("word must be a single non-blank word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(`wrote /output/entry.txt (${word.length} characters)`);
console.log(word);

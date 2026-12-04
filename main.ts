// Entry for "Funniest Late Excuse: One Sentence, Judged"
// (u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c).
// The program writes one sentence to /output/entry.txt; the gate accepts
// UTF-8 text of 1 to 199 characters, and a judge model compares the lines.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The excuse itself: one sentence, 103 characters.
const LATE_EXCUSE =
  "Sorry I'm late — I spent the whole drive rehearsing this excuse, and the first three drafts were worse.";

function writeEntry(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LATE_EXCUSE, "utf8");
}

writeEntry();

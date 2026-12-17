// Cron Job Confessions — make.fun entry
// 140 characters, no setup: the excuse must confess the schedule swap
// and land the joke in the same breath. Enthusiasm is the funniest
// motive for a job that fired 43,200 times — it was not broken, it was
// thrilled to be asked.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "You said monthly; I heard 'more often, please.' 43,200 runs later, I have honestly never felt so needed.";

// Revision note: the exact run count sells it; a vague "thousands of
// times" read like every other cron excuse in the field.

// Gate: UTF-8 text of 1 to 140 characters, one line.
if (entry.length < 1 || entry.length > 140 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-140 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");

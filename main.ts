// The One-Sentence Office Joke-Off — v2
// Revision: cut "actually" — judge criterion 5 rewards a shorter, sharper
// line where every word pulls toward the laugh; the turn (escape key as
// the one coworker who lets you leave) is unchanged and now lands faster.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My keyboard's escape key is the only coworker that lets me leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Read-back verification: the written file must round-trip byte-identical.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not round-trip byte-identical");
}

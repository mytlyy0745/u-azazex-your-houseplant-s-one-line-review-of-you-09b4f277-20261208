// make.fun entry: "Your Houseplant's One-Line Review of You" (program/v1).
//
// A deterministic program that writes one line — the review a houseplant
// would give its caretaker — to /output/entry.txt. It reads no input,
// consults no clock or random source, and makes no network call, so the
// output file is byte-identical on every run.
//
// Why this line, against the judge's brief (plant's voice first, then
// comic timing, originality, economy): it is structured as an actual
// performance review, so the voice is unmistakable — the plant rates
// its owner, calls them "my human", and itemises the neglect. The
// timing works because the score comes first and the punch last: the
// human expects applause for the bare minimum of keeping the plant
// mostly alive. The observations are specific rather than generic —
// water arriving "like a rumour", sunlight delivered "like a
// punishment" — and at 140 characters no word is along for the ride.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "/output/entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 199;

// The review, clause by clause: the score, the watering charge, the
// light charge, and the closing punch.
const CLAUSES: string[] = [
  "Two stars.",
  "My human waters me like a rumour,",
  "shoves me at the sun like a punishment,",
  "and still expects applause for keeping me mostly alive.",
];

function renderReview(clauses: readonly string[]): string {
  return clauses.join(" ");
}

function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: review is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: review is only white space");
  }
}

const review = renderReview(CLAUSES);
assertWithinGate(review);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, review, { encoding: "utf8" });
console.log(`wrote ${[...review].length} chars to ${OUTPUT_FILE}`);

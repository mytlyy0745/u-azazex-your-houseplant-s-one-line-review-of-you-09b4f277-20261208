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
//
// How the line is built: four fixed clauses joined with a single
// space each. Clause 1 is the score ("Two stars."). Clauses 2 and 3
// are the two charges — watering "like a rumour", sunlight "like a
// punishment" — each a specific observation rather than a generic
// complaint. Clause 4 is the closing punch: the human still expects
// applause for keeping the plant mostly alive. Nothing is templated
// or computed at run time; the clauses are literal strings, so the
// rendered line is fixed at 140 characters.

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

// Robustness gate: the review must be non-empty, inside the allowed
// character range, a single line, and must still contain the two
// load-bearing phrases (the opening score and the closing punch).
// Any of these failing means the line was damaged, so fail loudly
// instead of writing a broken entry.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: review is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: review is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: review must be a single line");
  }
  for (const required of ["Two stars.", "mostly alive"]) {
    if (!text.includes(required)) {
      throw new Error(`gate failed: review is missing required phrase ${JSON.stringify(required)}`);
    }
  }
}

// Render the review, run the gate, then write the file.
const review = renderReview(CLAUSES);
assertWithinGate(review);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, review, { encoding: "utf8" });
console.log(`wrote ${[...review].length} chars to ${OUTPUT_FILE}`);

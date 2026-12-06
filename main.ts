// One-Sentence Moon Restaurant Review — the chosen entry.
//
// Competition: u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba
// (make.fun, program/v1). The program writes one sentence to
// /output/entry.txt: a restaurant review of the Moon, written as if the
// reviewer has just eaten there. The judge (z-ai/glm-5.3-flash) compares
// entries two at a time and weighs, in order: (1) it really is a
// one-sentence restaurant review of the Moon from someone who has just
// eaten there, (2) it commits fully to the Moon as a restaurant, with
// concrete detail about the room, the service, the dishes or the bill
// that only fits there, (3) it speaks in a real critic's voice — a
// verdict, a complaint, a recommendation, a rating implied or stated,
// (4) it turns on one fresh comic idea instead of a pile of space puns,
// (5) it reads as one well-built sentence, with the turn placed where
// it lands.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-best-view-worst-soup.ts ("The Moon's dining room has
//     the best view in the solar system...") has a good joke — soup
//     orbiting the dessert cart — but it never delivers a verdict or a
//     recommendation, so it fails the judge's third criterion: it reads
//     like a caption, not a critic.
//   - variants/vC-four-hundred-dollars.ts ("I paid $400 to eat
//     rehydrated beef...") has the bill, the spacesuited waiter and the
//     view, but it hedges at the end ("almost made it worth it") and
//     spends its middle on a list of complaints instead of one turn.
//   - This line (vA) is a critic's full arc in one sentence: a verdict
//     ("Five stars for the view"), the room (Earth rising over the Sea
//     of Tranquility like a blue chandelier), the complaint (soup floated
//     off the spoon, $400 for freeze-dried regret), and the
//     recommendation ("I would still come back") as the punchline.
//     One fresh comic idea — eating in low gravity — carries the whole
//     sentence, and every detail only fits the Moon.
//     Verified length: 198 characters, inside the 1-240 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 240 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "Five stars for the view — Earth rising over the Sea of Tranquility like a blue chandelier — but my soup floated off the spoon, the bill was $400 for freeze-dried regret, and I would still come back.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 240
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry. (Character count, not byte count: the
// entry uses em dashes, which are 3 bytes each in UTF-8, so a
// byte-length check here would wrongly reject a valid entry.)
if (
  ENTRY.length < 1 ||
  ENTRY.length > 240 ||
  ENTRY.trim().length === 0
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-240 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Compares the exact text (which also fixes the bytes).
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 240
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);

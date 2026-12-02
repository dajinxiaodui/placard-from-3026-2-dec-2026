// Entry for u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae:
// writes one deadpan museum wall card from the year 3026, explaining a
// 2026 household object (a robot vacuum) to future archaeologists,
// to /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original wall card. The humour is in the deadpan specifics: the
// disc mapped the whole home, ate a charging cable a month, and still
// spent its working life on the same patch of floor under the sofa.
// Revised after the first run: the ending "having cleaned chiefly the
// same three square metres beneath the sofa" was clumsy, so it now says
// plainly where the machine spent its working life.
const line =
  "Domestic floor-cleaning automaton, 2026: a disc that mapped its owner's home, ate one charging cable a month, and returned nightly to its dock to rest, having spent most of its working life beneath the sofa.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 280, `entry.txt gate is 1-280 characters; this placard is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single sentence.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the placard line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.equal((written.trim().match(/\./g) ?? []).length, 1, "entry.txt must be a single sentence");
assert.ok(written.trim().length >= 1 && written.trim().length <= 280, "entry.txt read-back outside the 1-280 character gate");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 sentence`);

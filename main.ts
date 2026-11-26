// One-Line Robot Wedding Vows — entry program.
//
// Writes exactly one line of wedding vows for a robot couple to
// <output dir>/entry.txt. Deterministic, stdlib only, no network,
// no randomness: the same line is produced on every run.
//
// The joke structure, for the record: the line is a straight, solemn
// wedding vow ("I vow to love you in sickness and in health ... till
// death do us part") that keeps getting interrupted by robot-specific
// hardware terms ("low battery", "airplane mode"), and the payoff lands
// in the last few words — "till our warranties run out" replaces the
// expected "till death do us part" with a warranty expiry, which is
// the robot couple's version of death. Setup is the familiar vow
// cadence; the surprise is that the vow's promise is bounded by
// hardware support, not by love. That is why the machine details
// matter: without them the line would work for any couple and lose
// its point; with them it reads aloud like a real vow with a punchline.
//
// Validation (the gate, 1–160 characters, one line, non-blank) runs
// before anything is written, so a failing vow throws instead of
// producing an invalid entry.txt. The character count is measured in
// Unicode code points, matching the gate's "1 to 160 characters"
// reading of the text, and is also reported to stderr for the run
// log — never into entry.txt, which must hold the vow alone.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VOW =
  "I vow to love you in sickness and in health, in low battery and in airplane mode, till death do us part — or till our warranties run out.";

// Reports the entry's character count to stderr only. entry.txt must
// contain nothing but the vow, so diagnostics never touch that file.
function reportCharCount(text: string): void {
  const chars = [...text].length;
  console.error(`entry: ${chars} characters, 1 line`);
}

if (VOW.length === 0 || VOW.trim().length === 0) {
  throw new Error("vow must not be empty");
}
if ([...VOW].length > 160) {
  throw new Error(`vow is ${[...VOW].length} characters, over the 160 limit`);
}
if (VOW.includes("\n") || VOW.includes("\r")) {
  throw new Error("vow must be exactly one line");
}

reportCharCount(VOW);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), VOW, "utf8");

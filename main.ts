// moon-restaurant - make.fun entry for
// u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.
// Node 22, standard library only. Writes the single entry sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-240
// characters of UTF-8 and nothing else.
//
// The sentence (234 characters) packs the whole brief into one breath:
// a verdict and rating ("Three stars"), an explicit recommendation
// ("book it for the view alone"), the atmosphere (Earthrise over the
// grey desert), a complaint (the duck is still freeze-dried, the soup
// floats off the spoon in lunar gravity), and the bill as the punchline
// ($400 per breath of air). One fresh comic idea - being charged for
// the air - instead of a pile of space puns; no cheese, no "one small
// step", no "over the moon".
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one sentence, 234 characters, reviewed as a diner who has
// just eaten at a restaurant on the Moon.
const ENTRY =
  "Three stars, book it for the view alone: the Earthrise over the grey desert is the finest dining room in the solar system, but the duck is still freeze-dried, the soup floats off the spoon, and the bill charges $400 per breath of air.";

// The gate: the entry must stay inside its 240-character cap and stay a
// single sentence on a single line, since the judge reads exactly one
// sentence. Counted in UTF-16 code units, which for this ASCII-only
// text equals the byte count and the character count the gate checks.
function validateEntry(text: string, cap: number): void {
  if (text.length < 1 || text.length > cap) {
    throw new Error(`entry is ${text.length} characters, cap is ${cap}`);
  }
  if (!text.trim() || text.includes('\n') || text.includes('\r')) {
    throw new Error('entry must be a single non-blank line');
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith('.')) {
    throw new Error('entry must be exactly one sentence ending in a period');
  }
}

// Write the entry, then read it back: what the grader reads must be
// exactly the entry above, with nothing appended or lost.
function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  if (readFileSync(target, 'utf8') !== text) {
    throw new Error('entry.txt does not match ENTRY after writing');
  }
}

validateEntry(ENTRY, 240);
writeEntry(ENTRY);

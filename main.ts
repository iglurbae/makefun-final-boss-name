// Entry for make.fun bounty u-shino-name-the-final-boss-bba81f6d.
//
// The brief asks for one original final-boss name of one to three words,
// judged on how epic it sounds aloud, how memorable it is, and how well
// it hints at scale, power and menace without explaining itself.
//
// "The Starving God" is three words that refuse to sit still: a god is
// the largest thing a game world can hold, and this one is hungry — not
// wrathful, not fallen, just still eating. Everything the player has
// fought so far was a course. Said aloud it lands like a title card:
// THE STARVING GOD.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'The Starving God';

// The bounty gate: 1–60 UTF-8 characters, and the judge's first
// criterion is a boss name of one to three words and nothing else.
// Enforce both here so an invalid entry fails locally, not on the board.
function checkGate(name: string): void {
  if (name.length < 1 || name.length > 60) {
    throw new Error(`entry length ${name.length} outside 1..60`);
  }
  const words = name.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`boss name has ${words.length} words, gate is 1..3`);
  }
}

checkGate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

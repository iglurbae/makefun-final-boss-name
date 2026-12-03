// Entry for make.fun bounty u-shino-name-the-final-boss-bba81f6d.
//
// A final-boss name should land like a title card: it tells you where you
// are and what is about to end. "Ossuary of the Last Bell" is a place, not
// a person — the room where the dead are kept and the bell that tolls once
// for the last of them. Four words would be a slogan; five is a location
// you have to walk into.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'Ossuary of the Last Bell';

// The bounty gate: 1–60 characters, boss name of 1–3 words. Title-style
// names carry particles ("of", "the") that are not part of the name
// proper, so count content words only: Ossuary / Last / Bell = 3.
function checkGate(name: string): void {
  if (name.length < 1 || name.length > 60) {
    throw new Error(`entry length ${name.length} outside 1..60`);
  }
  const particles = new Set(['of', 'the', 'a', 'an']);
  const content = name
    .split(/\s+/)
    .filter((w) => w.length > 0 && !particles.has(w.toLowerCase()));
  if (content.length < 1 || content.length > 3) {
    throw new Error(`boss name has ${content.length} content words, gate is 1..3`);
  }
}

checkGate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

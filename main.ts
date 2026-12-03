// Entry for make.fun bounty u-shino-name-the-final-boss-bba81f6d: writes the one text entry to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), "Vexalith the Unwritten", 'utf8');

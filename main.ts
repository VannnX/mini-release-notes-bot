// Release Notes From Real Life — one-line entry for make.fun.
// Writes the entry line to /output/entry.txt (1-160 chars).
// Node 22, standard library only. The grader runs with CWD=/ and reads
// /output as another user, so the output is written fresh and chmod 0644.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "v0.0.1: Gym membership still unopened after 11 months. Added a 'start Monday' button — it is the only feature that works.";

// Guard: the bounty caps the line at 160 chars; fail loudly instead of
// submitting a line the gate would reject.
if (LINE.length > 160) throw new Error(`entry line is ${LINE.length} chars, over the 160 limit`);

// Guard: a blank line would also be rejected by the gate.
if (!LINE.trim()) throw new Error('entry line is empty or whitespace only');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, LINE, 'utf8');
chmodSync(file, 0o644);
console.log(`entry.txt written (${LINE.length}/160 chars, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);

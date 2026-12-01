// C245 · traces for the viewer: one local memory, its corner held, watched sweep by sweep at four radii.
// The same memories and setting as run.js (local, 50 memories); the same memory and corner at every radius.
// node make-viewer.js → trace.json (viewer.html carries a copy of it inline)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const SIZE = 48, M = 50, SWEEPS = 60, RADII = [1.5, 4, 8, 12];
const DYNAMICS = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };

const random = makeRandom(800000 + M); // run.js's seed for local memories, M = 50
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, random));
const pick = makeRandom(7); // chosen for showing (disclosed in findings.md): a memory that travels at r 4 and completes at once at r 8
const memory = memories[pick.below(M)];
const anchor = memory[pick.below(SIZE)];
const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
const cue = byDistance.slice(0, SIZE / 3);

const toBits = (on) => { const bytes = new Uint8Array(SIDE * SIDE / 8); for (let c = 0; c < on.length; c++) if (on[c]) bytes[c >> 3] |= 1 << (c & 7); return Buffer.from(bytes).toString('base64'); };
const scenarios = RADII.map((r) => {
  const sub = buildSheet(memories, r);
  const run = makeRandom(9000 + Math.round(r * 10));
  sub.clear();
  sub.hold(cue);
  const frames = [toBits(sub.on)];
  for (let s = 0; s < SWEEPS; s++) { sub.sweep(run, DYNAMICS); frames.push(toBits(sub.on)); }
  return { r, frames };
});
const data = { side: SIDE, memory, cue, anchor, otherCells: [...new Set(memories.flat())].filter((c) => !memory.includes(c)), scenarios };
fs.writeFileSync(path.join(__dirname, 'trace.json'), JSON.stringify(data));
console.log(`trace.json: ${scenarios.length} radii × ${SWEEPS + 1} frames`);
for (const s of scenarios) {
  const last = Buffer.from(s.frames[SWEEPS], 'base64');
  let on = 0; for (const b of last) for (let k = 0; k < 8; k++) on += (b >> k) & 1;
  const memOn = memory.filter((c) => (last[c >> 3] >> (c & 7)) & 1).length;
  console.log(`  r ${s.r}: ${on} cells on at the end, ${memOn} of the memory's ${SIZE}`);
}

// viewer.html = viewer.template.html with the trace inlined (so the page stands alone)
const template = fs.readFileSync(path.join(__dirname, 'viewer.template.html'), 'utf8');
fs.writeFileSync(path.join(__dirname, 'viewer.html'), template.replace('__DATA__', JSON.stringify(data)));
console.log('viewer.html written');

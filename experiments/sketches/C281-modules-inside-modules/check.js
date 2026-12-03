// C281 · check added after the first run (disclosed in findings.md): why nothing ignited. Not a new map.
// For each arm, on wiring 0, at five of the mapped temperatures: hold either the poke (the 8 cells nearest an anchor) or
// the anchor's whole level-1 block (16 cells) for 3 sweeps on a cleared sheet, let go, and read how many of the held
// cells are still on 1, 5 and 20 sweeps later, and cells on across the sheet after 50. Same anchors, rules and seeds
// as run.js. Run: node check.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, T = 0.5, R = 4, BETA = 1, HELD = 3, AFTER = 50, READ = [1, 5, 20], TEMPS = [0.6, 1.0, 1.4, 1.8, 2.2];
const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const n = W.nested(makeRandom(4100001));
const arms = { N: n, O: W.oneLevel(n, makeRandom(4110001)).wiring, F: W.flat(n, makeRandom(4120001)).wiring };
const anchors = makeRandom(4130001).choose([...Array(N).keys()], 24);
const nearest = (a) => [...Array(N).keys()].sort((p, q) => W.offset(a, p).d2 - W.offset(a, q).d2 || p - q).slice(0, 8);
const block = (a) => W.BLOCK_CELLS[1][W.blockOf(a, 1)];

say(`C281 · check (after the first run): held cells still on 1, 5, 20 sweeps after release (mean of 24 anchors), and cells on across the sheet after ${AFTER}; wiring 0`);
for (const [arm, wiring] of Object.entries(arms)) {
  const sub = W.build(wiring);
  say();
  say(`arm ${arm}`);
  for (const temp of TEMPS) {
    const line = [];
    for (const [name, pick] of [['poke of 8', nearest], ['whole block of 16', block]]) {
      const random = makeRandom(4150000 + Math.round(temp * 10)), still = READ.map(() => 0); let total = 0;
      for (const a of anchors) {
        const held = pick(a);
        sub.clear(); sub.hold(held);
        const sweep = () => sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } });
        for (let s = 0; s < HELD; s++) sweep();
        sub.held.fill(0);
        for (let s = 1; s <= AFTER; s++) { // fixed number of sweeps
          sweep();
          const k = READ.indexOf(s); if (k >= 0) still[k] += held.reduce((m, c) => m + sub.on[c], 0);
        }
        for (let c = 0; c < N; c++) total += sub.on[c];
      }
      line.push(`${name}: ${still.map((v) => (v / anchors.length).toFixed(1)).join(' → ')} · sheet ${(total / anchors.length).toFixed(0)}`);
    }
    say(`  ${temp.toFixed(1)} | ${line.join(' | ')}`);
  }
}
fs.writeFileSync(path.join(__dirname, 'out-check.txt'), out.join('\n') + '\n');

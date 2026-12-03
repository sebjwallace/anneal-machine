// C281 · Part 3 · check added after the run (disclosed in findings.md): what pattern do lit modules make in arm N?
// Wiring 0, Part 3's rules and anchors. At 0.3 (cool: pokes ignite or fizzle) and 1.0 (warm: the sheet lights itself),
// runs each poke (or, at 1.0, the unpoked control) for 200 sweeps and reads, at the end: blocks lit (12+ of 16 on), how
// many share an edge with another lit block, lit blocks per 8 × 8 block, and how alike the lit sets of different runs are.
// Run: node check-part3.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { N } = W, T = 0.5, R = 4, BETA = 1, out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const neighbours = [];
for (let c = 0; c < N; c++) { const [x, y] = W.xy(c), l = []; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) l.push(W.cellAt(x + dx, y + dy)); neighbours.push(Int32Array.from(l)); }
const gates = W.nestedBundles(makeRandom(4200001)).gates;
const anchors = makeRandom(4130001).choose([...Array(N).keys()], 24);
const poke = (a) => [...Array(N).keys()].sort((p, q) => W.offset(a, p).d2 - W.offset(a, q).d2 || p - q).slice(0, 8);
const blockXY = (b) => [b % 16, Math.floor(b / 16)];
function litBlocks(sub) { return W.BLOCK_CELLS[1].map((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= 12); }
function describe(lit) {
  const ids = lit.map((v, b) => (v ? b : -1)).filter((b) => b >= 0);
  const touching = ids.filter((b) => { const [x, y] = blockXY(b); return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => lit[((y + dy + 16) % 16) * 16 + ((x + dx + 16) % 16)]); }).length;
  const per8 = Array(64).fill(0); for (const b of ids) per8[W.blockOf(W.BLOCK_CELLS[1][b][0], 2)]++;
  const hist = [0, 1, 2, 3, 4].map((k) => per8.filter((v) => v === k).length);
  return { ids, text: `${ids.length} blocks lit · ${touching} touch another lit block · 8 × 8 blocks holding 0/1/2/3/4 lit: ${hist.join('/')}` };
}
const sub = W.buildGates(gates), sets = [];
for (const [temp, unpoked] of [[0.3, false], [1.0, true]]) {
  say(`temperature ${temp}${unpoked ? ' (unpoked, 4 runs)' : ' (24 pokes; ignited runs only)'}`);
  const random = makeRandom(4160000 + Math.round(temp * 10)), runs = [];
  for (let k = 0; k < (unpoked ? 4 : anchors.length); k++) {
    sub.clear(); if (!unpoked) sub.hold(poke(anchors[k]));
    for (let s = 0; s < 200; s++) { if (s === 3) sub.held.fill(0); sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } }); } // fixed sweeps
    const d = describe(litBlocks(sub));
    if (d.ids.length > 4) { runs.push(new Set(d.ids)); say(`  ${unpoked ? 'run' : 'poke'} ${k}: ${d.text}`); }
  }
  const overlap = []; for (let i = 0; i < runs.length; i++) for (let j = i + 1; j < runs.length; j++) overlap.push([...runs[i]].filter((b) => runs[j].has(b)).length / Math.min(runs[i].size, runs[j].size));
  say(`  ${runs.length} runs with more than 4 blocks lit; lit sets shared between runs: mean ${overlap.length ? (100 * overlap.reduce((a, b) => a + b, 0) / overlap.length).toFixed(0) : '–'}% (pairs ${overlap.length})`);
  sets.push(runs);
}
const cross = []; for (const a of sets[0]) for (const b of sets[1]) cross.push([...a].filter((x) => b.has(x)).length / Math.min(a.size, b.size));
say(`lit sets shared between cool pokes and warm unpoked runs: mean ${cross.length ? (100 * cross.reduce((a, b) => a + b, 0) / cross.length).toFixed(0) : '–'}%`);
fs.writeFileSync(path.join(__dirname, 'out-check-part3.txt'), out.join('\n') + '\n');

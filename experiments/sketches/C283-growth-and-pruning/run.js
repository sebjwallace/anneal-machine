// C283 · Growth and pruning. See hypothesis.md (written before this ran).
// Runs one start per command: START=over node run.js ; START=bare node run.js (each runs every s in turn)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, HOLD = 3, LIMIT = 60, QUIET = 3, STEADY = 3, LIT = 12;
const W_PRUNE = 0.1, SS = [0.0025, 0.005, 0.01, 0.02, 0.04], EPISODES = 600, EVERY = 25, LAST = 200; // chosen beforehand
const START = process.env.START || 'over';
if (!['over', 'bare'].includes(START)) throw new Error('START is over or bare');

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const BINS = []; for (let lo = 1; lo <= N; lo *= 2) BINS.push(lo);
const fullShare = (slots) => slots.reduce((n, sl) => n + LEVELS.filter((l) => sl[l]).length, 0) / (M * LEVELS.length);

// one episode: clear, hold one module, run until QUIET quiet sweeps or LIMIT; which modules lit, and the size
function episode(sub, random, poked) {
  const streak = new Uint8Array(N), counted = new Uint8Array(N), lit = new Uint8Array(M);
  sub.clear(); sub.hold(BLOCKS[poked]);
  let quiet = 0, s = 0;
  for (; s < LIMIT && quiet < QUIET; s++) { // iteration limit
    if (s === HOLD) sub.held.fill(0);
    const switched = sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    quiet = s >= HOLD && switched === 0 ? quiet + 1 : 0;
    for (let c = 0; c < N; c++) { if (sub.on[c]) { if (streak[c] < 255) streak[c]++; if (streak[c] >= STEADY) counted[c] = 1; } else streak[c] = 0; }
    for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; }
  }
  const poke = new Set(BLOCKS[poked]); let size = 0;
  for (let c = 0; c < N; c++) if (counted[c] && !poke.has(c)) size++;
  return { lit, size };
}

const started = Date.now();
say(`C283 · growth and pruning · start ${START === 'over' ? 'overgrown (every slot full)' : 'bare (every slot empty)'} · C282's substrate (block gate 15, bundle gates of 6 needing 3, t ${T}, most open gate; rivalry within ${R}, β ${BETA}; temperature ${TEMP}); episodes: clear, hold one random module ${HOLD} sweeps, run to ${QUIET} quiet sweeps or ${LIMIT}; after each, a bundle whose source lit and whose receiver didn't withers with chance ${W_PRUNE}, and each empty slot sprouts with chance s; ${EPISODES} episodes`);
for (const sRate of SS) {
  const random = makeRandom(4500001 + SS.indexOf(sRate) * 10 + (START === 'over' ? 0 : 5)), grow = makeRandom(4510001 + SS.indexOf(sRate) * 10 + (START === 'over' ? 0 : 5));
  const slots = BLOCKS.map((_, b) => { const sl = {}; for (const l of LEVELS) sl[l] = START === 'over' ? W.sproutSlot(b, l, grow) : null; return sl; });
  const trace = [], last = [];
  let tried = 0, failed = 0, litSum = 0, window = 0;
  for (let e = 1; e <= EPISODES; e++) {
    const sub = W.buildGates(W.gatesFromSlots(slots));
    const { lit, size } = episode(sub, random, random.below(M));
    let nLit = 0; for (let b = 0; b < M; b++) nLit += lit[b];
    litSum += nLit; window++;
    for (let b = 0; b < M; b++) for (const l of LEVELS) { // pruning: tried and failed
      const sl = slots[b][l];
      if (!sl || !lit[sl.source]) continue;
      tried++;
      if (!lit[b]) { failed++; if (grow.next() < W_PRUNE) slots[b][l] = null; }
    }
    for (let b = 0; b < M; b++) for (const l of LEVELS) if (!slots[b][l] && grow.next() < sRate) slots[b][l] = W.sproutSlot(b, l, grow); // growth
    if (e > EPISODES - LAST) last.push({ size, p: fullShare(slots), lit: nLit });
    if (e % EVERY === 0) { trace.push({ episode: e, p: fullShare(slots), lit: litSum / window, failed: tried ? failed / tried : null }); tried = failed = litSum = window = 0; }
  }
  const counts = BINS.map(() => 0); let zero = 0;
  for (const a of last) { if (a.size === 0) zero++; else counts[Math.floor(Math.log2(a.size))]++; }
  const occupied = counts.map((n, k) => (n ? k : -1)).filter((k) => k >= 0), span = occupied.length ? occupied[occupied.length - 1] - occupied[0] + 1 : 0;
  const ps = last.map((a) => a.p), byLevel = LEVELS.map((l) => slots.filter((sl) => sl[l]).length / M);
  const row = { start: START, s: sRate, w: W_PRUNE, trace, settled: { p: mean(ps), min: Math.min(...ps), max: Math.max(...ps), lit: mean(last.map((a) => a.lit)), size: mean(last.map((a) => a.size)), zero, bins: BINS.map((lo, k) => ({ from: lo, count: counts[k] })), broad: occupied.length >= 6 && span === occupied.length, byLevel } };
  results.push(row);
  say();
  say(`s ${sRate}: p over episodes ${trace.filter((_, i) => (i + 1) % 2 === 0).map((t) => t.p.toFixed(2)).join(' ')}`);
  say(`  last ${LAST}: p ${row.settled.p.toFixed(3)} (${row.settled.min.toFixed(2)} to ${row.settled.max.toFixed(2)}) · by level 2/3/4/5 ${byLevel.map((v) => v.toFixed(2)).join('/')} · modules lit per episode ${row.settled.lit.toFixed(1)} · failed share (last window) ${trace[trace.length - 1].failed === null ? '–' : trace[trace.length - 1].failed.toFixed(2)} · mean size ${row.settled.size.toFixed(0)}`);
  say(`  sizes: 0 ${zero}  ${row.settled.bins.filter((b) => b.from <= 2048).map((b) => `${b.from}+ ${b.count}`).join('  ')} → ${row.settled.broad ? 'broad (6+ bins, no gap)' : 'not broad'}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${START}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${START}.json`), JSON.stringify(results, null, 1));

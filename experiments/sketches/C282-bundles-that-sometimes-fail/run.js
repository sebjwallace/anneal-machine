// C282 · Bundles that sometimes fail. See hypothesis.md (written before this ran).
// One temperature per command: TEMP=0.2 node run.js ; TEMP=0.5 node run.js ; then node band.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W;
const T = 0.5, R = 4, BETA = 1, POKE_SWEEPS = 3, LIMIT = 200, QUIET = 3, STEADY = 3, LIT = 12;
const PS = [1, 0.8, 0.6, 0.5, 0.4, 0.35, 0.3, 0.25, 0.2, 0.1, 0]; // chosen beforehand
const WIRINGS = 3, POKES = 32, QUARTER = N / 4;
const TEMP = +(process.env.TEMP || 0.2);

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const BINS = []; for (let lo = 1; lo <= N; lo *= 2) BINS.push(lo);

// modules reachable from `start` through present bundles (the wiring alone, no dynamics); bounded by the module count
function reachable(gates, start) {
  const sends = BLOCKS.map(() => new Set());
  BLOCKS.forEach((cells, b) => { for (const g of gates[cells[0]].slice(1)) sends[W.blockOf(g[0], 1)].add(b); });
  const seen = new Set([start]), queue = [start];
  while (queue.length) for (const n of sends[queue.shift()]) if (!seen.has(n)) { seen.add(n); queue.push(n); }
  return seen.size - 1;
}
const BLOCKS = W.BLOCK_CELLS[1];

// C262's cascade (as C281), plus modules lit at the end
function cascade(sub, random, skip, heldSweeps) {
  const streak = new Uint8Array(N), counted = new Uint8Array(N);
  let s = 0, quiet = 0;
  const step = () => {
    const switched = sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { if (sub.on[c]) { if (streak[c] < 255) streak[c]++; if (streak[c] >= STEADY) counted[c] = 1; } else streak[c] = 0; }
    return switched;
  };
  for (; s < heldSweeps; s++) step();
  sub.held.fill(0);
  for (; s < LIMIT && quiet < QUIET; s++) quiet = step() === 0 ? quiet + 1 : 0; // iteration limit
  let size = 0; for (let c = 0; c < N; c++) if (counted[c] && !skip.has(c)) size++;
  const modules = BLOCKS.filter((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= LIT).length;
  return { size, length: s, limit: quiet < QUIET, modules };
}

const started = Date.now();
say(`C282 · bundles that sometimes fail · temperature ${TEMP} · C281 Part 3's arm N (block gate 15, bundle gates of 6 needing 3, t ${T}, most open gate; rivalry within ${R}, β ${BETA}); each module has its bundle at each level with chance p (fixed in the wiring); a poke: the anchor's whole 4 × 4 module held ${POKE_SWEEPS} sweeps on a cleared sheet; run until ${QUIET} quiet sweeps or ${LIMIT}; size = cells on ${STEADY}+ sweeps in a row, not the poked 16; ${WIRINGS} wirings × ${POKES} pokes; reachable = modules reachable through present bundles from the poked one (wiring alone)`);
for (const p of PS) {
  const all = [], control = [];
  for (let k = 0; k < WIRINGS; k++) {
    const gates = W.nestedBundles(makeRandom(4300001 + k), 6, p, makeRandom(4310001 + k)).gates;
    const sub = W.buildGates(gates), random = makeRandom(4320000 + k * 100 + Math.round(TEMP * 10));
    const anchors = makeRandom(4330001 + k).choose([...Array(N).keys()], POKES);
    sub.clear(); control.push(cascade(sub, random, new Set(), 0));
    for (const a of anchors) {
      const b = W.blockOf(a, 1), poke = BLOCKS[b];
      sub.clear(); sub.hold(poke);
      all.push({ ...cascade(sub, random, new Set(poke), POKE_SWEEPS), reachable: reachable(gates, b) });
    }
  }
  const counts = BINS.map(() => 0); let zero = 0;
  for (const a of all) { if (a.size === 0) zero++; else counts[Math.floor(Math.log2(a.size))]++; }
  const row = {
    temp: TEMP, p, n: all.length, fizzled: all.filter((a) => a.size < 16).length / all.length, zero,
    bins: BINS.map((lo, k) => ({ from: lo, count: counts[k] })), mean: mean(all.map((a) => a.size)), largest: Math.max(...all.map((a) => a.size)),
    quarter: all.filter((a) => a.size >= QUARTER).length / all.length, limit: all.filter((a) => a.limit).length / all.length,
    length: mean(all.map((a) => a.length)), modules: mean(all.map((a) => a.modules)), reachable: mean(all.map((a) => a.reachable)),
    control: control.map((c) => c.size), avalanches: all,
  };
  results.push(row);
  say();
  say(`p ${String(p).padEnd(4)}: fizzled ${pct(row.fizzled)} · mean ${row.mean.toFixed(0)} · largest ${row.largest} · a quarter ${pct(row.quarter)} · limit ${pct(row.limit)} · modules lit at end ${row.modules.toFixed(1)} · reachable ${row.reachable.toFixed(1)} | control: size ${row.control.join(', ')}`);
  say(`  sizes: 0 ${String(zero).padStart(2)}  ${row.bins.filter((b) => b.from <= 2048).map((b) => `${b.from}+ ${String(b.count).padStart(2)}`).join('  ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${TEMP}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${TEMP}.json`), JSON.stringify(results, null, 1));

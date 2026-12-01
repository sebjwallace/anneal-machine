// C262 · Avalanches. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const SIZE = 48, R = 4, BETA = 1, T = 0.5, TEMP = 0.1, POKE = 8, POKE_SWEEPS = 3, LIMIT = 300, QUIET = 3;
const DENSITIES = [100, 200, 300, 400], SHEETS = 4, POKES = 32;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const BINS = []; for (let lo = 1; lo <= SIDE * SIDE; lo *= 2) BINS.push(lo); // 0 counted apart; bin k holds [2^k, 2^(k+1))
const binOf = (size) => (size === 0 ? -1 : Math.floor(Math.log2(size)));

say(`C262 · avalanches · 64 × 64 sheet, local memories of ${SIZE} (patch 8), gates r ${R} (t ${T}), inhibition β ${BETA}, temperature ${TEMP}; a poke: ${POKE} cells of one memory held ${POKE_SWEEPS} sweeps on a quiet sheet, then let go; run until ${QUIET} sweeps without a switch or ${LIMIT} sweeps; ${SHEETS} sheets × ${POKES} pokes per density`);
const started = Date.now();

for (const M of DENSITIES) {
  const all = [];
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const build = makeRandom(2700000 + M * 10 + sheet);
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const sub = buildSheet(memories, R);
    const random = makeRandom(2710000 + M * 10 + sheet);
    for (let p = 0; p < POKES; p++) {
      const target = memories[random.below(M)], anchor = target[random.below(SIZE)];
      const poke = [...target].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, POKE), poked = new Set(poke);
      sub.clear(); sub.hold(poke);
      const ever = new Uint8Array(SIDE * SIDE), peak = new Float64Array(M);
      const note = () => {
        for (let c = 0; c < SIDE * SIDE; c++) if (sub.on[c]) ever[c] = 1;
        memories.forEach((m, i) => { let n = 0; for (const c of m) n += sub.on[c]; if (n / SIZE > peak[i]) peak[i] = n / SIZE; });
      };
      let s = 0, quiet = 0;
      for (; s < POKE_SWEEPS; s++) { sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } }); note(); }
      sub.held.fill(0);
      for (; s < LIMIT && quiet < QUIET; s++) { // iteration limit
        const switched = sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
        quiet = switched === 0 ? quiet + 1 : 0;
        note();
      }
      let size = 0, left = 0; for (let c = 0; c < SIDE * SIDE; c++) { if (ever[c] && !poked.has(c)) size++; left += sub.on[c]; }
      all.push({ size, reached: peak.filter((x) => x >= 0.25).length, left, length: s, limit: quiet < QUIET });
    }
  }
  const counts = BINS.map(() => 0); let zero = 0;
  for (const a of all) { const b = binOf(a.size); if (b < 0) zero++; else counts[b]++; }
  const r = {
    memories: M, n: all.length, fizzled: all.filter((a) => a.size < POKE).length / all.length, zero,
    bins: BINS.map((lo, k) => ({ from: lo, to: lo * 2 - 1, count: counts[k] })),
    meanSize: mean(all.map((a) => a.size)), largest: Math.max(...all.map((a) => a.size)),
    meanReached: mean(all.map((a) => a.reached)), leftOn: all.filter((a) => a.left > 0).length / all.length,
    meanLeft: mean(all.map((a) => a.left)), atLimit: all.filter((a) => a.limit).length / all.length, meanLength: mean(all.map((a) => a.length)),
    avalanches: all,
  };
  results.push(r);
  say();
  say(`── ${M} memories (${all.length} pokes) ──`);
  say(`  fizzled (size under ${POKE}): ${pct(r.fizzled)} · mean size ${r.meanSize.toFixed(1)} · largest ${r.largest} · memories reached ${r.meanReached.toFixed(1)} · left something on ${pct(r.leftOn)} (mean ${r.meanLeft.toFixed(0)} cells) · hit the limit ${pct(r.atLimit)} · mean length ${r.meanLength.toFixed(0)} sweeps`);
  say(`  sizes:   0 ${String(zero).padStart(3)}  ${r.bins.filter((b) => b.from <= 4096).map((b) => `${b.from}–${b.to} ${String(b.count).padStart(3)}`).join('  ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

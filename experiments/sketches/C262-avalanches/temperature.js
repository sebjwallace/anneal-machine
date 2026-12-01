// C262 · Part 2 · Avalanches along temperature. See hypothesis-temperature.md (written before this ran).
// DENSITY=300 node temperature.js ; DENSITY=400 node temperature.js   (Part 1 is run.js, unchanged)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const N = SIDE * SIDE, SIZE = 48, R = 4, BETA = 1, T = 0.5, POKE = 8, POKE_SWEEPS = 3, LIMIT = 200, QUIET = 3, STEADY = 3;
const M = +(process.env.DENSITY || 300), TEMPS = [0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5], SHEETS = 2, POKES = 24, QUARTER = N / 4;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const neighbours = [];
for (let c = 0; c < N; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const BINS = []; for (let lo = 1; lo <= N; lo *= 2) BINS.push(lo);

// runs sweeps until quiet or the limit; counts cells on for STEADY sweeps in a row (excluding `skip`)
function cascade(sub, random, temp, skip, heldSweeps) {
  const streak = new Uint8Array(N), counted = new Uint8Array(N);
  let s = 0, quiet = 0;
  const step = () => { const switched = sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } }); for (let c = 0; c < N; c++) { if (sub.on[c]) { if (streak[c] < 255) streak[c]++; if (streak[c] >= STEADY) counted[c] = 1; } else streak[c] = 0; } return switched; };
  for (; s < heldSweeps; s++) step();
  sub.held.fill(0);
  for (; s < LIMIT && quiet < QUIET; s++) { quiet = step() === 0 ? quiet + 1 : 0; } // iteration limit
  let size = 0; for (let c = 0; c < N; c++) if (counted[c] && !skip.has(c)) size++;
  let left = 0; for (let c = 0; c < N; c++) left += sub.on[c];
  return { size, left, length: s, limit: quiet < QUIET };
}

say(`C262 · Part 2 · avalanches along temperature · ${M} memories of ${SIZE} (patch 8), gates r ${R} (t ${T}), inhibition β ${BETA}; a poke: ${POKE} cells of one memory held ${POKE_SWEEPS} sweeps on a cleared sheet, then let go; run until ${QUIET} quiet sweeps or ${LIMIT}; size = cells on ${STEADY}+ sweeps in a row (not the poked); control: the same sheet unpoked for ${LIMIT} sweeps; ${SHEETS} sheets × ${POKES} pokes`);
const started = Date.now();
for (const temp of TEMPS) {
  const all = [], control = [];
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const build = makeRandom(2700000 + M * 10 + sheet); // Part 1's sheets
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const sub = buildSheet(memories, R), random = makeRandom(3900000 + M * 10 + sheet + Math.round(temp * 1000));
    sub.clear(); control.push(cascade(sub, random, temp, new Set(), 0));
    for (let p = 0; p < POKES; p++) {
      const target = memories[random.below(M)], anchor = target[random.below(SIZE)];
      const poke = [...target].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, POKE);
      sub.clear(); sub.hold(poke);
      all.push(cascade(sub, random, temp, new Set(poke), POKE_SWEEPS));
    }
  }
  const counts = BINS.map(() => 0); let zero = 0;
  for (const a of all) { if (a.size === 0) zero++; else counts[Math.floor(Math.log2(a.size))]++; }
  const row = { memories: M, temp, n: all.length, fizzled: all.filter((a) => a.size < POKE).length / all.length, zero, bins: BINS.map((lo, k) => ({ from: lo, count: counts[k] })), mean: mean(all.map((a) => a.size)), largest: Math.max(...all.map((a) => a.size)), quarter: all.filter((a) => a.size >= QUARTER).length / all.length, limit: all.filter((a) => a.limit).length / all.length, control: control.map((c) => c.size), controlLeft: control.map((c) => c.left), avalanches: all };
  results.push(row);
  say();
  say(`temperature ${temp}: fizzled ${pct(row.fizzled)} · mean ${row.mean.toFixed(0)} · largest ${row.largest} · reached a quarter of the sheet ${pct(row.quarter)} · hit the limit ${pct(row.limit)} | unpoked control: size ${row.control.join(', ')} (on at the end ${row.controlLeft.join(', ')})`);
  say(`  sizes: 0 ${String(zero).padStart(2)}  ${row.bins.map((b) => `${b.from}+ ${String(b.count).padStart(2)}`).join('  ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-temperature-${M}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-temperature-${M}.json`), JSON.stringify(results, null, 1));

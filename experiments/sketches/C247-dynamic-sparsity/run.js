// C247 · Dynamic sparsity: C246's local cap (k per 8 × 8 tile) changing over time. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, TRIALS = 30, SWEEPS = 90, TILE = 8, K_MIN = 1, K_MAX = 16, TARGET = SIZE;
const DYNAMICS = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const tileOf = (cell) => Math.floor((cell % SIDE) / TILE) + (SIDE / TILE) * Math.floor(Math.floor(cell / SIDE) / TILE);

// k for each sweep: a schedule (s → k), or a rule following activity (state carried in `follow`)
const triangle = (s, period) => { const phase = (s % period) / period; return Math.round(K_MAX - (K_MAX - K_MIN) * (phase < 0.5 ? phase * 2 : 2 - phase * 2)); };
const PATTERNS = [
  { name: 'fixed 2', k: () => 2 },
  { name: 'fixed 4', k: () => 4 },
  { name: 'fixed 16', k: () => 16 },
  { name: 'tightening 16 → 1', k: (s) => Math.round(K_MAX - (K_MAX - K_MIN) * (s / (SWEEPS - 1))) },
  { name: 'loosening 1 → 16', k: (s) => Math.round(K_MIN + (K_MAX - K_MIN) * (s / (SWEEPS - 1))) },
  { name: 'breathing, fast (10)', k: (s) => triangle(s, 10) },
  { name: 'breathing, slow (30)', k: (s) => triangle(s, 30) },
  { name: 'following activity', follow: true },
];

function applyCap(sub, k, random) {
  const tiles = new Map();
  for (let c = 0; c < sub.size; c++) {
    if (!sub.on[c] || sub.held[c]) continue;
    const g = tileOf(c);
    if (!tiles.has(g)) tiles.set(g, []);
    tiles.get(g).push(c);
  }
  for (const cells of tiles.values()) {
    if (cells.length <= k) continue;
    const scored = random.shuffle(cells).map((c) => [c, sub.bestMargin(c, DYNAMICS.t)]);
    scored.sort((a, b) => b[1] - a[1]);
    for (const [c] of scored.slice(k)) sub.set(c, 0);
  }
}

function trial(sub, memory, cue, rest, pattern, random) {
  sub.clear();
  sub.hold(cue);
  const inMemory = new Set(memory);
  let k = 4, activeSum = 0, precSum = 0, precN = 0, best = 0;
  const trace = [], ks = [];
  for (let s = 0; s < SWEEPS; s++) {
    const kNow = pattern.follow ? k : pattern.k(s);
    sub.sweep(random, DYNAMICS);
    applyCap(sub, kNow, random);
    let freeOn = 0, memOn = 0;
    for (let c = 0; c < sub.size; c++) if (sub.on[c] && !sub.held[c]) { freeOn++; if (inMemory.has(c)) memOn++; }
    activeSum += freeOn;
    if (freeOn) { precSum += memOn / freeOn; precN++; }
    best = Math.max(best, rest.filter((c) => sub.on[c]).length / rest.length);
    trace.push(freeOn); ks.push(kNow);
    if (pattern.follow) k = Math.max(K_MIN, Math.min(K_MAX, k + (freeOn > TARGET ? -1 : 1)));
  }
  let spill = 0;
  for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inMemory.has(c)) spill++;
  return { active: activeSum / SWEEPS, precision: precN ? precSum / precN : null, best, spill: spill / SIZE, trace, ks };
}

// CHECK=1 node run.js → a check added after the first run (disclosed): two settings where a cap that opens up over time
// (loosening, or following activity, which opened to the top in these settings) ended with better recall than a cap
// fixed at the top. Is that real, or noise from 30 trials? The same comparisons with 150 trials and fresh trial seeds.
if (process.env.CHECK) {
  const CHECK_TRIALS = 150;
  say(`C247 check (added after the first run) · ${CHECK_TRIALS} trials, fresh seeds · end recall near · far, and best`);
  for (const [shape, r, names] of [['scattered', 16, ['fixed 16', 'loosening 1 → 16']], ['local', 8, ['fixed 16', 'following activity', 'loosening 1 → 16']]]) {
    const build = makeRandom(970000 + (shape === 'local' ? 0 : 50000));
    const memories = Array.from({ length: M }, () => makeMemory(shape, SIZE, build));
    const sub = buildSheet(memories, r);
    say(`  ${shape} memories, r = ${r}:`);
    for (const name of names) {
      const pattern = PATTERNS.find((p) => p.name === name);
      const random = makeRandom(990000 + r);
      let near = 0, far = 0, best = 0;
      for (let t = 0; t < CHECK_TRIALS; t++) {
        const memory = memories[random.below(M)], anchor = memory[random.below(SIZE)];
        const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
        const cue = byDistance.slice(0, SIZE / 3), rest = byDistance.slice(SIZE / 3);
        const nearCells = rest.slice(0, rest.length / 2), farCells = rest.slice(rest.length / 2);
        const res = trial(sub, memory, cue, rest, pattern, random);
        near += nearCells.filter((c) => sub.on[c]).length / nearCells.length / CHECK_TRIALS;
        far += farCells.filter((c) => sub.on[c]).length / farCells.length / CHECK_TRIALS;
        best += res.best / CHECK_TRIALS;
      }
      say(`    ${name.padEnd(21)} | end ${pct(near)} · ${pct(far)} | best ${pct(best)}`);
    }
  }
  fs.writeFileSync(path.join(__dirname, 'out-check.txt'), out.join('\n') + '\n');
  process.exit(0);
}

say(`C247 · dynamic sparsity · C246's local cap (k free cells per 8 × 8 tile) changing over a ${SWEEPS}-sweep hold; ${M} memories of ${SIZE} cells; gates t 0.5; temperature 0.25; ${TRIALS} trials per setting and pattern`);
say(`corner cue held throughout · active: free cells on, averaged over the hold · precision: share of them in the memory, averaged · best: highest recall of the rest at any sweep · end: recall near · far, and spill (memory-sizes)`);
const started = Date.now();
for (const [shape, r] of [['local', 4], ['local', 8], ['scattered', 16]]) {
  const build = makeRandom(970000 + (shape === 'local' ? 0 : 50000));
  const memories = Array.from({ length: M }, () => makeMemory(shape, SIZE, build));
  const sub = buildSheet(memories, r);
  say();
  say(`${shape} memories, r = ${r}:`);
  say(`  pattern               | active | precision | best | end: near · far | spill | k at the end (following)`);
  for (const pattern of PATTERNS) {
    const random = makeRandom(980000 + r); // the same trials for every pattern
    const acc = { active: 0, precision: 0, precN: 0, best: 0, near: 0, far: 0, spill: 0 };
    const trace = new Array(SWEEPS).fill(0), ks = new Array(SWEEPS).fill(0);
    for (let t = 0; t < TRIALS; t++) {
      const memory = memories[random.below(M)];
      const anchor = memory[random.below(SIZE)];
      const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
      const cue = byDistance.slice(0, SIZE / 3), rest = byDistance.slice(SIZE / 3);
      const near = rest.slice(0, rest.length / 2), far = rest.slice(rest.length / 2);
      const res = trial(sub, memory, cue, rest, pattern, random);
      acc.active += res.active / TRIALS; acc.best += res.best / TRIALS; acc.spill += res.spill / TRIALS;
      if (res.precision !== null) { acc.precision += res.precision; acc.precN++; }
      acc.near += near.filter((c) => sub.on[c]).length / near.length / TRIALS;
      acc.far += far.filter((c) => sub.on[c]).length / far.length / TRIALS;
      res.trace.forEach((v, i) => { trace[i] += v / TRIALS; }); res.ks.forEach((v, i) => { ks[i] += v / TRIALS; });
    }
    const e = { shape, r, pattern: pattern.name, active: acc.active, precision: acc.precN ? acc.precision / acc.precN : null, best: acc.best, near: acc.near, far: acc.far, spill: acc.spill, trace, ks };
    results.push(e);
    say(`  ${pattern.name.padEnd(21)} | ${e.active.toFixed(0).padStart(6)} | ${e.precision === null ? '      –' : pct(e.precision).padStart(9)} | ${pct(e.best)} | ${pct(e.near)} · ${pct(e.far)}     | ${e.spill.toFixed(2).padStart(5)} | ${pattern.follow ? ks[SWEEPS - 1].toFixed(1) + ' (range ' + Math.min(...ks).toFixed(1) + ' to ' + Math.max(...ks).toFixed(1) + ')' : ''}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results));

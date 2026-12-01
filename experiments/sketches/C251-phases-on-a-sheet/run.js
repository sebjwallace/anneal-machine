// C251 · Phases on a sheet. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, CUED = 4, SWEEPS = 1000, SKIP = 200, TRIALS = 8, TILE = 8, RECOVERY = 0.95;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => x.reduce((a, b) => a + b, 0) / x.length;
const tileOf = (cell) => Math.floor((cell % SIDE) / TILE) + (SIDE / TILE) * Math.floor(Math.floor(cell / SIDE) / TILE);

function applyCap(sub, k, random) {
  if (k === null) return;
  const tiles = new Map();
  for (let c = 0; c < sub.size; c++) {
    if (!sub.on[c] || sub.held[c]) continue;
    const g = tileOf(c);
    if (!tiles.has(g)) tiles.set(g, []);
    tiles.get(g).push(c);
  }
  for (const cells of tiles.values()) {
    if (cells.length <= k) continue;
    const scored = random.shuffle(cells).map((c) => [c, sub.bestMargin(c, 0.5) - sub.tired[c]]); // drive, less tiredness
    scored.sort((a, b) => b[1] - a[1]);
    for (const [c] of scored.slice(k)) sub.set(c, 0);
  }
}

function crossCorrelation(x, y, maxLag) {
  const mx = mean(x), my = mean(y);
  const sx = Math.sqrt(x.reduce((a, b) => a + (b - mx) ** 2, 0)), sy = Math.sqrt(y.reduce((a, b) => a + (b - my) ** 2, 0));
  if (!sx || !sy) return null;
  const r = new Map();
  for (let lag = -maxLag; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = 0; i < x.length; i++) { const j = i + lag; if (j >= 0 && j < y.length) s += (x[i] - mx) * (y[j] - my); }
    r.set(lag, s / (sx * sy));
  }
  return r;
}
// the pair rule fixed in hypothesis.md
function relate(x, y) {
  const cc = crossCorrelation(x, y, 150);
  if (!cc) return { kind: 'unrelated', lag: null };
  const zero = cc.get(0);
  if (zero >= 0.5) return { kind: 'in step', lag: 0 };
  if (zero <= -0.3) return { kind: 'opposite', lag: 0 };
  let bl = 0, bv = -2; for (const [l, v] of cc) if (v > bv) { bv = v; bl = l; }
  if (bv >= 0.5 && Math.abs(bl) >= 5) return { kind: 'offset', lag: Math.abs(bl) };
  return { kind: 'unrelated', lag: null };
}

const centre = (memory) => { // centre of a patch on the wrapped sheet (memories are within radius 8, so take the first cell's frame)
  const [x0, y0] = [memory[0] % SIDE, Math.floor(memory[0] / SIDE)];
  const d = memory.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; });
  return [(x0 + mean(d.map((p) => p[0])) + 64) % 64, (y0 + mean(d.map((p) => p[1])) + 64) % 64];
};
const centreDistance = (a, b) => { const dx = Math.min(Math.abs(a[0] - b[0]), 64 - Math.abs(a[0] - b[0])), dy = Math.min(Math.abs(a[1] - b[1]), 64 - Math.abs(a[1] - b[1])); return Math.hypot(dx, dy); };

say(`C251 · phases on a sheet · ${M} local memories of ${SIZE} cells; four cued at once (one at random and its three nearest), corner thirds held; gates t 0.5; temperature 0.25; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials (48 pairs) per setting`);
say(`pairs (rule fixed before the run): in step (lag-0 correlation ≥ 0.5) · opposite (≤ −0.3) · offset (strongest match ≥ 0.5 at a lag ≥ 5) · unrelated · on at once: cued memories with a quarter or more of their free cells on, on average · each on: mean share of free cells on`);
const started = Date.now();
const build = makeRandom(1400000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const centres = memories.map(centre);
for (const r of [6, 8]) {
  const sub = buildSheet(memories, r);
  say();
  say(`r = ${r}:`);
  say(`   cap     | tiring | in step | opposite | offset (mean lag) | unrelated | on at once | each on`);
  for (const k of [null, 16, 8, 4]) {
    for (const rate of [0, 0.25, 0.5]) {
      const random = makeRandom(1410000 + 10 * r); // the same cued memories for every cap and tiring rate
      const tally = { 'in step': 0, opposite: 0, offset: 0, unrelated: 0 }, lags = [];
      let atOnce = 0, eachOn = 0;
      for (let t = 0; t < TRIALS; t++) {
        const first = random.below(M);
        const cued = [first, ...[...memories.keys()].filter((i) => i !== first).sort((a, b) => centreDistance(centres[a], centres[first]) - centreDistance(centres[b], centres[first])).slice(0, CUED - 1)];
        const frees = [], cues = [];
        for (const i of cued) {
          const memory = memories[i], anchor = memory[random.below(SIZE)];
          const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
          cues.push(...byDistance.slice(0, SIZE / 3));
          frees.push(byDistance.slice(SIZE / 3));
        }
        const heldSet = new Set(cues);
        const freeLists = frees.map((f) => f.filter((c) => !heldSet.has(c))); // a cell held for one memory isn't free for another
        sub.clear();
        sub.hold(cues);
        const dyn = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell', tiring: rate ? { rate, recovery: RECOVERY } : null };
        const series = freeLists.map(() => []);
        for (let s = 0; s < SWEEPS; s++) {
          sub.sweep(random, dyn);
          applyCap(sub, k, random);
          if (s < SKIP) continue;
          let on = 0;
          freeLists.forEach((f, i) => { const v = f.length ? mean(f.map((c) => sub.on[c])) : 0; series[i].push(v); if (v >= 0.25) on++; });
          atOnce += on / (SWEEPS - SKIP) / TRIALS;
        }
        eachOn += mean(series.map(mean)) / TRIALS;
        for (let a = 0; a < CUED; a++) for (let b = a + 1; b < CUED; b++) {
          const rel = relate(series[a], series[b]);
          tally[rel.kind]++;
          if (rel.kind === 'offset') lags.push(rel.lag);
        }
      }
      const pairs = TRIALS * (CUED * (CUED - 1)) / 2;
      const e = { r, cap: k === null ? 'none' : `${k} per tile`, rate, ...Object.fromEntries(Object.entries(tally).map(([kk, v]) => [kk, v / pairs])), offsetLag: lags.length ? mean(lags) : null, atOnce, eachOn };
      results.push(e);
      say(`  ${e.cap.padEnd(10)} | ${String(rate).padStart(6)} | ${pct(e['in step'])}    | ${pct(e.opposite)}     | ${pct(e.offset)} (${e.offsetLag === null ? '–' : e.offsetLag.toFixed(0)})`.padEnd(64) + `| ${pct(e.unrelated)}      | ${atOnce.toFixed(1).padStart(10)} | ${pct(eachOn)}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

// C246 · Sparsity on a sheet: a cap on active cells, local (per 8 × 8 tile) or global, crossed with radius. See
// hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, TRIALS = 30, SWEEPS = 60, TILE = 8;
const RADII = [2, 4, 8, 16, 46];
const LEVELS = [1, 2, 4, 8, 16]; // cells per 64: per tile (local) or per 64 cells of the sheet (global)
const CAPS = [{ kind: 'none' }, ...LEVELS.map((k) => ({ kind: 'local', k })), ...LEVELS.map((k) => ({ kind: 'global', k: k * 64 }))];
const DYNAMICS = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const tileOf = (cell) => Math.floor((cell % SIDE) / TILE) + (SIDE / TILE) * Math.floor(Math.floor(cell / SIDE) / TILE);

// the cap, applied after a sweep: in each group (a tile, or the whole sheet), keep the k free cells on with the most
// open gates; switch the rest off. Held cells are outside it. Ties broken at random.
function applyCap(sub, cap, random) {
  if (cap.kind === 'none') return;
  const groups = new Map();
  for (let c = 0; c < sub.size; c++) {
    if (!sub.on[c] || sub.held[c]) continue;
    const g = cap.kind === 'local' ? tileOf(c) : 0;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(c);
  }
  for (const cells of groups.values()) {
    if (cells.length <= cap.k) continue;
    const scored = random.shuffle(cells).map((c) => [c, sub.bestMargin(c, DYNAMICS.t)]);
    scored.sort((a, b) => b[1] - a[1]);
    for (const [c] of scored.slice(cap.k)) sub.set(c, 0);
  }
}

function cueAndWatch(sub, memory, cue, rest, cap, random) {
  sub.clear();
  sub.hold(cue);
  const curve = [];
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, DYNAMICS);
    applyCap(sub, cap, random);
    curve.push(rest.filter((c) => sub.on[c]).length / rest.length);
  }
  const inMemory = new Set(memory);
  let spill = 0, freeOn = 0, memOn = 0;
  for (let c = 0; c < sub.size; c++) {
    if (!sub.on[c] || sub.held[c]) continue;
    freeOn++;
    if (inMemory.has(c)) memOn++; else spill++;
  }
  return { curve, spill: spill / memory.length, precision: freeOn ? memOn / freeOn : null };
}

function regime(e) {
  if (e.spill >= 2) return 'flood';
  if ((e.near + e.far) / 2 < 0.1) return 'floor';
  if (e.near - e.far >= 0.1 || (e.nine !== null && e.nine >= 12)) return 'travels';
  return 'all at once';
}
const MARK = { flood: 'F', floor: '·', travels: 'T', 'all at once': 'A' };
const capName = (cap) => (cap.kind === 'none' ? 'none' : `${cap.kind} ${cap.kind === 'local' ? cap.k + '/tile' : cap.k}`);

say(`C246 · sparsity on a sheet · a cap on active free cells: local (k per 8 × 8 tile) or global (k across the sheet), against none; 64 × 64 sheet; ${M} memories of ${SIZE} cells; gates within radius r (t 0.5); temperature 0.25; ${TRIALS} trials × ${SWEEPS} sweeps`);
say(`regimes (corner cue): F flood · · floor · T travels · A all at once; precision = share of free cells on that belong to the memory`);
const started = Date.now();
for (const shape of ['local', 'scattered']) {
  const map = new Map();
  const rows = [];
  for (const r of RADII) {
    const build = makeRandom(950000 + (shape === 'local' ? 0 : 50000));
    const memories = Array.from({ length: M }, () => makeMemory(shape, SIZE, build));
    const sub = buildSheet(memories, r);
    for (const cap of CAPS) {
      const random = makeRandom(960000 + Math.round(r * 10)); // the same trials for every cap
      const acc = { near: 0, far: 0, nineSum: 0, timed: 0, spill: 0, precision: 0, precN: 0, scattered: 0 };
      for (let t = 0; t < TRIALS; t++) {
        const memory = memories[random.below(M)];
        const anchor = memory[random.below(SIZE)];
        const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
        const cue = byDistance.slice(0, SIZE / 3), rest = byDistance.slice(SIZE / 3);
        const near = rest.slice(0, rest.length / 2), far = rest.slice(rest.length / 2);
        const local = cueAndWatch(sub, memory, cue, rest, cap, random);
        acc.near += near.filter((c) => sub.on[c]).length / near.length / TRIALS;
        acc.far += far.filter((c) => sub.on[c]).length / far.length / TRIALS;
        acc.spill += local.spill / TRIALS;
        if (local.precision !== null) { acc.precision += local.precision; acc.precN++; }
        const final = local.curve[SWEEPS - 1];
        if (final > 0) { acc.nineSum += local.curve.findIndex((v) => v >= 0.9 * final) + 1; acc.timed++; }
        const shuffled = random.shuffle([...memory]);
        acc.scattered += cueAndWatch(sub, memory, shuffled.slice(0, SIZE / 3), shuffled.slice(SIZE / 3), cap, random).curve[SWEEPS - 1] / TRIALS;
      }
      const e = { shape, r, cap: capName(cap), near: acc.near, far: acc.far, nine: acc.timed ? acc.nineSum / acc.timed : null, spill: acc.spill, precision: acc.precN ? acc.precision / acc.precN : null, scattered: acc.scattered };
      e.regime = regime(e);
      results.push(e);
      rows.push(e);
      map.set(`${e.cap}|${r}`, MARK[e.regime]);
    }
  }
  say();
  say(`${shape} memories · map (rows: cap; columns: radius)`);
  say(`  ${'cap'.padEnd(13)} | ${RADII.map((r) => String(r).padStart(4)).join(' ')}`);
  for (const cap of CAPS) say(`  ${capName(cap).padEnd(13)} | ${RADII.map((r) => map.get(`${capName(cap)}|${r}`).padStart(4)).join(' ')}`);
  say();
  say(`  numbers · r | cap | corner cue: near · far | sweeps to 9⁄10 | spill | precision | scattered cue | regime`);
  for (const e of rows) say(`    ${String(e.r).padStart(2)} | ${e.cap.padEnd(13)} | ${pct(e.near)} · ${pct(e.far)} | ${e.nine === null ? '   –' : e.nine.toFixed(1).padStart(4)} | ${e.spill.toFixed(2).padStart(6)} | ${e.precision === null ? '   –' : pct(e.precision)} | ${pct(e.scattered)} | ${e.regime}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

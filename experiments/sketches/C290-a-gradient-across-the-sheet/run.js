// C290 · A gradient across the sheet. See hypothesis.md (written before this ran).
// One wiring per command: WIRING=p1 node run.js ; WIRING=p03 node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N, SIDE } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length;
const T = 0.5, R = 4, BETA = 1, TEMP = 0.3, LIT = 12, SWEEPS = 6000, EVERY = 100, SERIES = 10, LAST = 3000, TRAFFIC = 5;
const AVG = 0.01, SPEED = 0.05, BOUND = 10, LOW = 0.01, HIGH = 0.1, STRIPS = 8; // chosen beforehand
const UNIFORM = [0.01, 0.03, 0.055, 0.08, 0.1];
const WIRING = process.env.WIRING || 'p1';
const gates = WIRING === 'p1' ? W.nestedBundles(makeRandom(4200001)).gates : W.nestedBundles(makeRandom(4300001), 6, 0.3, makeRandom(4310001)).gates;

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : null; };
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const stripOfCell = (c) => Math.floor(W.xy(c)[0] / (SIDE / STRIPS));
const stripOfModule = BLOCKS.map((cells) => stripOfCell(cells[0]));
const cellsOfStrip = Array.from({ length: STRIPS }, (_, s) => [...Array(N).keys()].filter((c) => stripOfCell(c) === s));
const gradient = (c) => { const x = W.xy(c)[0], d = x <= 32 ? x / 32 : (64 - x) / 32; return LOW + (HIGH - LOW) * d; };
const sends = BLOCKS.map(() => new Set()); BLOCKS.forEach((cells, b) => { for (const g of gates[cells[0]].slice(1)) sends[W.blockOf(g[0], 1)].add(b); });

function run(name, targetOf) {
  const sub = W.buildGates(gates), random = makeRandom(5400001), target = Float64Array.from({ length: N }, (_, c) => targetOf(c));
  const avg = new Float64Array(N), offset = new Float64Array(N);
  sub.clear();
  const series = Array.from({ length: STRIPS }, () => []), trace = [], traffic = Array.from({ length: STRIPS }, () => new Array(STRIPS).fill(0));
  const onsets = Array.from({ length: STRIPS }, () => 0);
  let prev = new Array(M).fill(false); const recent = []; // [sweep, module] onsets in the last TRAFFIC sweeps
  for (let s = 1; s <= SWEEPS; s++) { // fixed number of sweeps
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c]))); }
    sub.offset.set(offset);
    const now = BLOCKS.map((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= LIT);
    while (recent.length && recent[0][0] < s - TRAFFIC) recent.shift();
    for (let b = 0; b < M; b++) if (now[b] && !prev[b]) {
      if (s > SWEEPS - LAST) onsets[stripOfModule[b]]++;
      if (s > SWEEPS - LAST) for (const [, a] of recent) if (sends[a].has(b)) traffic[stripOfModule[a]][stripOfModule[b]]++;
      recent.push([s, b]);
    }
    prev = now;
    if (s % SERIES === 0 && s > SWEEPS - LAST) for (let k = 0; k < STRIPS; k++) series[k].push(mean(cellsOfStrip[k].map((c) => sub.on[c])));
    if (s % EVERY === 0 && s % 1000 === 0) trace.push({ s, on: cellsOfStrip.map((cs) => mean(cs.map((c) => sub.on[c]))), offset: cellsOfStrip.map((cs) => mean(cs.map((c) => offset[c]))) });
  }
  const stripTarget = cellsOfStrip.map((cs) => mean(cs.map((c) => target[c])));
  const shareOn = series.map((x) => mean(x));
  const finalOffset = cellsOfStrip.map((cs) => mean(cs.map((c) => offset[c])));
  const neighbourCorr = Array.from({ length: STRIPS }, (_, k) => corr(series[k], series[(k + 1) % STRIPS]));
  const r = { name, stripTarget, shareOn, finalOffset, neighbourCorr, middleEdge: corr(series[3].map((v, i) => v + series[4][i]), series[0].map((v, i) => v + series[7][i])), onsets, traffic, trace };
  results.push(r);
  return r;
}
const fmt = (xs, d = 3) => xs.map((v) => (v === null ? '–' : v.toFixed(d))).join(' ');

const started = Date.now();
say(`C290 · a gradient across the sheet · wiring ${WIRING === 'p1' ? 'all bundles present (C281 Part 3 arm N)' : 'p 0.3 (C282 wiring 0)'} · self-balancing (rate ${AVG}, speed ${SPEED}) from zero offsets on a cleared sheet, no input, temperature ${TEMP}, ${SWEEPS} sweeps; readings per 8-column strip (strips 0..7; middle 3, 4; edges 0, 7) over the last ${LAST} sweeps`);
const uniform = UNIFORM.map((t) => run(`uniform ${t}`, () => t));
const g = run('gradient', gradient);
for (const r of [...uniform, g]) {
  say();
  say(`${r.name}: strip targets ${fmt(r.stripTarget)}`);
  say(`  share of cells on  ${fmt(r.shareOn)}`);
  say(`  offset at the end  ${fmt(r.finalOffset, 2)}`);
  say(`  module onsets      ${r.onsets.join(' ')}`);
  say(`  correlation with the next strip ${fmt(r.neighbourCorr, 2)} · middle with edges ${r.middleEdge === null ? '–' : r.middleEdge.toFixed(2)}`);
  if (r.name === 'gradient') {
    say('  traffic (onsets in a bundle target within 5 sweeps of the sender\'s onset), from strip (row) to strip (column):');
    r.traffic.forEach((row, i) => say(`    ${i}: ${row.map((v) => String(v).padStart(4)).join('')}`));
    say(`  per 1,000 sweeps, share on by strip: ${r.trace.map((t) => `[${fmt(t.on, 2)}]`).join(' ')}`);
  }
}
// each gradient strip against the uniform sheet at the nearest target
say();
say('gradient strip against the uniform sheet at the nearest target (share on): ' + g.stripTarget.map((t, k) => { const u = uniform.reduce((best, x) => (Math.abs(UNIFORM[uniform.indexOf(x)] - t) < Math.abs(UNIFORM[uniform.indexOf(best)] - t) ? x : best)); return `${k}: ${g.shareOn[k].toFixed(3)} vs ${u.shareOn[k].toFixed(3)} (${u.name})`; }).join(' · '));
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${WIRING}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${WIRING}.json`), JSON.stringify(results, null, 1));

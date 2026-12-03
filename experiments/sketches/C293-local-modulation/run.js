// C293 · Local modulation. See hypothesis.md (written before this ran). Builds on C291 and C292.
// Two halves of the runs, side by side: PART=a node run.js ; PART=b node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length;
const T = 0.5, R = 4, BETA = 1, TEMP = 0.3, AVG = 0.01, SPEED = 0.05, BOUND = 10, DARK = 0.003;
const TARGETS = [0.02, 0.04, 0.06, 0.08], GAINS = [0.05, 0.1, 0.2, 0.4, 0.8], SEEDS = [5600001, 5600002]; // chosen beforehand
const COUPLINGS = ['inhibitory', 'excitatory'], SIGNALS = ['signed', 'unsigned'];
const FLOOD = [3000, 3200], END = 5000, READ = 10;
const gates = W.nestedBundles(makeRandom(4200001)).gates;
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const quarterOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 4));
const quarterOfModule = BLOCKS.map((cells) => quarterOfCell[cells[0]]);
const cellsOfQuarter = [0, 1, 2, 3].map((k) => [...Array(N).keys()].filter((c) => quarterOfCell[c] === k));
const sourcesOf = BLOCKS.map((cells) => gates[cells[0]].slice(1).map((g) => W.blockOf(g[0], 1))); // modules each module listens to
const mxy = (b) => [b % 16, Math.floor(b / 16)];
const gridNeighbours = BLOCKS.map((_, b) => { const [x, y] = mxy(b); return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => ((y + dy + 16) % 16) * 16 + ((x + dx + 16) % 16)); });
const md2 = (a, b) => { const [ax, ay] = mxy(a), [bx, by] = mxy(b); const dx = Math.min(Math.abs(ax - bx), 16 - Math.abs(ax - bx)), dy = Math.min(Math.abs(ay - by), 16 - Math.abs(ay - by)); return dx * dx + dy * dy; };
// linked pairs (source, receiver), and for each an unlinked partner of the receiver at the same module distance (fixed draw)
const linked = []; BLOCKS.forEach((_, b) => sourcesOf[b].forEach((a) => linked.push([a, b])));
const linkSet = new Set(linked.map(([a, b]) => `${a},${b}`).concat(linked.map(([a, b]) => `${b},${a}`)));
const pr = makeRandom(5610001);
const unlinked = linked.map(([a, b]) => { const d = md2(a, b), cands = [...Array(M).keys()].filter((x) => x !== b && md2(x, b) === d && !linkSet.has(`${x},${b}`)); return cands.length ? [cands[pr.below(cands.length)], b] : null; }).filter(Boolean);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : null; };

function run(coupling, signal, gain, seed) {
  const sub = W.buildGates(gates), random = makeRandom(seed), sign = coupling === 'inhibitory' ? 1 : -1;
  const target = Float64Array.from({ length: N }, (_, c) => TARGETS[quarterOfCell[c]]);
  const avg = new Float64Array(N), offset = new Float64Array(N), eff = new Float64Array(N);
  const D = new Float64Array(M), mod = new Float64Array(M);
  sub.clear();
  const moduleSeries = BLOCKS.map(() => []), quarterSeries = [0, 1, 2, 3].map(() => []), quarterS = [0, 1, 2, 3].map(() => []);
  for (let s = 1; s <= END; s++) { // fixed number of sweeps
    if (s === FLOOD[0] + 1) for (const c of cellsOfQuarter[0]) { sub.set(c, 1); sub.held[c] = 1; }
    if (s === FLOOD[1] + 1) sub.held.fill(0);
    for (let b = 0; b < M; b++) { let a = 0; for (const c of BLOCKS[b]) a += avg[c]; D[b] = 100 * (a / 16 - TARGETS[quarterOfModule[b]]); }
    for (let b = 0; b < M; b++) { let m = 0; for (const a of sourcesOf[b]) m += signal === 'signed' ? D[a] : Math.abs(D[a]); mod[b] = sign * gain * m; }
    for (let b = 0; b < M; b++) for (const c of BLOCKS[b]) eff[c] = offset[c] + mod[b];
    sub.offset.set(eff);
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c]))); }
    if (s % READ === 0 && s > 2000 && s <= 3000) {
      for (let b = 0; b < M; b++) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; moduleSeries[b].push(n / 16); }
      for (let k = 0; k < 4; k++) { quarterSeries[k].push(mean(cellsOfQuarter[k].map((c) => sub.on[c]))); quarterS[k].push(100 * (mean(cellsOfQuarter[k].map((c) => avg[c])) - TARGETS[k])); }
    }
  }
  const modMean = moduleSeries.map(mean);
  const tgt = (b) => TARGETS[quarterOfModule[b]];
  const dark = modMean.filter((v) => v < DARK).length / M, busy = modMean.filter((v, b) => v > 2 * tgt(b)).length / M, near = modMean.filter((v, b) => v >= tgt(b) / 2 && v <= 2 * tgt(b)).length / M;
  const patch = corr(modMean, modMean.map((_, b) => mean(gridNeighbours[b].map((n) => modMean[n]))));
  const lc = linked.map(([a, b]) => corr(moduleSeries[a], moduleSeries[b])).filter((v) => v !== null);
  const uc = unlinked.map(([a, b]) => corr(moduleSeries[a], moduleSeries[b])).filter((v) => v !== null);
  const share = quarterSeries.map(mean), qdark = share.map((v) => v < DARK);
  const qcorr = [[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, b]) => corr(quarterSeries[a], quarterSeries[b]));
  const spreadS = quarterS.map(sd);
  const label = qdark.every(Boolean) ? 'dark' : share.every((v) => v > 0.5) ? 'flooded' : share.some((v, k) => v > 3 * TARGETS[k] && share.every((w, j) => j === k || qdark[j])) ? 'winner' : share.every((v, k) => v >= TARGETS[k] / 2 && v <= TARGETS[k] * 2) ? 'near set points' : 'other';
  const energy = mean([0, 1, 2, 3].map((k) => 0)) + quarterS.reduce((a, xs) => a + mean(xs.map(Math.abs)), 0);
  const withinSpread = [0, 1, 2, 3].map((k) => sd(modMean.filter((_, b) => quarterOfModule[b] === k)));
  return { coupling, signal, gain, seed, label, energy, share, dark, busy, near, patch, linkedCorr: mean(lc), unlinkedCorr: mean(uc), nLinked: lc.length, nUnlinked: uc.length, qcorr, spreadS, withinSpread };
}

const all = [];
for (const seed of SEEDS) { all.push(['none', 'signed', 0, seed]); for (const c of COUPLINGS) for (const s of SIGNALS) for (const g of GAINS) all.push([c, s, g, seed]); }
const PART = process.env.PART || 'a', mine = all.filter((_, i) => (PART === 'a' ? i % 2 === 0 : i % 2 === 1));
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const f = (xs, d = 2) => xs.map((v) => (v === null ? '–' : v.toFixed(d))).join(' ');
const started = Date.now();
say(`C293 · local modulation (runs ${PART}) · each module's discomfort (its cells' mean running average − target, × 100) sent along its own bundles to the modules it reaches; receivers' thresholds shifted by gain × the sum of their sources' signals (inhibitory raises, excitatory lowers); quarters' targets ${TARGETS.join(', ')}; all bundles; self-balancing; temperature ${TEMP}; flood quarter 0 ${FLOOD.join('–')}; to ${END}; readings over sweeps 2,000 to 3,000; linked pairs ${linked.length}, distance-matched unlinked ${unlinked.length}`);
for (const [c, s, g, seed] of mine) {
  const r = run(c === 'none' ? 'inhibitory' : c, s, g, seed);
  if (c === 'none') r.coupling = 'none';
  results.push(r);
  say(`${r.coupling.padEnd(10)} ${r.signal.padEnd(8)} gain ${String(g).padEnd(4)} seed ${seed % 10}: ${r.label.padEnd(15)} energy ${r.energy.toFixed(1).padStart(6)} | quarter shares ${f(r.share, 3)} | modules dark ${(100 * r.dark).toFixed(0)}% near ${(100 * r.near).toFixed(0)}% busy ${(100 * r.busy).toFixed(0)}% | patchiness ${r.patch === null ? '–' : r.patch.toFixed(2)} | linked vs unlinked corr ${r.linkedCorr.toFixed(2)} / ${r.unlinkedCorr.toFixed(2)} | spread within quarters ${f(r.withinSpread, 3)} | quarter corr ${f(r.qcorr)}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${PART}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${PART}.json`), JSON.stringify(results, null, 1));

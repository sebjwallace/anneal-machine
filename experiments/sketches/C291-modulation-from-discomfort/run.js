// C291 · Modulation from discomfort. See hypothesis.md (written before this ran).
// Two halves of the runs, side by side: PART=a node run.js ; PART=b node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W;
const T = 0.5, R = 4, BETA = 1, TEMP = 0.3, AVG = 0.01, SPEED = 0.05, BOUND = 10;
const TARGETS = [0.02, 0.04, 0.06, 0.08], GAINS = [0.25, 0.5, 1, 2], COUPLINGS = ['inhibitory', 'excitatory', 'mixed'], SIGNALS = ['signed', 'unsigned']; // chosen beforehand
const SETTLE = 3000, FLOOD = [3000, 3200], SILENCE = [5200, 5400], END = 7000, READ = 10;
const gates = W.nestedBundles(makeRandom(4200001)).gates;
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const regionOf = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 4)); // the four 32 × 32 quarters
const cellsOf = [0, 1, 2, 3].map((k) => [...Array(N).keys()].filter((c) => regionOf[c] === k));
// coupling[j][k]: +1 a signal from j raises k's thresholds (inhibitory), −1 lowers them (excitatory), 0 none
function couplingOf(kind) {
  return [0, 1, 2, 3].map((j) => [0, 1, 2, 3].map((k) => {
    if (j === k) return 0;
    if (kind === 'inhibitory') return 1;
    if (kind === 'excitatory') return -1;
    return k === (j + 1) % 4 ? -1 : k === (j + 2) % 4 ? 1 : 0; // mixed: excite the next, inhibit the one after
  }));
}
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : null; };

function run(coupling, signal, gain) {
  const sub = W.buildGates(gates), random = makeRandom(5500001), C = couplingOf(coupling);
  const target = Float64Array.from({ length: N }, (_, c) => TARGETS[regionOf[c]]);
  const avg = new Float64Array(N), offset = new Float64Array(N), eff = new Float64Array(N);
  sub.clear();
  const S = [0, 0, 0, 0], rec = []; // readings: { s, share[4], S[4], energy }
  for (let s = 1; s <= END; s++) { // fixed number of sweeps
    if (s === FLOOD[0] + 1) { for (const c of cellsOf[0]) { sub.set(c, 1); sub.held[c] = 1; } }
    if (s === FLOOD[1] + 1 || s === SILENCE[1] + 1) sub.held.fill(0);
    if (s === SILENCE[0] + 1) { for (const c of cellsOf[0]) { sub.set(c, 0); sub.held[c] = 1; } }
    // each region's discomfort (percentage points) and the modulation it sends
    for (let k = 0; k < 4; k++) S[k] = 100 * (mean(cellsOf[k].map((c) => avg[c])) - TARGETS[k]);
    const sent = S.map((v) => (signal === 'signed' ? v : Math.abs(v)));
    const mod = [0, 1, 2, 3].map((k) => gain * [0, 1, 2, 3].reduce((m, j) => m + C[j][k] * sent[j], 0));
    for (let c = 0; c < N; c++) eff[c] = offset[c] + mod[regionOf[c]];
    sub.offset.set(eff);
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c]))); }
    if (s % READ === 0) {
      const share = cellsOf.map((cs) => mean(cs.map((c) => sub.on[c])));
      const Sn = [0, 1, 2, 3].map((k) => 100 * (mean(cellsOf[k].map((c) => avg[c])) - TARGETS[k]));
      rec.push({ s, share, S: Sn, energy: Sn.reduce((a, v) => a + Math.abs(v), 0), mod: [...mod] });
    }
  }
  const win = (a, b) => rec.filter((r) => r.s > a && r.s <= b);
  const settled = win(2000, 3000), last = win(6000, 7000);
  const eSettled = mean(settled.map((r) => r.energy)), eLast = mean(last.map((r) => r.energy));
  const signChanges = [0, 1, 2, 3].map((k) => settled.reduce((n, r, i) => n + (i && Math.sign(r.S[k]) !== Math.sign(settled[i - 1].S[k]) ? 1 : 0), 0));
  const spread = [0, 1, 2, 3].map((k) => sd(settled.map((r) => r.S[k])));
  const meanS = [0, 1, 2, 3].map((k) => mean(settled.map((r) => r.S[k])));
  const share = [0, 1, 2, 3].map((k) => mean(settled.map((r) => r.share[k])));
  const corrs = [[0, 1], [0, 2], [1, 3], [2, 3]].map(([a, b]) => corr(settled.map((r) => r.share[a]), settled.map((r) => r.share[b])));
  const response = (a, b) => [1, 2, 3].map((k) => Math.max(...win(a, b).map((r) => Math.abs(r.S[k]))));
  const recovery = (from, cap) => { const r = win(from, cap).find((x) => x.energy <= 1.5 * eSettled); return r ? r.s - from : null; };
  const baseline = [1, 2, 3].map((k) => Math.max(...settled.map((r) => Math.abs(r.S[k]))));
  return { coupling, signal, gain, eSettled, eLast, meanS, spread, signChanges, share, corrs, baseline,
    flood: { response: response(FLOOD[0], FLOOD[1] + 400), peak0: Math.max(...win(FLOOD[0], FLOOD[1] + 400).map((r) => Math.abs(r.S[0]))), recovery: recovery(FLOOD[1], SILENCE[0]) },
    silence: { response: response(SILENCE[0], SILENCE[1] + 400), recovery: recovery(SILENCE[1], END) },
    trace: rec.filter((r) => r.s % 100 === 0).map((r) => ({ s: r.s, energy: +r.energy.toFixed(2), S: r.S.map((v) => +v.toFixed(2)), share: r.share.map((v) => +v.toFixed(3)) })) };
}

const all = [['none', 'signed', 0]];
for (const coupling of COUPLINGS) for (const signal of SIGNALS) for (const gain of GAINS) all.push([coupling, signal, gain]);
const PART = process.env.PART || 'a', mine = all.filter((_, i) => (PART === 'a' ? i % 2 === 0 : i % 2 === 1));
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const f = (xs, d = 2) => xs.map((v) => (v === null ? '–' : v.toFixed(d))).join(' ');
const started = Date.now();
say(`C291 · modulation from discomfort (runs ${PART}) · four quarters with targets ${TARGETS.join(', ')}; a region's discomfort S = (mean of its cells' running averages − its target) × 100, sent signed or unsigned; each cell's threshold shifted by gain × the sum over other regions of coupling × signal; all bundles, self-balancing, temperature ${TEMP}; settle ${SETTLE}, flood region 0 ${FLOOD.join('–')}, silence region 0 ${SILENCE.join('–')}, to ${END}`);
for (const [coupling, signal, gain] of mine) {
  const r = run(coupling === 'none' ? 'inhibitory' : coupling, signal, gain);
  if (coupling === 'none') r.coupling = 'none';
  results.push(r);
  say();
  say(`${r.coupling} · ${r.signal} · gain ${gain}: energy settled ${r.eSettled.toFixed(2)} · last 1,000 ${r.eLast.toFixed(2)} | share on by region ${f(r.share, 3)} (targets ${TARGETS.join(' ')}) · mean S ${f(r.meanS)} · spread of S ${f(r.spread)} · sign changes ${r.signChanges.join(' ')}`);
  say(`  correlations (0-1, 0-2, 1-3, 2-3) ${f(r.corrs)} · flood: region 0 peak |S| ${r.flood.peak0.toFixed(1)}, others' peak |S| ${f(r.flood.response, 1)} (settled ${f(r.baseline, 1)}), recovery ${r.flood.recovery ?? 'none'} sweeps · silence: others' peak |S| ${f(r.silence.response, 1)}, recovery ${r.silence.recovery ?? 'none'} sweeps`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${PART}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${PART}.json`), JSON.stringify(results, null, 1));

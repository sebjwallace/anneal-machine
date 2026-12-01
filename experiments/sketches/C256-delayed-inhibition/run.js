// C256 · Delayed inhibition. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, R = 6, SWEEPS = 600, SKIP = 100, TRIALS = 10, P = 60;
const out = [], results = { A: [], B: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const gap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };

function autocorrPeak(x, maxLag = 200) {
  const m = mean(x), v = x.reduce((a, b) => a + (b - m) ** 2, 0);
  if (!v) return { lag: null, height: 0 };
  const r = []; for (let lag = 0; lag <= maxLag; lag++) { let s = 0; for (let i = 0; i + lag < x.length; i++) s += (x[i] - m) * (x[i + lag] - m); r.push(s / v); }
  let i = 1; while (i < r.length && r[i] > 0) i++;
  if (i >= r.length) return { lag: null, height: 0 };
  let best = i; for (let j = i; j < r.length; j++) if (r[j] > r[best]) best = j;
  return r[best] > 0 ? { lag: best, height: r[best] } : { lag: null, height: 0 };
}

const build = makeRandom(2200000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const sets = memories.map((m) => new Set(m));
const touches = (a, b) => memories[a].some((c) => sets[b].has(c));
const sub = buildSheet(memories, R);
const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
sub.setNeighbours(neighbours);
const corner = (i, random) => { const m = memories[i], a = m[random.below(SIZE)]; return [...m].sort((p, q) => distance(p, a) - distance(q, a)); };

say(`C256 · delayed inhibition · ${M} local memories of ${SIZE} cells; gates within r ${R} (t 0.5); temperature 0.25; no tiring; inhibition: each cell loses β × a level that follows the number of active cells within r (all of them) with lag τ; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials`);
const started = Date.now();

// ── Part A ──
say();
say(`Part A · one memory, corner third held · on: share of free cells on · period and rhythm: first autocorrelation peak (lag, height) · spill (memory-sizes)`);
say(`   β    | τ | on   | period | rhythm | spill`);
const SETTINGS = [{ beta: 0, tau: 1 }, ...[0.25, 0.5, 1].flatMap((beta) => [1, 2, 4, 8].map((tau) => ({ beta, tau })))];
let bestSetting = null, bestHeight = -1;
for (const st of SETTINGS) {
  const random = makeRandom(2210000); // the same trials for every setting
  const acc = { on: 0, lags: [], height: 0, spill: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const i = random.below(M), byD = corner(i, random), cue = byD.slice(0, 16), free = byD.slice(16), inM = sets[i];
    sub.clear(); sub.hold(cue);
    const series = []; let spill = 0;
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, delayed: st.beta ? { beta: st.beta, tau: st.tau } : null });
      if (s < SKIP) continue;
      series.push(mean(free.map((c) => sub.on[c])));
      let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inM.has(c)) o++;
      spill += o / SIZE / (SWEEPS - SKIP);
    }
    const pk = autocorrPeak(series);
    acc.on += mean(series) / TRIALS; if (pk.lag !== null) acc.lags.push(pk.lag); acc.height += pk.height / TRIALS; acc.spill += spill / TRIALS;
  }
  const e = { ...st, on: acc.on, period: acc.lags.length ? mean(acc.lags) : null, rhythm: acc.height, spill: acc.spill, withPeriod: acc.lags.length };
  results.A.push(e);
  if (st.beta && e.rhythm > bestHeight) { bestHeight = e.rhythm; bestSetting = st; }
  say(`  ${st.beta ? String(st.beta).padStart(5) : ' none'} | ${st.beta ? st.tau : '–'} | ${pct(e.on)} | ${e.period === null ? '     –' : e.period.toFixed(1).padStart(6)} | ${e.rhythm.toFixed(2).padStart(6)} | ${e.spill.toFixed(2)}`);
}

// ── Part B ──
say();
say(`Part B · four memories sharing no cells, corners held, at β ${bestSetting.beta}, τ ${bestSetting.tau} (Part A's strongest rhythm, by the rule fixed before running), with and without the slow wave (bias 1 × sin(2π × sweep / ${P}))`);
say(`each memory: on · period · rhythm · locking to the slow wave (0 to 1) · gap between locked memories' points (share of a cycle; locked ≥ 0.3) · nesting: largest of six slow-phase bins' average swing over the average of all six (1 = no nesting)`);
for (const wave of [false, true]) {
  const random = makeRandom(2220000);
  const acc = { on: [], lags: [], heights: [], locking: [], gaps: [], nesting: [] };
  for (let t = 0; t < TRIALS; t++) {
    const four = [];
    for (let guard = 0; guard < 10000 && four.length < 4; guard++) { const c = random.below(M); if (!four.includes(c) && four.every((d) => !touches(c, d))) four.push(c); } // iteration limit
    const lists = four.map((i) => corner(i, random));
    sub.clear(); sub.hold(lists.flatMap((l) => l.slice(0, 16)));
    const frees = lists.map((l) => l.slice(16)), series = frees.map(() => []), phases = [];
    for (let s = 0; s < SWEEPS; s++) {
      const phase = (s % P) / P;
      sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, delayed: { beta: bestSetting.beta, tau: bestSetting.tau }, bias: wave ? Math.sin(2 * Math.PI * phase) : 0 });
      if (s < SKIP) continue;
      frees.forEach((f, k) => series[k].push(mean(f.map((c) => sub.on[c]))));
      phases.push(phase);
    }
    const points = [];
    series.forEach((x) => {
      const pk = autocorrPeak(x);
      acc.on.push(mean(x)); if (pk.lag !== null) acc.lags.push(pk.lag); acc.heights.push(pk.height);
      let re = 0, im = 0, w = 0; x.forEach((a, k) => { re += a * Math.cos(2 * Math.PI * phases[k]); im += a * Math.sin(2 * Math.PI * phases[k]); w += a; });
      const L = w ? Math.hypot(re, im) / w : 0; acc.locking.push(L);
      if (L >= 0.3) points.push(((Math.atan2(im, re) / (2 * Math.PI)) + 1) % 1);
      // nesting: the fast swing (|change from one sweep to the next|), averaged in six bins of the slow phase
      const bins = Array.from({ length: 6 }, () => []);
      for (let k = 1; k < x.length; k++) bins[Math.floor(phases[k] * 6) % 6].push(Math.abs(x[k] - x[k - 1]));
      const means = bins.map(mean), all = mean(means);
      if (all > 0) acc.nesting.push(Math.max(...means) / all);
    });
    for (let a = 0; a < points.length; a++) for (let b = a + 1; b < points.length; b++) acc.gaps.push(gap(points[a], points[b]));
  }
  const e = { wave, on: mean(acc.on), period: acc.lags.length ? mean(acc.lags) : null, rhythm: mean(acc.heights), locking: mean(acc.locking), gap: acc.gaps.length ? mean(acc.gaps) : null, nGaps: acc.gaps.length, nesting: mean(acc.nesting) };
  results.B.push(e);
  say(`  ${wave ? 'with the slow wave   ' : 'without the slow wave'} | on ${pct(e.on)} · period ${e.period === null ? '–' : e.period.toFixed(1)} · rhythm ${e.rhythm.toFixed(2)} · locking ${e.locking.toFixed(2)} · gap ${e.gap === null ? '–' : e.gap.toFixed(2) + ` (${e.nGaps} pairs)`} · nesting ${e.nesting.toFixed(2)}`);
}
// ── Check added after the first run (disclosed): no fast rhythm appeared; β 0.5 and above silenced the memory. The held
// corner is always on and counts towards every nearby cell's inhibition, so it pins inhibition at a fixed level that
// the free cells can't escape. The check repeats Part A with held cells left out of the inhibition count (only free
// activity drives it), so the loop between activity and inhibition is all there is.
say();
say(`check (added after the first run) · Part A with held cells left out of the inhibition count`);
say(`   β    | τ | on   | period | rhythm | spill`);
for (const st of SETTINGS.filter((x) => x.beta)) {
  const random = makeRandom(2210000);
  const acc = { on: 0, lags: [], height: 0, spill: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const i = random.below(M), byD = corner(i, random), cue = byD.slice(0, 16), free = byD.slice(16), inM = sets[i];
    sub.clear(); sub.hold(cue);
    const exclude = new Int32Array(sub.size); for (const c of cue) for (const x of neighbours[c]) exclude[x]++;
    const series = []; let spill = 0;
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, delayed: { beta: st.beta, tau: st.tau, exclude } });
      if (s < SKIP) continue;
      series.push(mean(free.map((c) => sub.on[c])));
      let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inM.has(c)) o++;
      spill += o / SIZE / (SWEEPS - SKIP);
    }
    const pk = autocorrPeak(series);
    acc.on += mean(series) / TRIALS; if (pk.lag !== null) acc.lags.push(pk.lag); acc.height += pk.height / TRIALS; acc.spill += spill / TRIALS;
  }
  const e = { check: true, ...st, on: acc.on, period: acc.lags.length ? mean(acc.lags) : null, rhythm: acc.height, spill: acc.spill };
  results.A.push(e);
  say(`  ${String(st.beta).padStart(5)} | ${st.tau} | ${pct(e.on)} | ${e.period === null ? '     –' : e.period.toFixed(1).padStart(6)} | ${e.rhythm.toFixed(2).padStart(6)} | ${e.spill.toFixed(2)}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

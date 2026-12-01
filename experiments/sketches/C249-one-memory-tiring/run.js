// C249 · One memory, tiring. See hypothesis.md.
// node run.js
// START=scattered node run.js → the check added after the first run: cells start with random tiredness
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { Substrate } = require('./lab/substrate.js');
const { GatedSubstrate } = require('./lab/gated.js');

const PLACES = 6, S = 16, HELD_PLACES = 3, SWEEPS = 1000, SKIP = 200, TRIALS = 10, RECOVERY = 0.95;
const RATES = [0, 0.5, 1, 2, 4];
const T = 0.1 * S;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

function build(kind) {
  const sub = kind === 'pooled' ? new Substrate() : new GatedSubstrate();
  const cells = [];
  for (let p = 0; p < PLACES; p++) cells.push(...sub.columnCells[sub.addColumn(sub.addPlace(), S)]);
  sub.seal();
  if (kind === 'pooled') sub.bondAll(cells);
  else for (const owner of cells) sub.addGate(owner, cells);
  return { sub, cells };
}

// autocorrelation of a series at each lag up to maxLag
function autocorrelation(x, maxLag) {
  const n = x.length, mean = x.reduce((a, b) => a + b, 0) / n;
  const v = x.reduce((a, b) => a + (b - mean) ** 2, 0);
  if (v === 0) return new Array(maxLag + 1).fill(0);
  const r = [];
  for (let lag = 0; lag <= maxLag; lag++) { let s = 0; for (let i = 0; i + lag < n; i++) s += (x[i] - mean) * (x[i + lag] - mean); r.push(s / v); }
  return r;
}
// the first peak after the autocorrelation first drops below zero
function firstPeak(r) {
  let i = 1;
  while (i < r.length && r[i] > 0) i++;
  if (i >= r.length) return { lag: null, height: 0 };
  let best = i;
  for (let j = i; j < r.length; j++) if (r[j] > r[best]) best = j;
  return r[best] > 0 ? { lag: best, height: r[best] } : { lag: null, height: 0 };
}

say(`C249 · one memory, tiring · one memory of ${PLACES} places × ${S} cells, ${HELD_PLACES} places held, the other ${(PLACES - HELD_PLACES) * S} cells free; pooled (θ ${1.5 * S}) or gated (t 0.5); temperature ${T}; tiring: +rate while on, ×${RECOVERY} while off; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials`);
say(`on: share of free cells on · period and rhythm: first peak of the autocorrelation of the share on (lag, height) · together: synchrony (1 = all switch together, about ${(1 / Math.sqrt((PLACES - HELD_PLACES) * S)).toFixed(2)} = independent) · all / none: share of sweeps with 90%+ / 10%− of free cells on`);
const started = Date.now();
for (const kind of ['pooled', 'gated']) {
  say();
  say(`${kind}:`);
  say(`   rate | on   | period | rhythm | together | all on | none on`);
  for (const rate of RATES) {
    const acc = { on: 0, lags: [], height: 0, sync: 0, all: 0, none: 0 };
    let example = null;
    for (let t = 0; t < TRIALS; t++) {
      const random = makeRandom(1100000 + 1000 * t + Math.round(rate * 10));
      const { sub, cells } = build(kind);
      const held = cells.slice(0, HELD_PLACES * S), free = cells.slice(HELD_PLACES * S);
      sub.hold(held);
      // check added after the first run (disclosed): START=scattered gives each free cell a random tiredness at the start
      // (0 to 2 × the held support), so the cells begin out of step; does the memory pull itself into step?
      if (process.env.START === 'scattered') for (const c of free) sub.tired[c] = random.next() * 2 * HELD_PLACES * S;
      const dyn = kind === 'pooled'
        ? { theta: 1.5 * S, beta: 0, temperature: T, exclusion: 'byCell', tiring: rate ? { rate, recovery: RECOVERY } : null }
        : { t: 0.5, beta: 0, temperature: T, exclusion: 'byCell', tiring: rate ? { rate, recovery: RECOVERY } : null };
      const share = [], traces = free.map(() => []);
      for (let s = 0; s < SWEEPS; s++) {
        sub.sweep(random, dyn);
        if (s < SKIP) continue;
        let on = 0;
        free.forEach((c, i) => { on += sub.on[c]; traces[i].push(sub.on[c]); });
        share.push(on / free.length);
      }
      const n = share.length, mean = share.reduce((a, b) => a + b, 0) / n;
      const varMean = share.reduce((a, b) => a + (b - mean) ** 2, 0) / n;
      const varCells = traces.reduce((a, tr) => { const m = tr.reduce((x, y) => x + y, 0) / n; return a + tr.reduce((x, y) => x + (y - m) ** 2, 0) / n; }, 0) / traces.length;
      const peak = firstPeak(autocorrelation(share, 400));
      acc.on += mean / TRIALS;
      if (peak.lag !== null) acc.lags.push(peak.lag);
      acc.height += peak.height / TRIALS;
      acc.sync += (varCells > 0 ? Math.sqrt(varMean / varCells) : 0) / TRIALS;
      acc.all += share.filter((v) => v >= 0.9).length / n / TRIALS;
      acc.none += share.filter((v) => v <= 0.1).length / n / TRIALS;
      if (t === 0) example = share.slice(0, 300);
    }
    const period = acc.lags.length ? acc.lags.reduce((a, b) => a + b, 0) / acc.lags.length : null;
    results.push({ kind, rate, ...acc, period, example });
    say(`  ${String(rate).padStart(5)} | ${pct(acc.on)} | ${period === null ? '     –' : period.toFixed(0).padStart(6)} | ${acc.height.toFixed(2).padStart(6)} | ${acc.sync.toFixed(2).padStart(8)} | ${pct(acc.all)}   | ${pct(acc.none)}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
const suffix = process.env.START === 'scattered' ? '-scattered-start' : '';
fs.writeFileSync(path.join(__dirname, `out${suffix}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results${suffix}.json`), JSON.stringify(results));

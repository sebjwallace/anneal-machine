// C250 · Tiring, shared and spread. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { Substrate } = require('./lab/substrate.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { distance, makeMemory, buildSheet } = require('./sheet.js');

const SWEEPS = 1000, SKIP = 200, TRIALS = 10, RECOVERY = 0.95;
const out = [], results = { A: [], B: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => x.reduce((a, b) => a + b, 0) / x.length;

function crossCorrelation(x, y, maxLag) { // r[lag] for y shifted by lag (positive: y follows x)
  const mx = mean(x), my = mean(y);
  const sx = Math.sqrt(x.reduce((a, b) => a + (b - mx) ** 2, 0)), sy = Math.sqrt(y.reduce((a, b) => a + (b - my) ** 2, 0));
  const r = new Map();
  for (let lag = -maxLag; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = 0; i < x.length; i++) { const j = i + lag; if (j >= 0 && j < y.length) s += (x[i] - mx) * (y[j] - my); }
    r.set(lag, sx && sy ? s / (sx * sy) : 0);
  }
  return r;
}
function firstPeak(x, maxLag) {
  const r = [...crossCorrelation(x, x, maxLag)].filter(([l]) => l >= 0).map(([, v]) => v);
  let i = 1; while (i < r.length && r[i] > 0) i++;
  if (i >= r.length) return { lag: null, height: 0 };
  let best = i; for (let j = i; j < r.length; j++) if (r[j] > r[best]) best = j;
  return r[best] > 0 ? { lag: best, height: r[best] } : { lag: null, height: 0 };
}
function synchrony(traces) {
  const n = traces[0].length, pop = Array.from({ length: n }, (_, t) => mean(traces.map((tr) => tr[t])));
  const v = (x) => { const m = mean(x); return mean(x.map((a) => (a - m) ** 2)); };
  const vc = mean(traces.map(v));
  return vc > 0 ? Math.sqrt(v(pop) / vc) : 0;
}

// ── Part A: one memory on the sheet, tiring ──
function partA() {
  say(`Part A · one memory spread over a sheet · 100 local memories of 48 cells; one memory's corner third held; gates within r (t 0.5); temperature 0.25; no cap; tiring +rate while on, ×${RECOVERY} off; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials`);
  say(`on: share of the memory's free cells on · period, rhythm: first autocorrelation peak · together: synchrony (about 0.18 independent) · wave: lag at which the far half best matches the near half (+: far follows), and that match · spill: cells on outside the memory (memory-sizes), averaged`);
  say();
  say(`   r | rate | on   | period | rhythm | together | wave: lag · match | spill`);
  const build = makeRandom(1200000);
  const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build));
  for (const r of [4, 6, 8, 16]) {
    const sub = buildSheet(memories, r);
    for (const rate of [0.25, 0.5]) {
      const acc = { on: 0, lags: [], height: 0, sync: 0, waveLag: 0, waveMatch: 0, spill: 0 };
      for (let t = 0; t < TRIALS; t++) {
        const random = makeRandom(1210000 + 1000 * t + 10 * r + rate * 4);
        const memory = memories[random.below(memories.length)], anchor = memory[random.below(48)];
        const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
        const cue = byDistance.slice(0, 16), free = byDistance.slice(16), near = free.slice(0, 16), far = free.slice(16);
        const inMemory = new Set(memory);
        sub.clear(); sub.hold(cue);
        const dyn = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell', tiring: { rate, recovery: RECOVERY } };
        const share = [], nearS = [], farS = [], traces = free.map(() => []); let spill = 0;
        for (let s = 0; s < SWEEPS; s++) {
          sub.sweep(random, dyn);
          if (s < SKIP) continue;
          share.push(mean(free.map((c) => sub.on[c]))); nearS.push(mean(near.map((c) => sub.on[c]))); farS.push(mean(far.map((c) => sub.on[c])));
          free.forEach((c, i) => traces[i].push(sub.on[c]));
          let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inMemory.has(c)) o++;
          spill += o / 48 / (SWEEPS - SKIP);
        }
        const peak = firstPeak(share, 300);
        const cc = crossCorrelation(nearS, farS, 60); let bestLag = 0, best = -2; for (const [l, v] of cc) if (v > best) { best = v; bestLag = l; }
        acc.on += mean(share) / TRIALS; if (peak.lag !== null) acc.lags.push(peak.lag); acc.height += peak.height / TRIALS;
        acc.sync += synchrony(traces) / TRIALS; acc.waveLag += bestLag / TRIALS; acc.waveMatch += best / TRIALS; acc.spill += spill / TRIALS;
      }
      const period = acc.lags.length ? mean(acc.lags) : null;
      results.A.push({ r, rate, ...acc, period });
      say(`  ${String(r).padStart(2)} | ${String(rate).padStart(4)} | ${pct(acc.on)} | ${period === null ? '     –' : period.toFixed(0).padStart(6)} | ${acc.height.toFixed(2).padStart(6)} | ${acc.sync.toFixed(2).padStart(8)} | ${acc.waveLag.toFixed(1).padStart(5)} · ${acc.waveMatch.toFixed(2)}   | ${acc.spill.toFixed(2)}`);
    }
  }
}

// ── Part B: two memories, sharing cells or rivals ──
function partB() {
  const PLACES = 6, S = 16, HELD = 3;
  say();
  say(`Part B · two memories cued together, each ${PLACES} places × ${S} cells, half held; free cells start at random tiredness; tiring 1, ×${RECOVERY}; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials`);
  say(`correlation of the two memories' activity at lag 0 (+1 in step, −1 opposite) · strongest cross-correlation: lag and value · both / one / neither on (half or more of a memory's free cells counts as on)`);
  const SETTINGS = [
    ...[0, 1 / 8, 1 / 4, 1 / 2].map((f) => ({ name: `sharing ${f === 0 ? '0' : f === 0.125 ? '1/8' : f === 0.25 ? '1/4' : '1/2'}`, share: f, rival: false })),
    { name: 'rivals, β 1', share: 0, rival: true, beta: 1 },
    { name: 'rivals, β 3', share: 0, rival: true, beta: 3 },
  ];
  for (const kind of ['pooled', 'gated']) {
    say();
    say(`  ${kind}:`);
    say(`    setting        | each on   | correlation | strongest: lag · value | both / one / neither`);
    for (const setting of SETTINGS) {
      const acc = { onX: 0, onY: 0, corr: 0, lag: 0, val: 0, both: 0, one: 0, neither: 0 };
      for (let t = 0; t < TRIALS; t++) {
        const random = makeRandom(1300000 + 1000 * t + SETTINGS.indexOf(setting) + (kind === 'gated' ? 500 : 0));
        const sub = kind === 'pooled' ? new Substrate() : new GatedSubstrate();
        // each place has two columns (symbols A and B) of 2S cells
        const cols = [];
        for (let p = 0; p < PLACES; p++) { const place = sub.addPlace(); cols.push([sub.addColumn(place, 2 * S), sub.addColumn(place, 2 * S)]); }
        sub.seal();
        const X = [], Y = [];
        for (let p = 0; p < PLACES; p++) {
          const a = sub.columnCells[cols[p][0]], b = sub.columnCells[cols[p][1]];
          if (p < HELD) { X.push(a.slice(0, S)); Y.push(a.slice(S, 2 * S)); continue; } // held places: the same symbol, own cells
          if (setting.rival) { X.push(a.slice(0, S)); Y.push(b.slice(0, S)); continue; } // rivals: different symbols
          const shared = Math.round(setting.share * S); // sharing: the same symbol, `shared` cells in common
          X.push(a.slice(0, S)); Y.push([...a.slice(0, shared), ...a.slice(S, 2 * S - shared)]);
        }
        for (const mem of [X, Y]) {
          const cells = mem.flat();
          if (kind === 'pooled') sub.bondAll(cells); else for (const o of cells) sub.addGate(o, cells);
        }
        sub.hold([...X.slice(0, HELD).flat(), ...Y.slice(0, HELD).flat()]);
        const freeX = X.slice(HELD).flat(), freeY = Y.slice(HELD).flat();
        for (const c of new Set([...freeX, ...freeY])) sub.tired[c] = random.next() * 2 * HELD * S;
        const dyn = kind === 'pooled'
          ? { theta: 1.5 * S, beta: setting.beta || 0, temperature: 0.1 * S, exclusion: 'byCell', tiring: { rate: 1, recovery: RECOVERY } }
          : { t: 0.5, beta: setting.beta || 0, temperature: 0.1 * S, exclusion: 'byCell', tiring: { rate: 1, recovery: RECOVERY } };
        const xs = [], ys = [];
        for (let s = 0; s < SWEEPS; s++) {
          sub.sweep(random, dyn);
          if (s < SKIP) continue;
          xs.push(mean(freeX.map((c) => sub.on[c]))); ys.push(mean(freeY.map((c) => sub.on[c])));
        }
        const cc = crossCorrelation(xs, ys, 150); let bl = 0, bv = -2; for (const [l, v] of cc) if (v > bv) { bv = v; bl = l; }
        acc.onX += mean(xs) / TRIALS; acc.onY += mean(ys) / TRIALS; acc.corr += cc.get(0) / TRIALS; acc.lag += Math.abs(bl) / TRIALS; acc.val += bv / TRIALS;
        xs.forEach((x, i) => { const a = x >= 0.5, b = ys[i] >= 0.5; if (a && b) acc.both++; else if (a || b) acc.one++; else acc.neither++; });
      }
      const n = TRIALS * (SWEEPS - SKIP);
      results.B.push({ kind, setting: setting.name, ...acc, both: acc.both / n, one: acc.one / n, neither: acc.neither / n });
      say(`    ${setting.name.padEnd(14)} | ${pct(acc.onX)} ${pct(acc.onY)} | ${acc.corr.toFixed(2).padStart(11)} | ${acc.lag.toFixed(0).padStart(5)} · ${acc.val.toFixed(2)}          | ${pct(acc.both / n)} / ${pct(acc.one / n)} / ${pct(acc.neither / n)}`);
    }
  }
}

say(`C250 · tiring, shared and spread`);
say();
const started = Date.now();
partA();
partB();
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

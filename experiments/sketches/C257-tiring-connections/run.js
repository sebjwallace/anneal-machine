// C257 · Tiring connections. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');

const S = 16, T = 0.1 * S, SWEEPS = 1000, SKIP = 200;
const out = [], results = { A: [], B: [], C: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

function autocorrPeak(x, maxLag = 400) {
  const m = mean(x), v = x.reduce((a, b) => a + (b - m) ** 2, 0);
  if (!v) return { lag: null, height: 0 };
  const r = []; for (let lag = 0; lag <= maxLag; lag++) { let s = 0; for (let i = 0; i + lag < x.length; i++) s += (x[i] - m) * (x[i + lag] - m); r.push(s / v); }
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
function crossCorrelation(x, y, maxLag) {
  const mx = mean(x), my = mean(y);
  const sx = Math.sqrt(x.reduce((a, b) => a + (b - mx) ** 2, 0)), sy = Math.sqrt(y.reduce((a, b) => a + (b - my) ** 2, 0));
  const r = new Map();
  for (let lag = -maxLag; lag <= maxLag; lag++) { let s = 0; for (let i = 0; i < x.length; i++) { const j = i + lag; if (j >= 0 && j < y.length) s += (x[i] - mx) * (y[j] - my); } r.set(lag, sx && sy ? s / (sx * sy) : 0); }
  return r;
}

say(`C257 · tiring connections · gates carry a factor: a used gate (owner on, gate open) depresses (loses rate of it) or facilitates (moves rate towards max); unused gates recover towards 1; gates t 0.5; temperature ${T}`);
const started = Date.now();

// ── Part A: one memory alone, depressing connections ──
say();
say(`Part A · one memory of 6 places × ${S} cells, 3 places held; depression, recovery 0.05; ${SWEEPS} sweeps, read after ${SKIP}; 10 trials (C249's cell tiring, gated, for comparison: rate 0.5 → on 65%, period 107, rhythm 0.82, together 0.99)`);
say(`  rate | on   | period | rhythm | together | all on / none on`);
for (const rate of [0, 0.02, 0.05, 0.1]) {
  const acc = { on: 0, lags: [], height: 0, sync: 0, all: 0, none: 0 };
  for (let t = 0; t < 10; t++) {
    const random = makeRandom(2300000 + 1000 * t + Math.round(rate * 1000));
    const sub = new GatedSubstrate(), cells = [];
    for (let p = 0; p < 6; p++) cells.push(...sub.columnCells[sub.addColumn(sub.addPlace(), S)]);
    sub.seal();
    for (const o of cells) sub.addGate(o, cells);
    const held = cells.slice(0, 3 * S), free = cells.slice(3 * S);
    sub.hold(held);
    const share = [], traces = free.map(() => []);
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: 0.5, beta: 0, temperature: T, connections: rate ? { mode: 'depress', rate, recovery: 0.05 } : null });
      if (s < SKIP) continue;
      let on = 0; free.forEach((c, i) => { on += sub.on[c]; traces[i].push(sub.on[c]); });
      share.push(on / free.length);
    }
    const pk = autocorrPeak(share);
    acc.on += mean(share) / 10; if (pk.lag !== null) acc.lags.push(pk.lag); acc.height += pk.height / 10; acc.sync += synchrony(traces) / 10;
    acc.all += share.filter((v) => v >= 0.9).length / share.length / 10; acc.none += share.filter((v) => v <= 0.1).length / share.length / 10;
  }
  const e = { rate, on: acc.on, period: acc.lags.length ? mean(acc.lags) : null, rhythm: acc.height, sync: acc.sync, all: acc.all, none: acc.none };
  results.A.push(e);
  say(`  ${String(rate).padStart(4)} | ${pct(e.on)} | ${e.period === null ? '     –' : e.period.toFixed(0).padStart(6)} | ${e.rhythm.toFixed(2).padStart(6)} | ${e.sync.toFixed(2).padStart(8)} | ${pct(e.all)} / ${pct(e.none)}`);
}

// ── Part B: two memories ──
say();
say(`Part B · two memories cued together (C250's layout, gated), depression 0.05, recovery 0.05, gates starting at random factors 0.3 to 1; 10 trials`);
say(`  setting        | each on   | correlation | strongest: lag · value | both / one / neither`);
for (const setting of [{ name: 'sharing 1/8', share: 2, rival: false }, { name: 'sharing none', share: 0, rival: false }, { name: 'rivals, β 3', share: 0, rival: true, beta: 3 }]) {
  const acc = { onX: 0, onY: 0, corr: 0, lag: 0, val: 0, both: 0, one: 0, neither: 0 };
  for (let t = 0; t < 10; t++) {
    const random = makeRandom(2310000 + 1000 * t + setting.share + (setting.rival ? 7 : 0));
    const sub = new GatedSubstrate(), cols = [];
    for (let p = 0; p < 6; p++) { const place = sub.addPlace(); cols.push([sub.addColumn(place, 2 * S), sub.addColumn(place, 2 * S)]); }
    sub.seal();
    const X = [], Y = [];
    for (let p = 0; p < 6; p++) {
      const a = sub.columnCells[cols[p][0]], b = sub.columnCells[cols[p][1]];
      if (p < 3) { X.push(a.slice(0, S)); Y.push(a.slice(S, 2 * S)); continue; }
      if (setting.rival) { X.push(a.slice(0, S)); Y.push(b.slice(0, S)); continue; }
      X.push(a.slice(0, S)); Y.push([...a.slice(0, setting.share), ...a.slice(S, 2 * S - setting.share)]);
    }
    for (const mem of [X, Y]) { const cells = mem.flat(); for (const o of cells) sub.addGate(o, cells); }
    for (let g = 0; g < sub.gateFactor.length; g++) sub.gateFactor[g] = 0.3 + 0.7 * random.next();
    sub.hold([...X.slice(0, 3).flat(), ...Y.slice(0, 3).flat()]);
    const freeX = X.slice(3).flat(), freeY = Y.slice(3).flat(), xs = [], ys = [];
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: 0.5, beta: setting.beta || 0, temperature: T, exclusion: 'byCell', connections: { mode: 'depress', rate: 0.05, recovery: 0.05 } });
      if (s < SKIP) continue;
      xs.push(mean(freeX.map((c) => sub.on[c]))); ys.push(mean(freeY.map((c) => sub.on[c])));
    }
    const cc = crossCorrelation(xs, ys, 150); let bl = 0, bv = -2; for (const [l, v] of cc) if (v > bv) { bv = v; bl = l; }
    acc.onX += mean(xs) / 10; acc.onY += mean(ys) / 10; acc.corr += cc.get(0) / 10; acc.lag += Math.abs(bl) / 10; acc.val += bv / 10;
    xs.forEach((x, i) => { const a = x >= 0.5, b = ys[i] >= 0.5; if (a && b) acc.both++; else if (a || b) acc.one++; else acc.neither++; });
  }
  const n = 10 * (SWEEPS - SKIP);
  results.B.push({ setting: setting.name, ...acc, both: acc.both / n, one: acc.one / n, neither: acc.neither / n });
  say(`  ${setting.name.padEnd(14)} | ${pct(acc.onX)} ${pct(acc.onY)} | ${acc.corr.toFixed(2).padStart(11)} | ${acc.lag.toFixed(0).padStart(5)} · ${acc.val.toFixed(2)}          | ${pct(acc.both / n)} / ${pct(acc.one / n)} / ${pct(acc.neither / n)}`);
}

// ── Part C: a trace left by use ──
say();
say(`Part C · 20 memories on columns (6 places, 12 symbols, columns of 64 cells, ${S} cells per place, no shared cells), exclusion β 3 per rival cell; a memory used (held whole 20 sweeps), everything off for a delay, then cued with part of itself for 30 sweeps; recall of the rest; the same for a memory never used; 20 trials`);
say(`  connections                          | cue (places) | delay: 0 · 20 · 50 · 100 · 200 (used memory)       | never used`);
const CONDITIONS = [
  { name: 'facilitation, max 2', conn: { mode: 'facilitate', rate: 0.2, max: 2, recovery: 0.02 }, cues: [1, 2] },
  { name: 'facilitation, max 3', conn: { mode: 'facilitate', rate: 0.2, max: 3, recovery: 0.02 }, cues: [1, 2] },
  { name: 'depression', conn: { mode: 'depress', rate: 0.05, recovery: 0.02 }, cues: [3, 4] },
  { name: 'none', conn: null, cues: [1, 2, 3, 4] },
];
const DELAYS = [0, 20, 50, 100, 200];
for (const cond of CONDITIONS) {
  for (const cuePlaces of cond.cues) {
    const used = DELAYS.map(() => 0), usedBest = DELAYS.map(() => 0); let control = 0, controlBest = 0;
    for (let t = 0; t < 20; t++) {
      for (const [di, delay] of DELAYS.entries()) {
        const random = makeRandom(2320000 + 100 * t + di);
        const sub = new GatedSubstrate(), cols = [];
        for (let p = 0; p < 6; p++) { const place = sub.addPlace(); cols.push(Array.from({ length: 12 }, () => sub.addColumn(place, 64))); }
        sub.seal();
        const usedCount = new Map();
        const mems = Array.from({ length: 20 }, () => Array.from({ length: 6 }, (_, p) => {
          const sym = random.below(12), col = cols[p][sym], k = usedCount.get(col) || 0; usedCount.set(col, k + 1);
          return sub.columnCells[col].slice((k * S) % 64, (k * S) % 64 + S); // fresh cells while the column has room
        }));
        for (const mem of mems) { const cells = mem.flat(); for (const o of cells) sub.addGate(o, cells); }
        const dyn = { t: 0.5, beta: 3, temperature: T, exclusion: 'byCell', connections: cond.conn };
        const X = mems[0], Y = mems[1];
        // use X
        sub.hold(X.flat());
        for (let s = 0; s < 20; s++) sub.sweep(random, dyn);
        sub.held.fill(0); for (let c = 0; c < sub.size; c++) if (sub.on[c]) sub.set(c, 0); sub.tired.fill(0);
        // delay with nothing held, everything off at the start
        for (let s = 0; s < delay; s++) sub.sweep(random, dyn);
        // recall: the share of the rest on at the end of 30 sweeps, and (check added after the first run, disclosed) the
        // highest share reached at any sweep, since depressed connections can switch a memory off again within the 30
        const recall = (mem) => {
          for (let c = 0; c < sub.size; c++) if (sub.on[c]) sub.set(c, 0);
          sub.held.fill(0);
          sub.hold(mem.slice(0, cuePlaces).flat());
          const rest = mem.slice(cuePlaces).flat(); let best = 0;
          for (let s = 0; s < 30; s++) { sub.sweep(random, dyn); best = Math.max(best, mean(rest.map((c) => sub.on[c]))); }
          return { end: mean(rest.map((c) => sub.on[c])), best };
        };
        const rx = recall(X); used[di] += rx.end / 20; usedBest[di] += rx.best / 20;
        if (di === DELAYS.length - 1) { const ry = recall(Y); control += ry.end / 20; controlBest += ry.best / 20; } // Y never used (tested last, after X's recall)
      }
    }
    results.C.push({ connections: cond.name, cuePlaces, used, control, usedBest, controlBest });
    say(`  ${cond.name.padEnd(36)} | ${String(cuePlaces).padStart(12)} | ${used.map((v) => pct(v)).join(' · ')}       | ${pct(control)}`);
    say(`  ${'  (highest at any sweep; check)'.padEnd(36)} | ${''.padStart(12)} | ${usedBest.map((v) => pct(v)).join(' · ')}       | ${pct(controlBest)}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

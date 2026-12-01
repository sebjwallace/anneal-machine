// C264 · Resonance. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { distance, makeMemory, buildSheet } = require('./sheet.js');

const CHECK = !!process.env.CHECK; // check added after the first run (disclosed in findings.md): half the memory cued, gentler tiring
const M = 100, SIZE = 48, R = 8, T = 0.5, TEMP = 0.25, CUE = CHECK ? 24 : 16, SWEEPS = 1200, SKIP = 200, TRIALS = 6, RECOVERY = 0.95;
const RATES = CHECK ? [0.25, 0.5, 1] : [1, 4], AMPS = [0.5, 1], PERIODS = [12, 18, 24, 32, 40, 48, 56, 64, 80, 96, 128, 192], MAX_LAG = 400;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

// the period: the highest autocorrelation peak at lag 4 or more after the first fall below zero
function period(x) {
  const m = mean(x), d = x.map((v) => v - m), v0 = d.reduce((a, b) => a + b * b, 0);
  if (v0 === 0) return { period: 0, strength: 0 };
  const ac = [1]; for (let lag = 1; lag <= MAX_LAG; lag++) { let s = 0; for (let i = 0; i + lag < d.length; i++) s += d[i] * d[i + lag]; ac.push(s / v0); }
  let lag = 1; while (lag < MAX_LAG && ac[lag] > 0) lag++;
  let best = 0, at = 0; for (; lag <= MAX_LAG; lag++) if (lag >= 4 && ac[lag] > best && ac[lag] >= ac[lag - 1] && (lag === MAX_LAG || ac[lag] >= ac[lag + 1])) { best = ac[lag]; at = lag; }
  return { period: at, strength: best };
}
// the swing at period P, as a share of full on-to-off swinging (a square wave of amplitude 1 gives 1)
function component(x, P) {
  let re = 0, im = 0; x.forEach((v, i) => { re += v * Math.cos(2 * Math.PI * i / P); im += v * Math.sin(2 * Math.PI * i / P); });
  return (2 * Math.hypot(re, im) / x.length) / (2 / Math.PI);
}

const build = makeRandom(2900000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const sub = buildSheet(memories, R);
function trace(trial, rate, A, P) {
  const random = makeRandom(2910000 + trial); // the same memory, cue and draws for every push in a trial
  const X = memories[random.below(M)], anchor = X[random.below(SIZE)];
  const byD = [...X].sort((a, b) => distance(a, anchor) - distance(b, anchor)), free = byD.slice(CUE);
  sub.clear(); sub.hold(byD.slice(0, CUE));
  const x = [];
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: { rate, recovery: RECOVERY }, bias: A ? A * Math.sin(2 * Math.PI * s / P) : 0 });
    if (s >= SKIP) x.push(mean(free.map((c) => sub.on[c])));
  }
  return x;
}

say(`C264 · resonance${CHECK ? ' · CHECK (after the first run): half cued, tiring 0.25, 0.5, 1' : ''} · C253's sheet (${M} local memories of ${SIZE}, gates r ${R}, t ${T}, temperature ${TEMP}, no inhibition); one memory cued (${CUE} cells held); tiring on every free cell (recovery ${RECOVERY}); push: bias A × sin(2π × sweep / P); ${SWEEPS} sweeps, the first ${SKIP} not read; ${TRIALS} trials`);
say(`response: the memory's swing at the push's period, as a share of full on-to-off swinging (floor: the same with no push); its period under the push (entrained: within 10% of P); share on`);
const started = Date.now();
for (const rate of RATES) {
  const free = Array.from({ length: TRIALS }, (_, t) => trace(t, rate, 0, 1));
  const own = free.map(period), ownPeriod = mean(own.map((p) => p.period));
  say();
  say(`── tiring ${rate}: its own period ${ownPeriod.toFixed(0)} sweeps (per trial ${own.map((p) => p.period).join(', ')}; rhythm ${mean(own.map((p) => p.strength)).toFixed(2)}); on ${Math.round(100 * mean(free.map(mean)))}% ──`);
  say(`     P | floor | ${AMPS.map((A) => `A ${A}: response · its period · entrained · on`.padEnd(43)).join(' | ')}`);
  const rows = [];
  for (const P of PERIODS) {
    const floor = mean(free.map((x) => component(x, P)));
    const cells = AMPS.map((A) => {
      const xs = Array.from({ length: TRIALS }, (_, t) => trace(t, rate, A, P));
      const ps = xs.map(period);
      return { A, response: mean(xs.map((x) => component(x, P))), period: mean(ps.map((p) => p.period)), periods: ps.map((p) => p.period), entrained: ps.filter((p) => Math.abs(p.period - P) <= 0.1 * P).length, on: mean(xs.map(mean)) };
    });
    rows.push({ P, floor, cells });
    say(`  ${String(P).padStart(4)} |  ${floor.toFixed(2)} | ${cells.map((c) => `${c.response.toFixed(2)} · ${c.period.toFixed(0).padStart(3)} · ${c.entrained} of ${TRIALS} · ${Math.round(100 * c.on)}%`.padEnd(43)).join(' | ')}`);
  }
  results.push({ rate, ownPeriod, own, rows });
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, CHECK ? 'out-check.txt' : 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, CHECK ? 'results-check.json' : 'results.json'), JSON.stringify(results, null, 1));

// C266 · Rhythms side by side. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, makeMemory, buildSheet } = require('./sheet.js');

const R = 8, T = 0.5, TEMP = 0.25, RATE = 0.25, RECOVERY = 0.95, SWEEPS = 1200, SKIP = 200, TRIALS = 8, MAX_LAG = 400;
const INHIBIT_R = 4, BETA = 1, PATCH = 8;
const PLACES = [{ name: 'far', apart: 32, share: true }, { name: 'near', apart: 10, share: false }, { name: 'overlapping', apart: 6, share: true }];
const KINDS = [{ name: 'alike (48, 48)', a: 48, b: 48 }, { name: 'different (48, 96)', a: 48, b: 96 }];
const RIVALRY = [false, true];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const median = (x) => { const s = [...x].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -INHIBIT_R; dy <= INHIBIT_R; dy++) for (let dx = -INHIBIT_R; dx <= INHIBIT_R; dx++) if ((dx || dy) && dx * dx + dy * dy <= INHIBIT_R * INHIBIT_R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const cellAt = (x, y) => ((Math.round(y) % SIDE + SIDE) % SIDE) * SIDE + ((Math.round(x) % SIDE + SIDE) % SIDE);
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };
// a memory of `size` cells within PATCH of a given centre, avoiding `exclude`
function placeMemory(centre, size, random, exclude = new Set()) {
  const candidates = [];
  for (let dy = -PATCH; dy <= PATCH; dy++) for (let dx = -PATCH; dx <= PATCH; dx++) if (dx * dx + dy * dy <= PATCH * PATCH) { const c = cellAt(centre[0] + dx, centre[1] + dy); if (!exclude.has(c)) candidates.push(c); }
  return random.choose(candidates, size);
}
// as C264 and C265
function period(x) {
  const m = mean(x), d = x.map((v) => v - m), v0 = d.reduce((a, b) => a + b * b, 0);
  if (v0 === 0) return 0;
  const ac = [1]; for (let lag = 1; lag <= MAX_LAG; lag++) { let s = 0; for (let i = 0; i + lag < d.length; i++) s += d[i] * d[i + lag]; ac.push(s / v0); }
  let lag = 1; while (lag < MAX_LAG && ac[lag] > 0) lag++;
  let best = 0, at = 0; for (; lag <= MAX_LAG; lag++) if (lag >= 4 && ac[lag] > best && ac[lag] >= ac[lag - 1] && (lag === MAX_LAG || ac[lag] >= ac[lag + 1])) { best = ac[lag]; at = lag; }
  return at;
}
// correlation of a with b shifted by lag (b later by lag)
function corrAt(a, b, lag) {
  const n = a.length - Math.abs(lag), as = lag >= 0 ? a.slice(0, n) : a.slice(-lag), bs = lag >= 0 ? b.slice(lag) : b.slice(0, n);
  const ma = mean(as), mb = mean(bs); let s = 0, sa = 0, sb = 0;
  for (let i = 0; i < n; i++) { s += (as[i] - ma) * (bs[i] - mb); sa += (as[i] - ma) ** 2; sb += (bs[i] - mb) ** 2; }
  return sa && sb ? s / Math.sqrt(sa * sb) : 0;
}

function run(sub, cues, frees, rivalry, random) {
  sub.clear(); sub.hold(cues.flat());
  const traces = frees.map(() => []);
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: { rate: RATE, recovery: RECOVERY }, inhibition: rivalry ? { neighbours, beta: BETA } : null });
    if (s >= SKIP) frees.forEach((f, k) => traces[k].push(mean(f.map((c) => sub.on[c]))));
  }
  return traces;
}

say(`C266 · rhythms side by side · C265's sheet (100 background memories of 48, gates r ${R}, t ${T}, temperature ${TEMP}, tiring ${RATE}, recovery ${RECOVERY}); two test memories A and B placed by hand, each half cued (the half farther from the other); rivalry: inhibition between non-partners within ${INHIBIT_R}, β ${BETA}; ${SWEEPS} sweeps, the first ${SKIP} not read; ${TRIALS} trials`);
say(`per row: shared cells · A's period alone → together · B's period alone → together · pulled within 10% (alone → together, trials) · in step at no lag · best match (lag) · both on at once · A on · B on`);
const started = Date.now();
for (const rivalry of RIVALRY) {
  say();
  say(`── rivalry ${rivalry ? 'on' : 'off'} ──`);
  for (const kind of KINDS) {
    say(`  ${kind.name}`);
    for (const place of PLACES) {
      const t = [];
      for (let trial = 0; trial < TRIALS; trial++) {
        const build = makeRandom(3100000 + trial);
        const background = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
        const pr = makeRandom(3110000 + trial + 100 * KINDS.indexOf(kind) + 1000 * PLACES.indexOf(place));
        const ca = [pr.below(SIDE), pr.below(SIDE)], angle = 2 * Math.PI * pr.next(), cb = [ca[0] + place.apart * Math.cos(angle), ca[1] + place.apart * Math.sin(angle)];
        const A = placeMemory(ca, kind.a, pr), B = placeMemory(cb, kind.b, pr, place.share ? new Set() : new Set(A));
        const inA = new Set(A), shared = B.filter((c) => inA.has(c)).length;
        const sub = buildSheet([...background, A, B], R);
        const halves = [[A, cb], [B, ca]].map(([m, other]) => { const s = [...m].sort((p, q) => pointDist(q, other) - pointDist(p, other)), n = Math.round(m.length / 2); return { cue: s.slice(0, n), free: s.slice(n) }; });
        const random = () => makeRandom(3120000 + trial);
        const [xa] = run(sub, [halves[0].cue], [halves[0].free], rivalry, random());
        const [xb] = run(sub, [halves[1].cue], [halves[1].free], rivalry, random());
        const [ya, yb] = run(sub, [halves[0].cue, halves[1].cue], [halves[0].free, halves[1].free], rivalry, random());
        const pa = period(xa), pb = period(xb), qa = period(ya), qb = period(yb);
        const within = (p, q) => p > 0 && q > 0 && Math.abs(p - q) <= 0.1 * (p + q) / 2;
        const span = Math.min(100, Math.max(4, Math.round(((qa || pa || 60) + (qb || pb || 60)) / 4)));
        let best = -2, bestLag = 0; for (let lag = -span; lag <= span; lag++) { const c = corrAt(ya, yb, lag); if (c > best) { best = c; bestLag = lag; } }
        t.push({ shared, pa, pb, qa, qb, alone: within(pa, pb), together: within(qa, qb), zero: corrAt(ya, yb, 0), best, bestLag, both: mean(ya.map((v, i) => (v >= 0.5 && yb[i] >= 0.5 ? 1 : 0))), onA: mean(ya), onB: mean(yb), onAalone: mean(xa), onBalone: mean(xb) });
      }
      const row = {
        rivalry, kind: kind.name, place: place.name, shared: mean(t.map((r) => r.shared)),
        pa: median(t.map((r) => r.pa)), qa: median(t.map((r) => r.qa)), pb: median(t.map((r) => r.pb)), qb: median(t.map((r) => r.qb)),
        alone: t.filter((r) => r.alone).length, together: t.filter((r) => r.together).length, zero: mean(t.map((r) => r.zero)), best: mean(t.map((r) => r.best)), bestLag: median(t.map((r) => Math.abs(r.bestLag))),
        both: mean(t.map((r) => r.both)), onA: mean(t.map((r) => r.onA)), onB: mean(t.map((r) => r.onB)), onAalone: mean(t.map((r) => r.onAalone)), onBalone: mean(t.map((r) => r.onBalone)), trials: t,
      };
      results.push(row);
      say(`    ${place.name.padEnd(11)} | ${row.shared.toFixed(1).padStart(4)} | A ${String(row.pa).padStart(5)} → ${String(row.qa).padStart(5)} | B ${String(row.pb).padStart(5)} → ${String(row.qb).padStart(5)} | pulled ${row.alone} → ${row.together} of ${TRIALS} | in step ${row.zero.toFixed(2).padStart(5)} | best ${row.best.toFixed(2)} (lag ${row.bestLag}) | both on ${pct(row.both)} | A on ${pct(row.onAalone)} → ${pct(row.onA)} · B on ${pct(row.onBalone)} → ${pct(row.onB)}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

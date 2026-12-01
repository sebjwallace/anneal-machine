// C265 · What sets a memory's rhythm. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { distance, makeMemory, buildSheet } = require('./sheet.js');

const R = 8, T = 0.5, TEMP = 0.25, RATE = 0.25, RECOVERY = 0.95, SWEEPS = 1200, SKIP = 200, TRIALS = 8, MAX_LAG = 400;
const BASE = { size: 48, patch: 8, cue: 0.5, others: 100 };
const GROUPS = [
  { name: 'size', key: 'size', values: [24, 48, 96] },
  { name: 'spread (patch radius)', key: 'patch', values: [5, 8, 12] },
  { name: 'cue (share held)', key: 'cue', values: [1 / 3, 0.5, 2 / 3] },
  { name: 'crowding (other memories)', key: 'others', values: [30, 100, 300] },
];
const SHEETS2 = 4, PER_SHEET2 = 32;
const out = [], results = { one: [], two: null };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const quant = (x, q) => { const s = [...x].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0; };
const median = (x) => { const s = [...x].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };

// as C264: the highest autocorrelation peak at lag 4 or more after the first fall below zero
function period(x) {
  const m = mean(x), d = x.map((v) => v - m), v0 = d.reduce((a, b) => a + b * b, 0);
  if (v0 === 0) return { period: 0, strength: 0 };
  const ac = [1]; for (let lag = 1; lag <= MAX_LAG; lag++) { let s = 0; for (let i = 0; i + lag < d.length; i++) s += d[i] * d[i + lag]; ac.push(s / v0); }
  let lag = 1; while (lag < MAX_LAG && ac[lag] > 0) lag++;
  let best = 0, at = 0; for (; lag <= MAX_LAG; lag++) if (lag >= 4 && ac[lag] > best && ac[lag] >= ac[lag - 1] && (lag === MAX_LAG || ac[lag] >= ac[lag + 1])) { best = ac[lag]; at = lag; }
  return { period: at, strength: best };
}
// cue a memory (the given share, nearest a random member), run with tiring and no push; its free cells' share on per sweep
function run(sub, memory, cueShare, random) {
  const anchor = memory[random.below(memory.length)];
  const byD = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor)), n = Math.round(cueShare * memory.length), free = byD.slice(n);
  sub.clear(); sub.hold(byD.slice(0, n));
  const x = [];
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: { rate: RATE, recovery: RECOVERY } });
    if (s >= SKIP) x.push(mean(free.map((c) => sub.on[c])));
  }
  return { ...period(x), on: mean(x) };
}
const summary = (runs) => ({ median: median(runs.map((r) => r.period)), low: quant(runs.map((r) => r.period), 0.25), high: quant(runs.map((r) => r.period), 0.75), strength: mean(runs.map((r) => r.strength)), on: mean(runs.map((r) => r.on)), periods: runs.map((r) => r.period) });
const show = (label, s) => say(`  ${label.padEnd(10)} | period ${String(s.median).padStart(4)} (middle half ${s.low}–${s.high}) · rhythm ${s.strength.toFixed(2)} · on ${Math.round(100 * s.on)}% · per trial ${s.periods.join(', ')}`);

say(`C265 · what sets a memory's rhythm · local memories on a 64 × 64 sheet, gates r ${R} (t ${T}), temperature ${TEMP}, no inhibition; tiring ${RATE} (recovery ${RECOVERY}) on every free cell; one memory cued, no push; ${SWEEPS} sweeps, the first ${SKIP} not read`);
const started = Date.now();

say();
say(`Part 1 · one thing changed at a time from the base (test memory of ${BASE.size} in a patch of ${BASE.patch}, half cued, among ${BASE.others} others); ${TRIALS} trials each`);
for (const group of GROUPS) {
  say(`${group.name}:`);
  const rows = [];
  for (const value of group.values) {
    const spec = { ...BASE, [group.key]: value }, runs = [];
    for (let trial = 0; trial < TRIALS; trial++) {
      const build = makeRandom(3000000 + trial); // the same other memories across a group's settings (except crowding)
      const others = Array.from({ length: spec.others }, () => makeMemory('local', 48, build, 8));
      const test = makeMemory('local', spec.size, makeRandom(3010000 + trial), spec.patch);
      const sub = buildSheet([...others, test], R);
      runs.push(run(sub, test, spec.cue, makeRandom(3020000 + trial)));
    }
    const s = summary(runs);
    rows.push({ value, ...s });
    show(group.key === 'cue' ? `${Math.round(value * 100)}%` : String(value), s);
  }
  results.one.push({ group: group.name, rows });
}

say();
say(`Part 2 · ${SHEETS2} base sheets (100 memories of 48, patch 8), ${PER_SHEET2} of each sheet's own memories cued by half in turn: rhythm against overlap`);
const all = [];
for (let sheet = 0; sheet < SHEETS2; sheet++) {
  const build = makeRandom(3030000 + sheet);
  const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, 8));
  const sets = memories.map((m) => new Set(m)), count = new Map();
  memories.forEach((m) => m.forEach((c) => count.set(c, (count.get(c) || 0) + 1)));
  const sub = buildSheet(memories, R), random = makeRandom(3040000 + sheet);
  for (let i = 0; i < PER_SHEET2; i++) {
    const m = memories[i];
    const sharers = memories.filter((o, j) => j !== i && o.some((c) => sets[i].has(c))).length;
    const sharedShare = mean(m.map((c) => (count.get(c) > 1 ? 1 : 0)));
    all.push({ sharers, sharedShare, ...run(sub, m, 0.5, random) });
  }
}
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let s = 0, sa = 0, sb = 0; a.forEach((v, i) => { s += (v - ma) * (b[i] - mb); sa += (v - ma) ** 2; sb += (b[i] - mb) ** 2; }); return sa && sb ? s / Math.sqrt(sa * sb) : 0; };
const blinking = all.filter((r) => r.period > 0);
const sorted = [...all].sort((a, b) => a.sharers - b.sharers), third = Math.ceil(sorted.length / 3);
const thirds = [0, 1, 2].map((k) => sorted.slice(k * third, (k + 1) * third));
say(`  overall: period ${median(all.map((r) => r.period))} (middle half ${quant(all.map((r) => r.period), 0.25)}–${quant(all.map((r) => r.period), 0.75)}) · rhythm ${mean(all.map((r) => r.strength)).toFixed(2)} · on ${Math.round(100 * mean(all.map((r) => r.on)))}% · no rhythm found ${all.length - blinking.length} of ${all.length}`);
thirds.forEach((g, k) => say(`  overlap third ${k + 1} (shares cells with ${Math.min(...g.map((r) => r.sharers))}–${Math.max(...g.map((r) => r.sharers))} others; ${Math.round(100 * mean(g.map((r) => r.sharedShare)))}% of its cells shared) | period ${median(g.map((r) => r.period))} (middle half ${quant(g.map((r) => r.period), 0.25)}–${quant(g.map((r) => r.period), 0.75)}) · rhythm ${mean(g.map((r) => r.strength)).toFixed(2)} · on ${Math.round(100 * mean(g.map((r) => r.on)))}%`));
const c1 = corr(blinking.map((r) => r.sharers), blinking.map((r) => r.period)), c2 = corr(blinking.map((r) => r.sharedShare), blinking.map((r) => r.period));
say(`  correlation of period with others sharing: ${c1.toFixed(2)}; with share of its cells shared: ${c2.toFixed(2)} (memories with a rhythm only)`);
results.two = { memories: all, c1, c2 };

say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

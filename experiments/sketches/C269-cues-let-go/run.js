// C269 · Cues let go. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const R = 8, T = 0.5, TEMP = 0.25, RECOVERY = 0.95, AFTER = 600, INHIBIT_R = 4, BETA = 1, PATCH = 8;
const TIRING = [0, 0.25], RIVALRY = [false, true], FLASHES = [5, 20, 100], TRIALS = 12;
const SHEETS2 = 4, ACTIVE = 40, FLASH2 = 20, CHECKS2 = [10, 50, 200, 600];
const WINDOWS = [[1, 10], [11, 50], [51, 200], [201, 600]];
const out = [], results = { one: [], many: [] };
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
const sweep = (sub, random, rate, rivalry) => sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: rate ? { rate, recovery: RECOVERY } : null, inhibition: rivalry ? { neighbours, beta: BETA } : null });
const shareOn = (sub, m) => mean(m.map((c) => sub.on[c]));
const onCount = (sub) => { let n = 0; for (let c = 0; c < SIDE * SIDE; c++) n += sub.on[c]; return n; };

say(`C269 · cues let go · 64 × 64 sheet, 100 memories of 48 (patch 8), gates r ${R} (t ${T}), temperature ${TEMP}; a flash: half a memory held for F sweeps, then released (nothing held afterwards); ${AFTER} sweeps after release; tiring none or 0.25 (recovery ${RECOVERY}); rivalry: inhibition between non-partners within ${INHIBIT_R}, β ${BETA}, off or on`);
const started = Date.now();

say();
say(`Part 1 · one memory X flashed; ${TRIALS} trials`);
say(`  per row: X's share on in sweeps 1–10 · 11–50 · 51–200 · 201–600 after release | lasts (median, and trials lasting to the end) | relightings | at the end: other memories a quarter on (sharing cells with X) · cells on outside X | ends: X on / gone, nothing on / gone, something else on`);
for (const rate of TIRING) for (const rivalry of RIVALRY) {
  say(`  tiring ${rate}, rivalry ${rivalry ? 'on' : 'off'}`);
  for (const F of FLASHES) {
    const t = [];
    for (let trial = 0; trial < TRIALS; trial++) {
      const build = makeRandom(3500000 + trial);
      const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
      const sub = buildSheet(memories, R), random = makeRandom(3510000 + trial);
      const xi = random.below(100), X = memories[xi], inX = new Set(X), anchor = X[random.below(48)];
      const cue = [...X].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, 24);
      sub.clear(); sub.hold(cue);
      for (let s = 0; s < F; s++) sweep(sub, random, rate, rivalry);
      const atRelease = shareOn(sub, X);
      sub.held.fill(0);
      const trace = []; let relights = 0, low = false;
      for (let s = 0; s < AFTER; s++) { // fixed number of sweeps
        sweep(sub, random, rate, rivalry);
        const x = shareOn(sub, X); trace.push(x);
        if (x < 0.1) low = true; else if (x > 0.5 && low) { relights++; low = false; }
      }
      let lasts = 0; for (let s = 0; s < AFTER; s++) if (trace[s] >= 0.25) lasts = s + 1;
      const others = memories.map((m, i) => ({ i, on: shareOn(sub, m), shares: i !== xi && m.some((c) => inX.has(c)) })).filter((o) => o.i !== xi && o.on >= 0.25);
      let outside = 0; for (let c = 0; c < SIDE * SIDE; c++) if (sub.on[c] && !inX.has(c)) outside++;
      const xEnd = trace[AFTER - 1] >= 0.25;
      t.push({ atRelease, windows: WINDOWS.map(([a, b]) => mean(trace.slice(a - 1, b))), lasts, relights, others: others.length, othersSharing: others.filter((o) => o.shares).length, outside, end: xEnd ? 'on' : (others.length || outside > 24 ? 'elsewhere' : 'gone') });
    }
    const row = { rate, rivalry, F, atRelease: mean(t.map((r) => r.atRelease)), windows: WINDOWS.map((_, k) => mean(t.map((r) => r.windows[k]))), lasts: median(t.map((r) => r.lasts)), toEnd: t.filter((r) => r.lasts === AFTER).length, relights: mean(t.map((r) => r.relights)), others: mean(t.map((r) => r.others)), othersSharing: mean(t.map((r) => r.othersSharing)), outside: mean(t.map((r) => r.outside)), ends: ['on', 'gone', 'elsewhere'].map((e) => t.filter((r) => r.end === e).length), trials: t };
    results.one.push(row);
    say(`    flash ${String(F).padStart(3)} (X ${pct(row.atRelease)} at release) | ${row.windows.map(pct).join(' · ')} | lasts ${String(row.lasts).padStart(3)} (${row.toEnd} to the end) | relightings ${row.relights.toFixed(1)} | others ${row.others.toFixed(1)} (${row.othersSharing.toFixed(1)}) · outside ${row.outside.toFixed(0).padStart(4)} | ends ${row.ends.join(' / ')}`);
  }
}

say();
say(`Part 2 · ${ACTIVE} of 100 memories flashed together for ${FLASH2} sweeps, then released; ${SHEETS2} sheets`);
say(`  per row, at sweeps ${CHECKS2.join(', ')} after release: flashed memories a quarter on (of ${ACTIVE}) · never-cued memories a quarter on (of ${100 - ACTIVE}) · cells on`);
for (const rate of TIRING) for (const rivalry of RIVALRY) {
  const acc = CHECKS2.map(() => ({ flashed: 0, never: 0, on: 0 })); let before = { flashed: 0, never: 0, on: 0 };
  for (let sheet = 0; sheet < SHEETS2; sheet++) {
    const build = makeRandom(3520000 + sheet);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), random = makeRandom(3530000 + sheet);
    const chosen = new Set(random.choose([...Array(100).keys()], ACTIVE));
    const cues = [...chosen].flatMap((i) => { const m = memories[i], a = m[random.below(48)]; return [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24); });
    sub.clear(); sub.hold(cues);
    for (let s = 0; s < FLASH2; s++) sweep(sub, random, rate, rivalry);
    const read = () => { let f = 0, n = 0; memories.forEach((m, i) => { if (shareOn(sub, m) >= 0.25) { if (chosen.has(i)) f++; else n++; } }); return { flashed: f, never: n, on: onCount(sub) }; };
    const b = read(); for (const k in b) before[k] += b[k] / SHEETS2;
    sub.held.fill(0);
    for (let s = 1; s <= AFTER; s++) { sweep(sub, random, rate, rivalry); const k = CHECKS2.indexOf(s); if (k >= 0) { const r = read(); for (const key in r) acc[k][key] += r[key] / SHEETS2; } }
  }
  results.many.push({ rate, rivalry, before, checks: CHECKS2.map((at, k) => ({ at, ...acc[k] })) });
  say(`  tiring ${rate}, rivalry ${rivalry ? 'on ' : 'off'} | at release ${before.flashed.toFixed(1)} · ${before.never.toFixed(1)} · ${before.on.toFixed(0)} | ${CHECKS2.map((at, k) => `${at}: ${acc[k].flashed.toFixed(1)} · ${acc[k].never.toFixed(1)} · ${acc[k].on.toFixed(0)}`).join(' | ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

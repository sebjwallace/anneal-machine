// C269 · Part 3 · Mapping between latch and dark. See hypothesis-map.md (written before this ran).
// node map.js   (Parts 1 and 2 are run.js, unchanged)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const N = SIDE * SIDE, R = 8, T = 0.5, PATCH = 8, FLASH = 20, AFTER = 1000;
const RATES = [0.01, 0.02, 0.05, 0.1, 0.25], RECOVERIES = [0.9, 0.95, 0.99], TEMPS = [0.25, 0.35, 0.5], TRIALS = 6;
const RATES_B = [0, 0.02, 0.05, 0.1, 0.25], SHEETS_B = 3, ACTIVE = 40, STAGGER = 200, CHECKS_B = [100, 500, 1000];
const out = [], results = { a: [], b: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const median = (x) => { const s = [...x].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
const share = (sub, m) => { let n = 0; for (const c of m) n += sub.on[c]; return n / m.length; };
const count = (sub) => { let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; return n; };
const sweep = (sub, random, rate, recovery, temp) => sub.sweep(random, { t: T, beta: 0, temperature: temp, tiring: rate ? { rate, recovery } : null });

say(`C269 · Part 3 · mapping between latch and dark · C269's sheet (100 memories of 48, patch 8, gates r ${R}, t ${T}), no rivalry; flash: half a memory held ${FLASH} sweeps, then released; ${AFTER} sweeps after`);
const started = Date.now();

say();
say(`Map A · one memory flashed; ${TRIALS} trials per setting`);
say(`  per row: lasts (median) · to the end · relightings (mean; trials with 2+) · others lit (mean) · cells on at the end · alive but not stuck (trials)`);
const settingsA = [];
for (const temp of TEMPS) { settingsA.push({ temp, rate: 0, recovery: 0.95 }); for (const rate of RATES) for (const recovery of RECOVERIES) settingsA.push({ temp, rate, recovery }); }
for (const st of settingsA) {
  const t = [];
  for (let trial = 0; trial < TRIALS; trial++) {
    const build = makeRandom(3800000 + trial);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), random = makeRandom(3810000 + trial);
    const xi = random.below(100), X = memories[xi], anchor = X[random.below(48)];
    sub.clear(); sub.hold([...X].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, 24));
    for (let s = 0; s < FLASH; s++) sweep(sub, random, st.rate, st.recovery, st.temp);
    sub.held.fill(0);
    const lit = new Uint8Array(100); let relights = 0, low = false, lasts = 0; const cells = [], xs = [];
    for (let s = 1; s <= AFTER; s++) { // fixed number of sweeps
      sweep(sub, random, st.rate, st.recovery, st.temp);
      const x = share(sub, X); xs.push(x); if (x >= 0.25) lasts = s;
      if (x < 0.1) low = true; else if (x > 0.5 && low) { relights++; low = false; }
      if (s % 10 === 0) memories.forEach((m, i) => { if (i !== xi && !lit[i] && share(sub, m) >= 0.25) lit[i] = 1; });
      cells.push(count(sub));
    }
    const endAlive = xs.slice(-100).some((x) => x >= 0.25) || lit.some(Boolean) && cells.slice(-100).some((n) => n > 24);
    const a = mean(cells.slice(800, 900)), b = mean(cells.slice(900, 1000));
    const changing = Math.abs(b - a) > 0.25 * Math.max(a, 1);
    t.push({ lasts, toEnd: lasts === AFTER, relights, others: lit.reduce((p, q) => p + q, 0), end: cells[AFTER - 1], alive: endAlive && (relights >= 1 || changing) });
  }
  const row = { ...st, lasts: median(t.map((r) => r.lasts)), toEnd: t.filter((r) => r.toEnd).length, relights: mean(t.map((r) => r.relights)), twoPlus: t.filter((r) => r.relights >= 2).length, others: mean(t.map((r) => r.others)), end: mean(t.map((r) => r.end)), alive: t.filter((r) => r.alive).length, trials: t };
  results.a.push(row);
  say(`  temp ${st.temp} · tiring ${String(st.rate).padEnd(4)} · recovery ${st.rate ? st.recovery : ' – '} | lasts ${String(row.lasts).padStart(5)} · to end ${row.toEnd} · relightings ${row.relights.toFixed(1).padStart(5)} (${row.twoPlus} with 2+) · others lit ${row.others.toFixed(1).padStart(4)} · on at end ${row.end.toFixed(0).padStart(4)} · alive, not stuck ${row.alive} of ${TRIALS}`);
}

say();
say(`Map B · ${ACTIVE} of 100 memories flashed at staggered times (each starting within the first ${STAGGER} sweeps), recovery 0.95, ${SHEETS_B} sheets; after the last release, at ${CHECKS_B.join(', ')}: flashed a quarter on (of ${ACTIVE}) · others (of ${100 - ACTIVE}) · cells on · turnover (memories changing state between checks)`);
for (const temp of TEMPS) for (const rate of RATES_B) {
  const acc = CHECKS_B.map(() => ({ flashed: 0, others: 0, on: 0 })); let turnover = 0, alive = 0;
  for (let sheet = 0; sheet < SHEETS_B; sheet++) {
    const build = makeRandom(3820000 + sheet);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), random = makeRandom(3830000 + sheet);
    const chosen = random.choose([...Array(100).keys()], ACTIVE), isChosen = new Set(chosen);
    const flashes = chosen.map((i) => { const m = memories[i], a = m[random.below(48)]; return { start: random.below(STAGGER), cue: [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24) }; });
    const lastRelease = Math.max(...flashes.map((f) => f.start)) + FLASH;
    sub.clear();
    for (let s = 0; s < lastRelease; s++) { // staggered flashes
      sub.held.fill(0);
      for (const f of flashes) if (s >= f.start && s < f.start + FLASH) for (const c of f.cue) { sub.held[c] = 1; sub.set(c, 1); }
      sweep(sub, random, rate, 0.95, temp);
    }
    sub.held.fill(0);
    const states = [];
    for (let s = 1; s <= AFTER; s++) {
      sweep(sub, random, rate, 0.95, temp);
      const k = CHECKS_B.indexOf(s);
      if (k >= 0) {
        const st = memories.map((m) => share(sub, m) >= 0.25); states.push(st);
        acc[k].flashed += st.filter((v, i) => v && isChosen.has(i)).length / SHEETS_B; acc[k].others += st.filter((v, i) => v && !isChosen.has(i)).length / SHEETS_B; acc[k].on += count(sub) / SHEETS_B;
      }
    }
    turnover += (states[0].filter((v, i) => v !== states[1][i]).length + states[1].filter((v, i) => v !== states[2][i]).length) / SHEETS_B;
    const endOn = count(sub); if (endOn >= 0.02 * N && endOn <= 0.8 * N) alive++;
  }
  results.b.push({ temp, rate, checks: CHECKS_B.map((at, k) => ({ at, ...acc[k] })), turnover, alive });
  say(`  temp ${temp} · tiring ${String(rate).padEnd(4)} | ${CHECKS_B.map((at, k) => `${at}: ${acc[k].flashed.toFixed(1).padStart(4)} · ${acc[k].others.toFixed(1).padStart(4)} · ${acc[k].on.toFixed(0).padStart(4)}`).join(' | ')} | turnover ${turnover.toFixed(1).padStart(4)} · alive between 2% and 80% ${alive} of ${SHEETS_B}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out-map.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results-map.json'), JSON.stringify(results, null, 1));

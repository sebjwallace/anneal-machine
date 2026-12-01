// C276 · Balance on memories. See hypothesis.md.
// PART=A node run.js ; ARM=off node run.js ; ARM=0.1 node run.js ; ARM=0.2 node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const N = SIDE * SIDE, R = 8, T = 0.5, PATCH = 8, RECOVERY = 0.95, FLASH = 20, AFTER = 3000, EVERY = 250;
const AVG = 0.01, BOUND = 10, SPEEDS = [0.01, 0.05];
const PART = process.env.PART === 'A' ? 'A' : 'B', ARM = process.env.ARM || 'off';
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const median = (x) => { const s = [...x].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
const share = (sub, m) => { let n = 0; for (const c of m) n += sub.on[c]; return n / m.length; };
const count = (sub) => { let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; return n; };

// a sweep, then self-balancing (C275's rule) on cells that have gates
function step(sub, random, rate, temp, bal, avg, gated) {
  sub.sweep(random, { t: T, beta: 0, temperature: temp, tiring: rate ? { rate, recovery: RECOVERY } : null });
  if (!bal) return;
  for (const c of gated) { avg[c] += AVG * (sub.on[c] - avg[c]); sub.offset[c] = Math.max(-BOUND, Math.min(BOUND, sub.offset[c] + bal.speed * (avg[c] - bal.target))); }
}
const offsetStats = (sub, gated) => { const o = gated.map((c) => sub.offset[c]); const m = mean(o); return { spread: Math.sqrt(mean(o.map((v) => (v - m) ** 2))), atBound: o.filter((v) => Math.abs(v) >= BOUND).length }; };
const balancings = (arm) => (arm === 'off' ? [null] : SPEEDS.map((speed) => ({ target: +arm, speed })));
const label = (bal) => (bal ? `target ${bal.target}, speed ${bal.speed}` : 'off');

say(`C276 · balance on memories · C269 Part 3's sheet (100 memories of 48, patch 8, gates r ${R}, t ${T}, no rivalry; recovery ${RECOVERY}); self-balancing (C275): running average rate ${AVG}, offset += speed × (average − target), within ±${BOUND}, on cells with gates`);
const started = Date.now();

if (PART === 'A') {
  say(`Map A · one memory flashed (half held ${FLASH} sweeps), ${AFTER} sweeps after; temperature 0.35; 4 trials`);
  say(`  per row: lasts (median) · to the end · relightings (mean; trials with 2+) · others lit (mean, ever) · cells on at the end`);
  const arms = [null, ...balancings('0.1'), ...balancings('0.2')];
  for (const rate of [0, 0.02, 0.1]) for (const bal of arms) {
    const t = [];
    for (let trial = 0; trial < 4; trial++) {
      const build = makeRandom(3800000 + trial);
      const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
      const sub = buildSheet(memories, R), random = makeRandom(3810000 + trial), avg = new Float64Array(N);
      const gated = []; for (let c = 0; c < N; c++) if (sub.ownedGates[c].length) gated.push(c);
      const xi = random.below(100), X = memories[xi], anchor = X[random.below(48)];
      sub.clear(); sub.hold([...X].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, 24));
      for (let s = 0; s < FLASH; s++) step(sub, random, rate, 0.35, bal, avg, gated);
      sub.held.fill(0);
      const lit = new Uint8Array(100); let relights = 0, low = false, lasts = 0;
      for (let s = 1; s <= AFTER; s++) { // fixed number of sweeps
        step(sub, random, rate, 0.35, bal, avg, gated);
        const x = share(sub, X); if (x >= 0.25) lasts = s;
        if (x < 0.1) low = true; else if (x > 0.5 && low) { relights++; low = false; }
        if (s % 10 === 0) memories.forEach((m, i) => { if (i !== xi && !lit[i] && share(sub, m) >= 0.25) lit[i] = 1; });
      }
      t.push({ lasts, toEnd: lasts === AFTER, relights, others: lit.reduce((a, b) => a + b, 0), end: count(sub) });
    }
    const row = { rate, balancing: label(bal), lasts: median(t.map((r) => r.lasts)), toEnd: t.filter((r) => r.toEnd).length, relights: mean(t.map((r) => r.relights)), twoPlus: t.filter((r) => r.relights >= 2).length, others: mean(t.map((r) => r.others)), end: mean(t.map((r) => r.end)), trials: t };
    results.push(row);
    say(`  tiring ${String(rate).padEnd(4)} · balancing ${label(bal).padEnd(24)} | lasts ${String(row.lasts).padStart(5)} · to end ${row.toEnd} · relightings ${row.relights.toFixed(1).padStart(5)} (${row.twoPlus} with 2+) · others lit ${row.others.toFixed(1).padStart(5)} · on at end ${row.end.toFixed(0).padStart(4)}`);
  }
} else {
  say(`Map B · 40 of 100 memories flashed at staggered times (each ${FLASH} sweeps, starting within the first 200); ${AFTER} sweeps after the last release; balancing ${ARM === 'off' ? 'off' : `target ${ARM}`}; 3 sheets`);
  say(`  per row: per sheet, memories lit at the end (switched on / off over the last 1,000 sweeps) → outcome · lit memories every 500 sweeps (sheet 0)`);
  for (const bal of balancings(ARM)) {
    say(`  balancing ${label(bal)}`);
    for (const temp of [0.25, 0.35, 0.5]) for (const rate of [0, 0.02, 0.05, 0.1, 0.25]) {
      const sheets = [];
      for (let sheet = 0; sheet < 3; sheet++) {
        const build = makeRandom(3820000 + sheet);
        const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
        const sub = buildSheet(memories, R), random = makeRandom(3830000 + sheet), avg = new Float64Array(N);
        const gated = []; for (let c = 0; c < N; c++) if (sub.ownedGates[c].length) gated.push(c);
        const chosen = random.choose([...Array(100).keys()], 40);
        const flashes = chosen.map((i) => { const m = memories[i], a = m[random.below(48)]; return { start: random.below(200), cue: [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24) }; });
        const lastRelease = Math.max(...flashes.map((f) => f.start)) + FLASH;
        sub.clear();
        for (let s = 0; s < lastRelease; s++) { sub.held.fill(0); for (const f of flashes) if (s >= f.start && s < f.start + FLASH) for (const c of f.cue) { sub.held[c] = 1; sub.set(c, 1); } step(sub, random, rate, temp, bal, avg, gated); }
        sub.held.fill(0);
        let prev = memories.map((m) => share(sub, m) >= 0.25); const lits = [], ever = new Uint8Array(100); let onLate = 0, offLate = 0;
        for (let s = 1; s <= AFTER; s++) {
          step(sub, random, rate, temp, bal, avg, gated);
          if (s % EVERY === 0) {
            const st = memories.map((m) => share(sub, m) >= 0.25);
            st.forEach((v, i) => { if (v) ever[i] = 1; if (s > AFTER - 1000) { if (v && !prev[i]) onLate++; if (!v && prev[i]) offLate++; } });
            lits.push(st.filter(Boolean).length); prev = st;
          }
        }
        const lit = lits[lits.length - 1], outcome = lit >= 90 && onLate + offLate === 0 ? 'latched' : lit === 0 ? 'dark' : onLate > 0 ? 'alive' : 'still';
        sheets.push({ lit, onLate, offLate, outcome, lits, ever: ever.reduce((a, b) => a + b, 0), on: count(sub), ...(bal ? offsetStats(sub, gated) : {}) });
      }
      const row = { arm: ARM, balancing: label(bal), temp, rate, sheets, alive: sheets.filter((s) => s.outcome === 'alive').length };
      results.push(row);
      say(`    temp ${temp} · tiring ${String(rate).padEnd(4)} | ${sheets.map((s) => `${String(s.lit).padStart(3)} (+${s.onLate} −${s.offLate}) ${s.outcome}`).join(' | ')} | sheet 0: ${sheets[0].lits.filter((_, i) => (i + 1) % 2 === 0).join(', ')}${bal ? ` | offsets spread ${mean(sheets.map((s) => s.spread)).toFixed(2)}, at the bound ${sheets.map((s) => s.atBound).join('/')}` : ''}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
const tag = PART === 'A' ? 'A' : `B-${ARM}`;
fs.writeFileSync(path.join(__dirname, `out-${tag}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${tag}.json`), JSON.stringify(results, null, 1));

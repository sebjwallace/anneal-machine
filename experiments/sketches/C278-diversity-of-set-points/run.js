// C278 · Diversity of set points. See hypothesis.md.
// RIVALRY=0 node run.js ; RIVALRY=0.5 node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const N = SIDE * SIDE, R = 8, T = 0.5, PATCH = 8, RECOVERY = 0.95, TEMP = 0.35, FLASH = 20, AFTER = 3000, EVERY = 250, INHIBIT_R = 4;
const AVG = 0.01, BOUND = 10, RATES = [0, 0.02], SHEETS = 3;
const BETA = +(process.env.RIVALRY || 0);
const SPREADS = [
  { name: 'none', target: [0.2, 0.2], speed: [0.05, 0.05] },
  { name: 'narrow targets', target: [0.15, 0.25], speed: [0.05, 0.05] },
  { name: 'wide targets', target: [0.05, 0.35], speed: [0.05, 0.05] },
  { name: 'wide speeds', target: [0.2, 0.2], speed: [0.01, 0.09] },
];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const share = (sub, m) => { let n = 0; for (const c of m) n += sub.on[c]; return n / m.length; };
const count = (sub) => { let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; return n; };
const neighbours = [];
for (let c = 0; c < N; c++) { const x = c % SIDE, y = Math.floor(c / SIDE), l = []; for (let dy = -INHIBIT_R; dy <= INHIBIT_R; dy++) for (let dx = -INHIBIT_R; dx <= INHIBIT_R; dx++) if ((dx || dy) && dx * dx + dy * dy <= INHIBIT_R * INHIBIT_R) l.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE)); neighbours.push(Int32Array.from(l)); }

function step(sub, random, rate, beta, avg, gated, targets, speeds) {
  sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: rate ? { rate, recovery: RECOVERY } : null, inhibition: beta ? { neighbours, beta } : null });
  for (const c of gated) { avg[c] += AVG * (sub.on[c] - avg[c]); sub.offset[c] = Math.max(-BOUND, Math.min(BOUND, sub.offset[c] + speeds[c] * (avg[c] - targets[c]))); }
}
const corr = (a, b) => { const ma = a.reduce((x, y) => x + y, 0) / a.length, mb = b.reduce((x, y) => x + y, 0) / b.length; let s = 0, sa = 0, sb = 0; a.forEach((v, i) => { s += (v - ma) * (b[i] - mb); sa += (v - ma) ** 2; sb += (b[i] - mb) ** 2; }); return sa && sb ? s / Math.sqrt(sa * sb) : 0; };

say(`C278 · diversity of set points · C269 Part 3's sheet (100 memories of 48, patch 8, gates r ${R}, t ${T}; recovery ${RECOVERY}; temperature ${TEMP}); 40 memories flashed ${FLASH} sweeps each at staggered times; ${AFTER} sweeps after the last release; rivalry within ${INHIBIT_R} at ${BETA}; self-balancing on every cell with gates, each cell's target and speed drawn once from the spread; ${SHEETS} sheets`);
say(`per row: per sheet, memories lit at the end (switched on / off in the last 1,000 sweeps; different memories lit in that time) → label · lit memories every 500 sweeps (sheet 0) · how often a memory is lit (from sweep 1,000) against its cells' mean target: correlation`);
const started = Date.now();
for (const spread of SPREADS) for (const rate of RATES) {
  const beta = BETA;
  const sheets = [];
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const build = makeRandom(3820000 + sheet);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), random = makeRandom(3830000 + sheet), avg = new Float64Array(N);
    const gated = []; for (let c = 0; c < N; c++) if (sub.ownedGates[c].length) gated.push(c);
    const draw = makeRandom(3840000 + sheet), targets = new Float64Array(N), speeds = new Float64Array(N); // the same draws for every setting on a sheet
    for (let c = 0; c < N; c++) { const u = draw.next(), v = draw.next(); targets[c] = spread.target[0] + u * (spread.target[1] - spread.target[0]); speeds[c] = spread.speed[0] + v * (spread.speed[1] - spread.speed[0]); }
    const chosen = random.choose([...Array(100).keys()], 40);
    const flashes = chosen.map((i) => { const m = memories[i], a = m[random.below(48)]; return { start: random.below(200), cue: [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24) }; });
    const lastRelease = Math.max(...flashes.map((f) => f.start)) + FLASH;
    sub.clear();
    for (let s = 0; s < lastRelease; s++) { sub.held.fill(0); for (const f of flashes) if (s >= f.start && s < f.start + FLASH) for (const c of f.cue) { sub.held[c] = 1; sub.set(c, 1); } step(sub, random, rate, beta, avg, gated, targets, speeds); }
    sub.held.fill(0);
    let prev = memories.map((m) => share(sub, m) >= 0.25); const lits = [], late = new Uint8Array(100), litChecks = new Float64Array(100); let onLate = 0, offLate = 0, bigMove = false, checks = 0;
    for (let s = 1; s <= AFTER; s++) { // fixed number of sweeps
      step(sub, random, rate, beta, avg, gated, targets, speeds);
      if (s % EVERY === 0) {
        const st = memories.map((m) => share(sub, m) >= 0.25);
        if (s >= 1000) { checks++; st.forEach((v, i) => { if (v) litChecks[i]++; }); }
        if (s > AFTER - 1000) { let on = 0, off = 0; st.forEach((v, i) => { if (v) late[i] = 1; if (v && !prev[i]) on++; if (!v && prev[i]) off++; }); onLate += on; offLate += off; if (on >= 90 || off >= 90) bigMove = true; }
        lits.push(st.filter(Boolean).length); prev = st;
      }
    }
    const lit = lits[lits.length - 1];
    const label = lit >= 90 && onLate + offLate === 0 ? 'latched' : bigMove ? 'swinging' : lit === 0 ? 'dark' : onLate > 0 ? 'circulating' : 'still';
    const memTarget = memories.map((m) => m.reduce((a, c) => a + targets[c], 0) / m.length), often = Array.from(litChecks, (v) => v / checks);
    sheets.push({ lit, onLate, offLate, different: late.reduce((a, b) => a + b, 0), label, lits, on: count(sub), targetCorr: corr(often, memTarget), alwaysLit: often.filter((v) => v === 1).length, neverLit: often.filter((v) => v === 0).length });
  }
  results.push({ spread: spread.name, beta, rate, sheets });
  say(`  ${spread.name.padEnd(14)} · tiring ${String(rate).padEnd(4)} | ${sheets.map((s) => `${String(s.lit).padStart(3)} (+${s.onLate} −${s.offLate}; ${s.different}) ${s.label}`).join(' | ')} | sheet 0: ${sheets[0].lits.filter((_, i) => (i + 1) % 2 === 0).join(', ')} | lit-often vs target: ${sheets.map((s) => s.targetCorr.toFixed(2)).join('/')} · always lit ${sheets.map((s) => s.alwaysLit).join('/')} · never ${sheets.map((s) => s.neverLit).join('/')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-rivalry-${BETA}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-rivalry-${BETA}.json`), JSON.stringify(results, null, 1));

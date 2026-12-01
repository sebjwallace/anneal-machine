// C277 · Balance, rivalry and memories. See hypothesis.md.
// ARM=off node run.js ; ARM=slow node run.js ; ARM=fast node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const N = SIDE * SIDE, R = 8, T = 0.5, PATCH = 8, RECOVERY = 0.95, TEMP = 0.35, FLASH = 20, AFTER = 3000, EVERY = 250, INHIBIT_R = 4;
const AVG = 0.01, BOUND = 10, BETAS = [0, 0.25, 0.5, 1], RATES = [0, 0.02, 0.1], SHEETS = 3;
const ARMS = { off: null, slow: { target: 0.1, speed: 0.01 }, fast: { target: 0.2, speed: 0.05 } };
const ARM = process.env.ARM || 'off', bal = ARMS[ARM];
const EXTRA = !!process.env.EXTRA_VIEW; // added after the runs (disclosed): rerun rivalry 0.5, tiring 0.02, sheet 0 of ARM=fast with recording; deterministic, readings unchanged
const viewer = { side: SIDE, every: 10, memories: null, frames: [] };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const share = (sub, m) => { let n = 0; for (const c of m) n += sub.on[c]; return n / m.length; };
const count = (sub) => { let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; return n; };
const neighbours = [];
for (let c = 0; c < N; c++) { const x = c % SIDE, y = Math.floor(c / SIDE), l = []; for (let dy = -INHIBIT_R; dy <= INHIBIT_R; dy++) for (let dx = -INHIBIT_R; dx <= INHIBIT_R; dx++) if ((dx || dy) && dx * dx + dy * dy <= INHIBIT_R * INHIBIT_R) l.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE)); neighbours.push(Int32Array.from(l)); }

function step(sub, random, rate, beta, avg, gated) {
  sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: rate ? { rate, recovery: RECOVERY } : null, inhibition: beta ? { neighbours, beta } : null });
  if (!bal) return;
  for (const c of gated) { avg[c] += AVG * (sub.on[c] - avg[c]); sub.offset[c] = Math.max(-BOUND, Math.min(BOUND, sub.offset[c] + bal.speed * (avg[c] - bal.target))); }
}

say(`C277 · balance, rivalry and memories · C269 Part 3's sheet (100 memories of 48, patch 8, gates r ${R}, t ${T}; recovery ${RECOVERY}; temperature ${TEMP}); 40 memories flashed ${FLASH} sweeps each at staggered times; ${AFTER} sweeps after the last release; rivalry within ${INHIBIT_R} at β; self-balancing ${bal ? `target ${bal.target}, speed ${bal.speed}` : 'off'}; ${SHEETS} sheets`);
say(`per row: per sheet, memories lit at the end (switched on / off in the last 1,000 sweeps; different memories lit in that time) → label · lit memories every 500 sweeps (sheet 0)`);
const started = Date.now();
for (const beta of EXTRA ? [0.5] : BETAS) for (const rate of EXTRA ? [0.02] : RATES) {
  const sheets = [];
  for (let sheet = 0; sheet < (EXTRA ? 1 : SHEETS); sheet++) {
    const build = makeRandom(3820000 + sheet);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), random = makeRandom(3830000 + sheet), avg = new Float64Array(N);
    const gated = []; for (let c = 0; c < N; c++) if (sub.ownedGates[c].length) gated.push(c);
    const chosen = random.choose([...Array(100).keys()], 40);
    const flashes = chosen.map((i) => { const m = memories[i], a = m[random.below(48)]; return { start: random.below(200), cue: [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24) }; });
    const lastRelease = Math.max(...flashes.map((f) => f.start)) + FLASH;
    sub.clear();
    for (let s = 0; s < lastRelease; s++) { sub.held.fill(0); for (const f of flashes) if (s >= f.start && s < f.start + FLASH) for (const c of f.cue) { sub.held[c] = 1; sub.set(c, 1); } step(sub, random, rate, beta, avg, gated); }
    sub.held.fill(0);
    let prev = memories.map((m) => share(sub, m) >= 0.25); const lits = [], late = new Uint8Array(100); let onLate = 0, offLate = 0, bigMove = false;
    for (let s = 1; s <= AFTER; s++) { // fixed number of sweeps
      step(sub, random, rate, beta, avg, gated);
      if (EXTRA && s > AFTER - 1500 && s % viewer.every === 0) { const b = Buffer.alloc(N / 8); for (let c = 0; c < N; c++) if (sub.on[c]) b[c >> 3] |= 1 << (c & 7); viewer.frames.push(b.toString('base64')); if (!viewer.memories) viewer.memories = memories; }
      if (s % EVERY === 0) {
        const st = memories.map((m) => share(sub, m) >= 0.25);
        if (s > AFTER - 1000) { let on = 0, off = 0; st.forEach((v, i) => { if (v) late[i] = 1; if (v && !prev[i]) on++; if (!v && prev[i]) off++; }); onLate += on; offLate += off; if (on >= 90 || off >= 90) bigMove = true; }
        lits.push(st.filter(Boolean).length); prev = st;
      }
    }
    const lit = lits[lits.length - 1];
    const label = lit >= 90 && onLate + offLate === 0 ? 'latched' : bigMove ? 'swinging' : lit === 0 ? 'dark' : onLate > 0 ? 'circulating' : 'still';
    sheets.push({ lit, onLate, offLate, different: late.reduce((a, b) => a + b, 0), label, lits, on: count(sub) });
  }
  results.push({ arm: ARM, beta, rate, sheets });
  say(`  rivalry ${String(beta).padEnd(4)} · tiring ${String(rate).padEnd(4)} | ${sheets.map((s) => `${String(s.lit).padStart(3)} (+${s.onLate} −${s.offLate}; ${s.different}) ${s.label}`).join(' | ')} | sheet 0: ${sheets[0].lits.filter((_, i) => (i + 1) % 2 === 0).join(', ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
if (EXTRA) { fs.writeFileSync(path.join(__dirname, 'out-extra-view.txt'), out.join('\n') + '\n'); fs.writeFileSync(path.join(__dirname, 'viewer-data.json'), JSON.stringify(viewer)); } else {
fs.writeFileSync(path.join(__dirname, `out-${ARM}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${ARM}.json`), JSON.stringify(results, null, 1)); }

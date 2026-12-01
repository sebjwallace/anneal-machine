// C269 · Part 3 · diagnostic added after map.js ran (disclosed in findings.md): Map B at tiring 0.02 (the only band with
// activity left at 1,000), run to 3,000 sweeps after the last release, counting memories switching on and switching off
// (a quarter on) separately between checks every 250 sweeps. Same sheets and draws as map.js. node diag-map.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');
const N = SIDE * SIDE, FLASH = 20, AFTER = 3000, EVERY = 250, out = [];
const share = (sub, m) => { let n = 0; for (const c of m) n += sub.on[c]; return n / m.length; };
for (const temp of [0.25, 0.35, 0.5]) for (let sheet = 0; sheet < 3; sheet++) {
  const build = makeRandom(3820000 + sheet);
  const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, 8));
  const sub = buildSheet(memories, 8), random = makeRandom(3830000 + sheet);
  const chosen = random.choose([...Array(100).keys()], 40);
  const flashes = chosen.map((i) => { const m = memories[i], a = m[random.below(48)]; return { start: random.below(200), cue: [...m].sort((p, q) => distance(p, a) - distance(q, a)).slice(0, 24) }; });
  const lastRelease = Math.max(...flashes.map((f) => f.start)) + FLASH;
  const opts = { t: 0.5, beta: 0, temperature: temp, tiring: { rate: 0.02, recovery: 0.95 } };
  sub.clear();
  for (let s = 0; s < lastRelease; s++) { sub.held.fill(0); for (const f of flashes) if (s >= f.start && s < f.start + FLASH) for (const c of f.cue) { sub.held[c] = 1; sub.set(c, 1); } sub.sweep(random, opts); }
  sub.held.fill(0);
  let prev = memories.map((m) => share(sub, m) >= 0.25); const row = [];
  for (let s = 1; s <= AFTER; s++) {
    sub.sweep(random, opts);
    if (s % EVERY === 0) { const st = memories.map((m) => share(sub, m) >= 0.25); let on = 0, off = 0; st.forEach((v, i) => { if (v && !prev[i]) on++; if (!v && prev[i]) off++; }); let cells = 0; for (let c = 0; c < N; c++) cells += sub.on[c]; row.push(`${s}: ${st.filter(Boolean).length} lit (+${on} −${off}) ${cells}`); prev = st; }
  }
  out.push(`temp ${temp} · sheet ${sheet} | ${row.join(' | ')}`);
}
console.log(out.join('\n')); fs.writeFileSync(path.join(__dirname, 'out-diag-map.txt'), out.join('\n') + '\n');

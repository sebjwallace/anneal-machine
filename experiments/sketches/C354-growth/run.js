// C354 · Growth (backlog B-72, revisited). Each particle freezes when its own motion settles and then spawns children of the next generation; frozen parents still act on moving particles. See hypothesis.md.
// GENOME=layered|clumping|shells|random<k> node run.js → out-<genome>.txt, results-<genome>.json; states and snapshots to /tmp/c354-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.03;
const FOUNDERS = 20, KIDS = 4, NMAX = 420, MAXSTEPS = 4000, MINAGE = 60, WIN = 30, FREEZE = 0.1, BIRTH = 0.035, REACH = [0.3, 0.15, 0.075], SNAPS = [100, 300, 700, 1500];
const GEN = process.env.GENOME || 'layered';
const POS_DIR = '/tmp/c354-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const triF = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0);
// genome: T[a][b] list of terms { a, lo, hi }
const T = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => []));
const add = (a, b, s, lo, hi) => { T[a][b].push({ a: s, lo, hi }); if (a !== b) T[b][a].push({ a: s, lo, hi }); };
if (GEN === 'layered') { add(0, 0, -0.3, 0.03, 0.3); add(0, 1, 0.5, 0.03, 0.15); add(1, 1, -0.3, 0.03, 0.1); add(1, 2, 0.5, 0.03, 0.075); add(2, 2, -0.3, 0.03, 0.06); add(0, 2, -0.3, 0.03, 0.075); }
else if (GEN === 'clumping') { for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) add(a, b, 0.5, 0.03, REACH[b]); }
else if (GEN === 'shells') { add(0, 0, -0.3, 0.03, 0.3); add(0, 1, -0.5, 0.03, 0.06); add(0, 1, 0.5, 0.06, 0.15); add(1, 1, -0.2, 0.03, 0.06); add(1, 2, -0.5, 0.03, 0.04); add(1, 2, 0.5, 0.04, 0.075); add(2, 2, -0.2, 0.03, 0.05); }
else if (GEN.startsWith('random')) {
  const r = makeRandom(35400001 + Number(GEN.slice(6)) * 1000);
  for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) {
    const R = REACH[b], s = (r.next() < 0.5 ? 1 : -1) * Math.exp(Math.log(0.05) + r.next() * Math.log(20)), lo = 0.03 + r.next() * (R / 2 - 0.03 > 0 ? R / 2 - 0.03 : 0), hi = Math.max(lo + 0.02, lo + r.next() * (R - lo));
    add(a, b, s, lo, Math.min(hi, R));
  }
} else throw new Error('unknown genome');
const RMAX = Math.max(...T.flat(2).map((t) => t.hi), RS);

const r = makeRandom(35450001);
const x = new Float64Array(NMAX), y = new Float64Array(NMAX), vx = new Float64Array(NMAX), vy = new Float64Array(NMAX), gen = new Uint8Array(NMAX), frozen = new Uint8Array(NMAX), born = new Int32Array(NMAX), peak = new Float64Array(NMAX), froze = new Int32Array(NMAX).fill(-1);
const hist = Array.from({ length: NMAX }, () => []);
let n = 0;
for (let i = 0; i < FOUNDERS; i++) { x[n] = r.next(); y[n] = r.next(); gen[n] = 0; born[n] = 0; n++; }
const fx = new Float64Array(NMAX), fy = new Float64Array(NMAX), snaps = {}; let steps = 0;
const snap = () => Array.from({ length: n }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), gen[i], frozen[i]]);
const t0 = Date.now();
while (steps < MAXSTEPS) { // bounded
  fx.fill(0, 0, n); fy.fill(0, 0, n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    if (frozen[i] && frozen[j]) continue;
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
    let f = space(d); for (const t of T[gen[i]][gen[j]]) f += triF(d, t.lo, t.hi, t.a);
    f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  let moving = 0; const newborn = [];
  for (let i = 0; i < n; i++) {
    if (frozen[i]) continue; moving++;
    vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
    x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1;
    const sp = Math.hypot(vx[i], vy[i]); peak[i] = Math.max(peak[i], sp); const h = hist[i]; h.push(sp); if (h.length > WIN) h.shift();
    if (steps - born[i] >= MINAGE && h.length === WIN && h.reduce((a, b) => a + b, 0) / WIN < FREEZE * peak[i]) { frozen[i] = 1; vx[i] = vy[i] = 0; froze[i] = steps; if (gen[i] < 2) newborn.push(i); }
  }
  for (const p of newborn) for (let k = 0; k < KIDS && n < NMAX; k++) { const a = 2 * Math.PI * r.next(); x[n] = ((x[p] + BIRTH * Math.cos(a)) % 1 + 1) % 1; y[n] = ((y[p] + BIRTH * Math.sin(a)) % 1 + 1) % 1; gen[n] = gen[p] + 1; born[n] = steps; n++; moving++; }
  steps++;
  if (SNAPS.includes(steps)) snaps[steps] = snap();
  if (moving === 0) break;
}
const ids = (g) => [...Array(n).keys()].filter((i) => gen[i] === g);
const spacing = (g) => { const m = ids(g); if (m.length < 2) return 0; return m.reduce((t, i) => t + Math.min(...m.filter((j) => j !== i).map((j) => Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])))), 0) / m.length; };
const per = [0, 1, 2].map((g) => { const m = ids(g), fz = m.filter((i) => frozen[i]).map((i) => froze[i]); return { born: m.length, frozen: fz.length, first: fz.length ? Math.min(...fz) : null, last: fz.length ? Math.max(...fz) : null, spacing: spacing(g) }; });
const overlap = per[1].first !== null && per[0].last !== null && per[1].first < per[0].last;
const res = { genome: GEN, terms: T.map((row) => row.map((ts) => ts.map((t) => ({ a: +t.a.toFixed(3), lo: +t.lo.toFixed(3), hi: +t.hi.toFixed(3) })))), steps, total: n, per, overlap, seconds: (Date.now() - t0) / 1000 };
fs.writeFileSync(path.join(POS_DIR, `${GEN}.json`), JSON.stringify({ end: snap(), snaps, steps }));
say(`C354 · ${GEN} · ${steps} steps · ${n} particles · overlap ${overlap} · ${res.seconds.toFixed(0)} s`);
per.forEach((q, g) => say(`  g${g}: born ${q.born} · frozen ${q.frozen} · freezes from ${q.first} to ${q.last} · spacing ${q.spacing.toFixed(3)}`));
for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) say(`  g${a}–g${b}: ${T[a][b].map((t) => `${t.a >= 0 ? '+' : '−'}${Math.abs(t.a).toFixed(2)} ${t.lo.toFixed(3)}–${t.hi.toFixed(3)}`).join(', ') || 'none'}`);
fs.writeFileSync(path.join(__dirname, `results-${GEN}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${GEN}.txt`), out.join('\n') + '\n');

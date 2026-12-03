// C355 · Birth in the genome (backlogs B-72, B-87). C354's settle-freeze-spawn with headings, one-sided sensing, and birth genes per kind (children, birth angle, spread, child turn, child kind). See hypothesis.md.
// GENOME=halo|ring|cell|branch|random<k> node run.js → out-<genome>.txt, results-<genome>.json; states and snapshots to /tmp/c355-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.03, ROT = 25;
const NMAX = 420, MAXSTEPS = 4000, MINAGE = 60, WIN = 30, FREEZE = 0.1, BIRTH = 0.035, SNAPS = [100, 300, 700, 1500];
const GEN = process.env.GENOME || 'ring', deg = (v) => v * Math.PI / 180;
const POS_DIR = '/tmp/c355-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const triF = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0);
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2;

// ---- genome: K kinds; T[a][b] terms { a, lo, hi, s: [angle a senses b, angle b senses a] }; B[k] birth genes; founders; depth limit
let K, T, B, FOUND, FKIND, DEPTH, RANDOM_DIR = false;
const mk = (k) => { K = k; T = Array.from({ length: K }, () => Array.from({ length: K }, () => [])); B = Array.from({ length: K }, () => ({ kids: 0, beta: 0, spread: 0, turn: 0, child: 0 })); };
const add = (a, b, s, lo, hi, sa = null, sb = null) => { T[a][b].push({ a: s, lo, hi, s: [sa, sb] }); if (a !== b) T[b][a].push({ a: s, lo, hi, s: [sb, sa] }); };
if (GEN === 'halo') {
  mk(3); FOUND = 20; FKIND = 0; DEPTH = 2; RANDOM_DIR = true;
  add(0, 0, -0.3, 0.03, 0.3); add(0, 1, 0.5, 0.03, 0.15); add(1, 1, -0.3, 0.03, 0.1); add(1, 2, 0.5, 0.03, 0.075); add(2, 2, -0.3, 0.03, 0.06); add(0, 2, -0.3, 0.03, 0.075);
  B[0] = { kids: 4, beta: 0, spread: 0, turn: 0, child: 1 }; B[1] = { kids: 4, beta: 0, spread: 0, turn: 0, child: 2 };
} else if (GEN === 'ring') {
  mk(2); FOUND = 20; FKIND = 1; DEPTH = 6;
  add(1, 1, -0.3, 0.03, 0.3); add(0, 0, 1, 0.035, 0.1, deg(90), deg(90));
  B[1] = { kids: 1, beta: 0, spread: 0, turn: 0, child: 0 }; B[0] = { kids: 1, beta: deg(30), spread: 0, turn: deg(30), child: 0 };
} else if (GEN === 'cell') {
  mk(2); FOUND = 20; FKIND = 1; DEPTH = 1;
  add(1, 1, -0.3, 0.03, 0.3); add(0, 0, 1, 0.035, 0.1, deg(90), deg(90)); add(0, 1, 0.5, 0.035, 0.1, deg(90), null);
  B[1] = { kids: 6, beta: 0, spread: deg(60), turn: deg(90), child: 0 };
} else if (GEN === 'branch') {
  mk(1); FOUND = 6; FKIND = 0; DEPTH = 5;
  add(0, 0, 0.3, 0.03, 0.07); add(0, 0, -0.1, 0.07, 0.2);
  B[0] = { kids: 2, beta: 0, spread: deg(60), turn: 0, child: 0 };
} else if (GEN.startsWith('random')) {
  const r = makeRandom(35500001 + Number(GEN.slice(6)) * 1000); mk(3); FOUND = 12; FKIND = 0; DEPTH = 4;
  for (let k = 0; k < K; k++) B[k] = { kids: Math.floor(r.next() * 5), beta: 2 * Math.PI * r.next(), spread: deg(90) * r.next(), turn: 2 * Math.PI * r.next(), child: Math.floor(r.next() * K) };
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) {
    const s = (r.next() < 0.5 ? 1 : -1) * Math.exp(Math.log(0.02) + r.next() * Math.log(50)), lo = 0.035 + r.next() * 0.085, hi = lo + 0.03 + r.next() * 0.12;
    const sa = r.next() < 0.5 ? null : 2 * Math.PI * r.next(), sb = r.next() < 0.5 ? null : 2 * Math.PI * r.next();
    add(a, b, s, lo, hi, sa, a === b ? sa : sb);
  }
} else throw new Error('unknown genome');
const RMAX = Math.max(...T.flat(2).map((t) => t.hi), RS);

// ---- world
const r = makeRandom(35550001);
const x = new Float64Array(NMAX), y = new Float64Array(NMAX), vx = new Float64Array(NMAX), vy = new Float64Array(NMAX), th = new Float64Array(NMAX), kind = new Uint8Array(NMAX), depth = new Uint8Array(NMAX), lineage = new Int32Array(NMAX);
const frozen = new Uint8Array(NMAX), born = new Int32Array(NMAX), peak = new Float64Array(NMAX), froze = new Int32Array(NMAX).fill(-1), hist = Array.from({ length: NMAX }, () => []);
let n = 0;
for (let i = 0; i < FOUND; i++) { x[n] = r.next(); y[n] = r.next(); th[n] = 2 * Math.PI * r.next(); kind[n] = FKIND; depth[n] = 0; lineage[n] = n; n++; }
const fx = new Float64Array(NMAX), fy = new Float64Array(NMAX), tq = new Float64Array(NMAX), snaps = {}; let steps = 0;
const snap = () => Array.from({ length: n }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3), frozen[i], lineage[i]]);
const t0 = Date.now();
while (steps < MAXSTEPS) { // bounded
  fx.fill(0, 0, n); fy.fill(0, 0, n); tq.fill(0, 0, n);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    if (frozen[i] && frozen[j]) continue;
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
    let fr = space(d);
    for (const t of T[kind[i]][kind[j]]) {
      if (d >= t.hi) continue;
      const F0 = triF(d, t.lo, t.hi, t.a), U0 = triU(d, t.lo, t.hi, t.a), si = t.s[0], sj = t.s[1];
      if (si === null && sj === null) { fr += F0; continue; }
      const b = Math.atan2(dy, dx), ai = b - th[i] - (si ?? 0), aj = b + Math.PI - th[j] - (sj ?? 0), m = (si !== null) + (sj !== null);
      const G = ((si !== null ? g1(ai) : 0) + (sj !== null ? g1(aj) : 0)) / m, Gd = ((si !== null ? g1d(ai) : 0) + (sj !== null ? g1d(aj) : 0)) / m;
      fr += F0 * G;
      const sx = -U0 * Gd * dy / (d * d) * SCALE, sy = U0 * Gd * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
      if (si !== null) tq[i] -= U0 * g1d(ai) / m * SCALE;
      if (sj !== null) tq[j] -= U0 * g1d(aj) / m * SCALE;
    }
    const f = fr * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  let moving = 0; const newborn = [];
  for (let i = 0; i < n; i++) {
    if (frozen[i]) continue; moving++;
    vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
    x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; th[i] -= ROT * DT * tq[i] * FORCE;
    const sp = Math.hypot(vx[i], vy[i]); peak[i] = Math.max(peak[i], sp); const h = hist[i]; h.push(sp); if (h.length > WIN) h.shift();
    if (steps - born[i] >= MINAGE && h.length === WIN && h.reduce((a, b) => a + b, 0) / WIN <= FREEZE * peak[i]) { frozen[i] = 1; vx[i] = vy[i] = 0; froze[i] = steps; if (depth[i] < DEPTH && B[kind[i]].kids > 0) newborn.push(i); }
  }
  for (const p of newborn) {
    const g = B[kind[p]];
    for (let c = 0; c < g.kids && n < NMAX; c++) {
      const off = RANDOM_DIR ? 2 * Math.PI * r.next() : g.beta + (c - (g.kids - 1) / 2) * g.spread, dir = th[p] + off;
      x[n] = ((x[p] + BIRTH * Math.cos(dir)) % 1 + 1) % 1; y[n] = ((y[p] + BIRTH * Math.sin(dir)) % 1 + 1) % 1; th[n] = dir + g.turn;
      kind[n] = g.child; depth[n] = depth[p] + 1; lineage[n] = lineage[p]; born[n] = steps; n++; moving++;
    }
  }
  steps++;
  if (SNAPS.includes(steps)) snaps[steps] = snap();
  if (moving === 0) break;
}
// ---- readings per lineage
const T2 = 2 * Math.PI, circ = (m, v) => Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * v[i]), 0), m.reduce((t, i) => t + Math.cos(T2 * v[i]), 0)) / T2;
const lins = [...Array(FOUND).keys()].map((f) => {
  const m = [...Array(n).keys()].filter((i) => lineage[i] === f), desc = m.filter((i) => i !== f);
  const spread = desc.length ? desc.reduce((t, i) => t + Math.hypot(wrap(x[i] - x[f]), wrap(y[i] - y[f])), 0) / desc.length : 0;
  const walls = desc.filter((i) => kind[i] === 0); let round = 0, rad = 0, filled = false;
  if (walls.length >= 3) {
    const cx = circ(walls, x), cy = circ(walls, y); let ro = 0, k = 0;
    for (const i of walls) { const rx = wrap(cx - x[i]), ry = wrap(cy - y[i]), rr = Math.hypot(rx, ry); rad += rr; if (rr < 0.005) continue; ro += Math.sin(Math.atan2(ry, rx) - th[i]); k++; }
    round = k ? ro / k : 0; rad /= walls.length; filled = Math.hypot(wrap(x[f] - cx), wrap(y[f] - cy)) < 0.8 * rad;
  }
  return { size: m.length, walls: walls.length, spread, round, filled };
});
const fz0 = [...Array(FOUND).keys()].filter((i) => frozen[i]).map((i) => froze[i]), fzc = [...Array(n).keys()].filter((i) => i >= FOUND && frozen[i]).map((i) => froze[i]);
const overlap = fz0.length && fzc.length ? Math.min(...fzc) < Math.max(...fz0) : false;
const mean = (v) => v.reduce((a, b) => a + b, 0) / (v.length || 1);
const six = lins.filter((q) => q.walls >= 6);
const res = { genome: GEN, steps, total: n, overlap, meanSpread: mean(lins.map((q) => q.spread)), ringShare: six.length ? six.filter((q) => Math.abs(q.round) >= 0.8).length / six.length : 0, filledShare: lins.length ? lins.filter((q) => q.filled && Math.abs(q.round) >= 0.8).length / lins.length : 0, lineages: lins, birth: B.map((g) => ({ ...g, beta: Math.round(g.beta * 180 / Math.PI), spread: Math.round(g.spread * 180 / Math.PI), turn: Math.round(g.turn * 180 / Math.PI) })), seconds: (Date.now() - t0) / 1000 };
fs.writeFileSync(path.join(POS_DIR, `${GEN}.json`), JSON.stringify({ end: snap(), snaps, steps }));
say(`C355 · ${GEN} · ${steps} steps · ${n} particles · overlap ${overlap} · ${res.seconds.toFixed(0)} s · mean lineage spread ${res.meanSpread.toFixed(3)} · rings (of lineages with 6+ walls) ${(100 * res.ringShare).toFixed(0)} % · filled ${(100 * res.filledShare).toFixed(0)} %`);
say(`  birth: ${res.birth.map((g, k) => `k${k}: ${g.kids} kids β ${g.beta}° spread ${g.spread}° turn ${g.turn}° → k${g.child}`).join(' | ')}`);
fs.writeFileSync(path.join(__dirname, `results-${GEN}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${GEN}.txt`), out.join('\n') + '\n');

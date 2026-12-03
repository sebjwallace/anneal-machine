// C353 · Tissues (backlogs B-87, B-78, B-72). C352's cells (wall, core) plus a pull between cells: wall–wall long weak term, or a coat kind sensed outward by the wall. Several terms per pair. See hypothesis.md.
// ARM=control|wall-long|coat-glue|coat-long W=0.05 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c353-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, ROT = 25;
const ARM = process.env.ARM || 'control', W = Number(process.env.W ?? 0.05), TAG = process.env.TAG || ARM;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, SEEDS = [1, 2, 3, 4], LINK = 0.1;
const POS_DIR = '/tmp/c353-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const triF = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0), spaceU = (d) => (d < RS ? S * RS / 2 * (1 - d / RS) ** 2 : 0);
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2, deg = (v) => v * Math.PI / 180;
// kinds: 0 wall, 1 core, 2 coat. TERMS[a][b]: list of { a, lo, hi, s: [angle at which kind a senses b (or null), angle at which b senses a (or null)] } (stored for a ≤ b; mirrored below)
const K = 3, T = Array.from({ length: K }, () => Array.from({ length: K }, () => []));
const add = (a, b, t) => { T[a][b].push(t); if (a !== b) T[b][a].push({ ...t, s: [t.s[1], t.s[0]] }); };
add(0, 0, { a: 1, lo: 0.035, hi: 0.1, s: [deg(90), deg(90)] });
add(1, 1, { a: 1, lo: 0.035, hi: 0.1, s: [null, null] });
add(0, 1, { a: 0.5, lo: 0.035, hi: 0.1, s: [deg(90), null] });
if (ARM === 'wall-long') add(0, 0, { a: W, lo: 0.1, hi: 0.25, s: [null, null] });
if (ARM.startsWith('coat')) {
  add(0, 2, { a: 0.5, lo: 0.035, hi: 0.1, s: [deg(270), null] });
  if (ARM === 'coat-glue') add(2, 2, { a: 1, lo: 0.035, hi: 0.1, s: [null, null] });
  if (ARM === 'coat-long') add(2, 2, { a: W, lo: 0.1, hi: 0.25, s: [null, null] });
}
const RMAX = Math.max(...T.flat(2).map((t) => t.hi));
const COUNTS = ARM.startsWith('coat') ? [240, 80, 80] : [300, 100, 0];

function runOne(seed) {
  const r = makeRandom(35200001 + seed * 1000);
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); th[i] = 2 * Math.PI * r.next(); kind[i] = i < COUNTS[0] ? 0 : i < COUNTS[0] + COUNTS[1] ? 1 : 2; }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = [], energies = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0); let E = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
      let fr = space(d), e = spaceU(d);
      for (const t of T[kind[i]][kind[j]]) {
        if (d >= t.hi) continue;
        const F0 = triF(d, t.lo, t.hi, t.a), U0 = triU(d, t.lo, t.hi, t.a), si = t.s[0], sj = t.s[1];
        if (si === null && sj === null) { fr += F0; e += U0; continue; }
        const b = Math.atan2(dy, dx), ai = b - th[i] - (si ?? 0), aj = b + Math.PI - th[j] - (sj ?? 0), n = (si !== null) + (sj !== null);
        const G = ((si !== null ? g1(ai) : 0) + (sj !== null ? g1(aj) : 0)) / n, Gd = ((si !== null ? g1d(ai) : 0) + (sj !== null ? g1d(aj) : 0)) / n;
        fr += F0 * G; e += U0 * G;
        const sx = -U0 * Gd * dy / (d * d) * SCALE, sy = U0 * Gd * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
        if (si !== null) tq[i] -= U0 * g1d(ai) / n * SCALE;
        if (sj !== null) tq[j] -= U0 * g1d(aj) / n * SCALE;
      }
      E += e * SCALE;
      const f = fr * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0;
    for (let i = 0; i < N; i++) {
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
      x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]);
      th[i] -= ROT * DT * tq[i] * FORCE;
    }
    if (steps % 100 === 0) energies.push(+E.toFixed(4));
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  // cells (C352's reading)
  const walls = [...Array(N).keys()].filter((i) => kind[i] === 0), cores = [...Array(N).keys()].filter((i) => kind[i] === 1);
  const cp = new Map(walls.map((i) => [i, i])), cf = (q) => { while (cp.get(q) !== q) { cp.set(q, cp.get(cp.get(q))); q = cp.get(q); } return q; };
  for (let a = 0; a < walls.length; a++) for (let b = a + 1; b < walls.length; b++) { const i = walls[a], j = walls[b]; if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < 0.05) cp.set(cf(i), cf(j)); }
  const cg = new Map(); for (const i of walls) { const q = cf(i); if (!cg.has(q)) cg.set(q, []); cg.get(q).push(i); }
  const TT = 2 * Math.PI, cells = [];
  for (const m of cg.values()) if (m.length >= 4) {
    const cx = Math.atan2(m.reduce((t, i) => t + Math.sin(TT * x[i]), 0), m.reduce((t, i) => t + Math.cos(TT * x[i]), 0)) / TT, cy = Math.atan2(m.reduce((t, i) => t + Math.sin(TT * y[i]), 0), m.reduce((t, i) => t + Math.cos(TT * y[i]), 0)) / TT;
    let ro = 0, rad = 0, n = 0; for (const i of m) { const rx = wrap(cx - x[i]), ry = wrap(cy - y[i]), rr = Math.hypot(rx, ry); rad += rr; if (rr < 0.005) continue; ro += Math.sin(Math.atan2(ry, rx) - th[i]); n++; }
    if (!n || ro / n < 0.8) continue;
    rad /= m.length; let nc = 0; for (const k of cores) if (Math.hypot(wrap(x[k] - cx), wrap(y[k] - cy)) < 0.8 * rad) nc++;
    cells.push({ cx, cy, rad, cores: nc });
  }
  // tissues: cells linked when centres within LINK
  const tp = cells.map((_, k) => k), tf = (q) => { while (tp[q] !== q) { tp[q] = tp[tp[q]]; q = tp[q]; } return q; };
  for (let a = 0; a < cells.length; a++) for (let b = a + 1; b < cells.length; b++) if (Math.hypot(wrap(cells[a].cx - cells[b].cx), wrap(cells[a].cy - cells[b].cy)) < LINK) tp[tf(a)] = tf(b);
  const gs = new Map(); cells.forEach((_, k) => gs.set(tf(k), (gs.get(tf(k)) || 0) + 1));
  const groups = [...gs.values()], big = groups.filter((q) => q >= 3), inBig = big.reduce((a, b) => a + b, 0);
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const e300 = energies[3] ?? energies[energies.length - 1], eEnd = energies[energies.length - 1];
  const res = { seed, steps, settled, cells: cells.length, filledShare: cells.length ? cells.filter((c) => c.cores > 0).length / cells.length : 0, inTissues: cells.length ? inBig / cells.length : 0, tissues: big.length, largest: Math.max(0, ...groups), empty: 1 - o5.size / 25, energyRose: eEnd > e300 + 1e-9, energies };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]) }));
  say(`${TAG.padEnd(14)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · cells ${cells.length} (filled ${(100 * res.filledShare).toFixed(0)} %) · in tissues of 3+ ${(100 * res.inTissues).toFixed(0)} % · tissues ${big.length} · largest ${res.largest} · empty ${res.empty.toFixed(2)} · energy ${e300} → ${eEnd}`);
  return res;
}
const t0 = Date.now();
say(`C353 · ${TAG} · arm ${ARM} · w ${W} · counts ${COUNTS.join('/')}`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

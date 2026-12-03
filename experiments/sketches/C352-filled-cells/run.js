// C352 · Filled cells (backlogs B-87, B-72). Two kinds: walls (sense own kind to the side: rings) and cores (clump); the wall pulls the core where it senses it. See hypothesis.md.
// PSI=90|270|none C=0.5 RATIO=3 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c352-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, LO = 0.035, HI = 0.1, ROT = 25;
const PSI = process.env.PSI === undefined || process.env.PSI === 'none' ? null : Number(process.env.PSI) * Math.PI / 180;
const C = Number(process.env.C ?? 0.5), RATIO = Number(process.env.RATIO ?? 3), TAG = process.env.TAG || 'inside';
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, SEEDS = [1, 2, 3, 4];
const POS_DIR = '/tmp/c352-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const triF = (d, a) => { if (d <= LO || d >= HI) return 0; const u = (d - LO) / (HI - LO); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, a) => { if (d >= HI) return 0; const L = HI - LO, u = Math.max(0, (d - LO) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0), spaceU = (d) => (d < RS ? S * RS / 2 * (1 - d / RS) ** 2 : 0);
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2;
// genes: strength A[a][b]; sensing angle SENSE[a][b] = angle at which kind a senses kind b (null: no angle)
const A = [[1, C], [C, 1]], SENSE = [[Math.PI / 2, PSI], [null, null]];

function runOne(seed) {
  const r = makeRandom(35200001 + seed * 1000), nWall = Math.round(N * RATIO / (RATIO + 1));
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); th[i] = 2 * Math.PI * r.next(); kind[i] = i < nWall ? 0 : 1; }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = [], energies = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0); let E = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= HI) continue;
      const ki = kind[i], kj = kind[j], a = A[ki][kj], si = SENSE[ki][kj], sj = SENSE[kj][ki];
      let fr = space(d), e = spaceU(d);
      const F0 = triF(d, a), U0 = triU(d, a);
      if (si === null && sj === null) { fr += F0; e += U0; }
      else {
        const b = Math.atan2(dy, dx), ai = b - th[i] - (si ?? 0), aj = b + Math.PI - th[j] - (sj ?? 0), n = (si !== null) + (sj !== null);
        const G = ((si !== null ? g1(ai) : 0) + (sj !== null ? g1(aj) : 0)) / n, Gd = ((si !== null ? g1d(ai) : 0) + (sj !== null ? g1d(aj) : 0)) / n; // average over the sides that sense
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
  // rings and their cores
  const cp = Int32Array.from({ length: N }, (_, i) => i), cf = (q) => { while (cp[q] !== q) { cp[q] = cp[cp[q]]; q = cp[q]; } return q; };
  for (let i = 0; i < nWall; i++) for (let j = i + 1; j < nWall; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < 0.05) cp[cf(i)] = cf(j);
  const cg = new Map(); for (let i = 0; i < nWall; i++) { const q = cf(i); if (!cg.has(q)) cg.set(q, []); cg.get(q).push(i); }
  const T = 2 * Math.PI, rings = [], inside = new Set();
  for (const m of cg.values()) if (m.length >= 4) {
    const cx = Math.atan2(m.reduce((t, i) => t + Math.sin(T * x[i]), 0), m.reduce((t, i) => t + Math.cos(T * x[i]), 0)) / T, cy = Math.atan2(m.reduce((t, i) => t + Math.sin(T * y[i]), 0), m.reduce((t, i) => t + Math.cos(T * y[i]), 0)) / T;
    let ro = 0, rad = 0, n = 0; for (const i of m) { const rx = wrap(cx - x[i]), ry = wrap(cy - y[i]), rr = Math.hypot(rx, ry); rad += rr; if (rr < 0.005) continue; ro += Math.sin(Math.atan2(ry, rx) - th[i]); n++; }
    if (!n || ro / n < 0.8) continue;
    rad /= m.length; const cores = [];
    for (let k = nWall; k < N; k++) if (Math.hypot(wrap(x[k] - cx), wrap(y[k] - cy)) < 0.8 * rad) cores.push(k);
    cores.forEach((k) => inside.add(k)); rings.push({ size: m.length, radius: rad, cores: cores.length });
  }
  const filled = rings.filter((q) => q.cores > 0), empty = rings.filter((q) => q.cores === 0), mean = (v) => v.reduce((a, b) => a + b, 0) / (v.length || 1);
  const e300 = energies[3] ?? energies[energies.length - 1], eEnd = energies[energies.length - 1];
  const res = { seed, steps, settled, rings: rings.length, filledShare: rings.length ? filled.length / rings.length : 0, corePerFilled: mean(filled.map((q) => q.cores)), coreInside: inside.size / (N - nWall),
    radiusFilled: mean(filled.map((q) => q.radius)), radiusEmpty: mean(empty.map((q) => q.radius)), sizeFilled: mean(filled.map((q) => q.size)), sizeEmpty: mean(empty.map((q) => q.size)), energyFell: eEnd < e300, energies };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]) }));
  say(`${TAG.padEnd(9)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · rings ${rings.length} · filled ${(100 * res.filledShare).toFixed(0)} % (core per filled ${res.corePerFilled.toFixed(1)}) · core inside rings ${(100 * res.coreInside).toFixed(0)} % · radius filled ${res.radiusFilled.toFixed(3)} (size ${res.sizeFilled.toFixed(1)}) / empty ${res.radiusEmpty.toFixed(3)} (size ${res.sizeEmpty.toFixed(1)}) · energy ${e300} → ${eEnd}`);
  return res;
}
const t0 = Date.now();
say(`C352 · ${TAG} · wall senses core at ${PSI === null ? 'no angle' : Math.round(PSI * 180 / Math.PI) + '°'} · wall–core pull ${C} · wall : core ${RATIO} : 1`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

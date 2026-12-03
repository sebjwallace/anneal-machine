// C350 · Polar alignment (backlog B-87). C348 with an option for a one-sided factor (1 + cos(Δ − φ))/2 per relationship class; the owner's rule is φ 0° (same way full, opposite none).
// OWN=none|<deg> CROSS=none|<deg> OWNL=1|2 CROSSL=1|2 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c350-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, K = 4, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, RSELF = 0.1, W = 0.05, R = 0.2, ROT = 25;
const ang = (v) => (v === undefined || v === 'none' ? null : Number(v) * Math.PI / 180);
const OWN = ang(process.env.OWN), CROSS = ang(process.env.CROSS), TAG = process.env.TAG || 'control';
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4];
const POS_DIR = '/tmp/c350-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
// triangular pull a over (lo, hi): force (positive pulls) and its energy (zero beyond hi, −a·L/2 inside lo)
const triF = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0), spaceU = (d) => (d < RS ? S * RS / 2 * (1 - d / RS) ** 2 : 0);
const OWNL = Number(process.env.OWNL ?? 2), CROSSL = Number(process.env.CROSSL ?? 2);
const g2 = (a, p) => Math.cos(a - p) ** 2, g2d = (a, p) => -Math.sin(2 * (a - p)), g1 = (a, p) => (1 + Math.cos(a - p)) / 2, g1d = (a, p) => -Math.sin(a - p) / 2;

function runOne(seed) {
  const r = makeRandom(34150001 + seed * 1000), rh = makeRandom(34190001 + seed * 1000);
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; th[i] = 2 * Math.PI * rh.next(); }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = [], energies = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0); let E = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= R) continue;
      const same = kind[i] === kind[j], lo = same ? RS : RSELF, hi = same ? RSELF : R, a = same ? 1 : W, phi = same ? OWN : CROSS;
      let fr = space(d), e = spaceU(d);
      if (d < hi) {
        const F0 = triF(d, lo, hi, a), U0 = triU(d, lo, hi, a);
        if (phi === null) { fr += F0; e += U0; }
        else {
          const L1 = (same ? OWNL : CROSSL) === 1, g = L1 ? g1 : g2, gd = L1 ? g1d : g2d, D = th[i] - th[j], G = g(D, phi), Gd = gd(D, phi); // symmetric in Δ for φ 0° or 180°
          fr += F0 * G; e += U0 * G;
          tq[i] += U0 * Gd * SCALE; tq[j] -= U0 * Gd * SCALE; // ∂E/∂θ_i = U0 g′(Δ), ∂E/∂θ_j = −U0 g′(Δ)
        }
      }
      E += e * SCALE;
      const f = fr * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0;
    for (let i = 0; i < N; i++) {
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
      x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]);
      th[i] -= ROT * DT * tq[i] * FORCE; // overdamped turning down the energy (tq = ∂E/∂θ, scaled like forces)
    }
    if (steps % 100 === 0) energies.push(+E.toFixed(4));
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  // readings
  let ownC = 0, ordS = 0, ordN = 0, endS = 0, endN = 0, dirS = 0, cdirS = 0;
  const par = Int32Array.from({ length: N }, (_, i) => i), f = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy);
    if (d < 0.05) par[f(i)] = f(j);
    if (kind[i] === kind[j] && d < CLOSE) { ownC += 2; ordS += Math.cos(2 * (th[i] - th[j])); dirS += Math.cos(th[i] - th[j]); ordN++; }
    if (kind[i] !== kind[j] && d < 0.06) { endS += Math.cos(2 * (th[i] - th[j])); cdirS += Math.cos(th[i] - th[j]); endN++; }
  }
  const bs = new Map(); for (let i = 0; i < N; i++) { const q = f(i); bs.set(q, (bs.get(q) || 0) + 1); }
  const bodies = [...bs.values()].filter((q) => q >= 10).length;
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const e300 = energies[3] ?? energies[energies.length - 1], eEnd = energies[energies.length - 1];
  const res = { seed, steps, settled, ownContacts: ownC / N, order: ordN ? ordS / ordN : 0, crossRelation: endN ? endS / endN : 0, direction: ordN ? dirS / ordN : 0, crossDirection: endN ? cdirS / endN : 0, crossPairs: endN, bodies, empty: 1 - o5.size / 25, energies };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]), b: [] }));
  say(`${TAG.padEnd(18)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · own contacts ${res.ownContacts.toFixed(2)} · line order ${res.order.toFixed(2)} · direction order ${res.direction.toFixed(2)} · cross direction ${res.crossDirection.toFixed(2)} (${res.crossPairs} pairs) · bodies ${bodies} · empty ${res.empty.toFixed(2)} · energy @300 ${e300} → end ${eEnd}`);
  return res;
}
const t0 = Date.now();
say(`C350 · lobes own ${OWNL} cross ${CROSSL} · ${TAG} · own-kind angle ${process.env.OWN ?? 'none'} · cross-kind angle ${process.env.CROSS ?? 'none'} · C346 world (w ${W}, R ${R})`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

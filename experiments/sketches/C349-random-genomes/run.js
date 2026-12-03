// C349 · Random genomes (backlogs B-86, B-87). Every pair of kinds has its own random strength, range and orientation (none, facing or alignment; two-lobed or one-sided; random angle). See hypothesis.md.
// WORLDS=1,2,3,4 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c349-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, K = 4, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, ROT = 25;
const WORLDS = (process.env.WORLDS || '1,2,3,4').split(',').map(Number), TAG = process.env.TAG || 'w' + WORLDS.join('-');
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045;
const POS_DIR = '/tmp/c349-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const triF = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0), spaceU = (d) => (d < RS ? S * RS / 2 * (1 - d / RS) ** 2 : 0);
// angle factors: two-lobed cos², one-sided (1 + cos)/2; value and derivative
const G2 = (a) => Math.cos(a) ** 2, G2d = (a) => -Math.sin(2 * a), G1 = (a) => (1 + Math.cos(a)) / 2, G1d = (a) => -Math.sin(a) / 2;

function genome(w) {
  const r = makeRandom(34900001 + w * 1000), gs = [];
  for (let a = 0; a < K; a++) { gs.push([]); for (let b = 0; b < K; b++) gs[a].push(null); }
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) {
    const sign = r.next() < 0.5 ? 1 : -1, size = Math.exp(Math.log(0.02) + r.next() * Math.log(1 / 0.02));
    const lo = 0.035 + r.next() * 0.085, hi = lo + 0.03 + r.next() * 0.12;
    const o = r.next(), mode = o < 1 / 3 ? 'none' : o < 2 / 3 ? 'facing' : 'alignment', lobes = r.next() < 0.5 ? 2 : 1, phi = 2 * Math.PI * r.next();
    gs[a][b] = gs[b][a] = { a: sign * size, lo, hi, mode, lobes, phi };
  }
  return gs;
}
const short = (q) => `${q.a >= 0 ? '+' : '−'}${Math.abs(q.a).toFixed(2)} ${q.lo.toFixed(2)}–${q.hi.toFixed(2)} ${q.mode === 'none' ? '·' : (q.mode === 'facing' ? 'F' : 'A') + q.lobes + '@' + Math.round(q.phi * 180 / Math.PI)}`;

function runOne(w) {
  const gs = genome(w), RMAX = Math.max(...gs.flat().map((q) => q.hi));
  const r = makeRandom(34950001 + w * 1000);
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; th[i] = 2 * Math.PI * r.next(); }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = [], energies = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0); let E = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
      const q = gs[kind[i]][kind[j]];
      let fr = space(d), e = spaceU(d);
      if (d < q.hi) {
        const F0 = triF(d, q.lo, q.hi, q.a), U0 = triU(d, q.lo, q.hi, q.a), g = q.lobes === 2 ? G2 : G1, gd = q.lobes === 2 ? G2d : G1d;
        if (q.mode === 'none') { fr += F0; e += U0; }
        else if (q.mode === 'facing') {
          const b = Math.atan2(dy, dx), ai = b - th[i] - q.phi, aj = b + Math.PI - th[j] - q.phi, G = (g(ai) + g(aj)) / 2, Gd = (gd(ai) + gd(aj)) / 2;
          fr += F0 * G; e += U0 * G;
          const sx = -U0 * Gd * dy / (d * d) * SCALE, sy = U0 * Gd * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
          tq[i] -= U0 * 0.5 * gd(ai) * SCALE; tq[j] -= U0 * 0.5 * gd(aj) * SCALE;
        } else {
          const D = th[i] - th[j], G = (g(D - q.phi) + g(-D - q.phi)) / 2, Gd = (gd(D - q.phi) - gd(-D - q.phi)) / 2; // dG/dΔ
          fr += F0 * G; e += U0 * G;
          tq[i] += U0 * Gd * SCALE; tq[j] -= U0 * Gd * SCALE;
        }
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
  let own = 0, all = 0, ordS = 0;
  const par = Int32Array.from({ length: N }, (_, i) => i), f = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]));
    if (d < 0.05) par[f(i)] = f(j);
    if (d < CLOSE) { all++; if (kind[i] === kind[j]) own++; ordS += Math.cos(2 * (th[i] - th[j])); }
  }
  const bs = new Map(); for (let i = 0; i < N; i++) { const q = f(i); bs.set(q, (bs.get(q) || 0) + 1); }
  const bodies = [...bs.values()].filter((q) => q >= 10).length;
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const empty = 1 - o5.size / 25, ownShare = all ? own / all : 0, order = all ? ordS / all : 0;
  const cls = bodies === 0 && empty < 0.1 ? 'gas' : empty < 0.1 ? 'spread' : (empty > 0.6 || (bodies === 1 && empty > 0.3)) ? 'one body' : bodies >= 2 ? 'bodies' : 'gas';
  const e300 = energies[3] ?? energies[energies.length - 1], eEnd = energies[energies.length - 1];
  const res = { world: w, genome: gs.map((row) => row.map((q) => ({ ...q, phi: +(q.phi * 180 / Math.PI).toFixed(0), a: +q.a.toFixed(3), lo: +q.lo.toFixed(3), hi: +q.hi.toFixed(3) }))), steps, settled, empty, bodies, ownShare, order, cls: cls + (order >= 0.5 ? ' (ordered)' : ''), energyFell: eEnd < e300, energies };
  fs.writeFileSync(path.join(POS_DIR, `w${w}.json`), JSON.stringify({ cls: res.cls, p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]) }));
  say(`world ${String(w).padStart(2)}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · ${res.cls.padEnd(18)} · empty ${empty.toFixed(2)} · bodies ${bodies} · own share ${ownShare.toFixed(2)} · order ${order.toFixed(2)} · energy ${e300} → ${eEnd}`);
  say(`   own: ${[0, 1, 2, 3].map((k) => short(gs[k][k])).join(' | ')}`);
  say(`   cross: ${[[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b]) => `${a}${b} ${short(gs[a][b])}`).join(' | ')}`);
  return res;
}
const t0 = Date.now();
say(`C349 · random genomes · worlds ${WORLDS.join(',')}`);
const results = WORLDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

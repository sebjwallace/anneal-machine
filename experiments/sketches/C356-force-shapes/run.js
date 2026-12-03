// C356 · Force shapes on a ladder of ranges (backlogs B-78, B-89). Kinds reach 0.3, 0.15, 0.075, 0.04; the same random table run with a hard-edged triangle, an exponential or an inverse-square force. See hypothesis.md.
// SHAPE=triangle|exponential|inverse node run.js → out-<shape>.txt, results-<shape>.json; states to /tmp/c356-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, K = 4, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = [0.3, 0.15, 0.075, 0.04];
const SHAPE = process.env.SHAPE || 'triangle';
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4];
const POS_DIR = '/tmp/c356-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const R2 = REACH.map((a) => REACH.map((b) => Math.sqrt(a * b)));
// force (positive pulls) of strength a with reach R beyond personal space, three shapes with matched depth a·(R − RS)/2
const shape = (d, a, R) => {
  if (d <= RS) return 0;
  const depth = (R - RS) / 2;
  if (SHAPE === 'triangle') { if (d >= R) return 0; const u = (d - RS) / (R - RS); return a * (1 - Math.abs(2 * u - 1)); }
  if (SHAPE === 'exponential') { const c = depth / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); }
  const s2 = depth * RS; return a * s2 / (d * d);
};
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0);

function runOne(seed) {
  const tr = makeRandom(34100001 + seed * 1000), r = makeRandom(34150001 + seed * 1000); // C342's tables and starts
  const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
  const fx = new Float64Array(N), fy = new Float64Array(N), speeds = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
      const f = (space(d) + shape(d, A[kind[i]][kind[j]], R2[kind[i]][kind[j]])) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  const par = Int32Array.from({ length: N }, (_, i) => i), f = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  const kp = Int32Array.from({ length: N }, (_, i) => i), kf = (q) => { while (kp[q] !== q) { kp[q] = kp[kp[q]]; q = kp[q]; } return q; };
  let own = 0, all = 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < 0.05) { par[f(i)] = f(j); if (kind[i] === kind[j]) kp[kf(i)] = kf(j); } if (d < CLOSE) { all++; if (kind[i] === kind[j]) own++; } }
  const bs = new Map(); for (let i = 0; i < N; i++) bs.set(f(i), (bs.get(f(i)) || 0) + 1);
  const bodies = [...bs.values()].filter((q) => q >= 10).length;
  const clumps = [0, 1, 2, 3].map((k) => { const m = new Map(); for (let i = 0; i < N; i++) if (kind[i] === k) m.set(kf(i), (m.get(kf(i)) || 0) + 1); const v = [...m.values()].filter((q) => q >= 3); return { n: v.length, mean: v.reduce((a, b) => a + b, 0) / (v.length || 1) }; });
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const res = { seed, A: A.map((row) => row.map((q) => +q.toFixed(2))), steps, settled, bodies, empty: 1 - o5.size / 25, ownShare: all ? own / all : 0, clumps };
  fs.writeFileSync(path.join(POS_DIR, `${SHAPE}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]) }));
  say(`${SHAPE.padEnd(11)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · bodies ${bodies} · empty ${res.empty.toFixed(2)} · own share ${res.ownShare.toFixed(2)} · clumps by kind (reach 0.3 → 0.04) ${clumps.map((c) => `${c.n}×${c.mean.toFixed(0)}`).join(' · ')}`);
  return res;
}
const t0 = Date.now();
say(`C356 · ${SHAPE} · reaches ${REACH.join(', ')} · ${N} particles`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${SHAPE}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${SHAPE}.txt`), out.join('\n') + '\n');

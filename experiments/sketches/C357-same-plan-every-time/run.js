// C357 · The same plan every time (backlog B-88). C356's exponential arm; each table from four starts; readings of each kind's layer (radius) and side (offset) in the main body.
// KINDS=4|6 TABLES=1,2 node run.js → out-k<K>-t<tables>.txt, results-k<K>-t<tables>.json; states to /tmp/c357-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const KINDS = Number(process.env.KINDS ?? 4), K = KINDS, N = KINDS === 4 ? 400 : 360, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = KINDS === 4 ? [0.3, 0.15, 0.075, 0.04] : [0.3, 0.2, 0.13, 0.09, 0.06, 0.04];
const SHAPE = 'exponential';
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = (process.env.TABLES || "1,2,3,4").split(",").map(Number), STARTS = [1, 2, 3, 4], TT = SEEDS.join("-");
const POS_DIR = '/tmp/c357-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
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

function runOne(seed, start) {
  const tr = makeRandom((KINDS === 4 ? 34100001 : 35700001) + seed * 1000), r = makeRandom(34150001 + start * 1000); // tables by seed (4 kinds: C342's); starts by start (start 1 = C356's)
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
  let close = 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < 0.05) par[f(i)] = f(j); if (d < CLOSE) close += 2; }
  const bs = new Map(); for (let i = 0; i < N; i++) { const q = f(i); if (!bs.has(q)) bs.set(q, []); bs.get(q).push(i); }
  const main = [...bs.values()].sort((a, b) => b.length - a.length)[0];
  const T2 = 2 * Math.PI, cx = Math.atan2(main.reduce((t, i) => t + Math.sin(T2 * x[i]), 0), main.reduce((t, i) => t + Math.cos(T2 * x[i]), 0)) / T2, cy = Math.atan2(main.reduce((t, i) => t + Math.sin(T2 * y[i]), 0), main.reduce((t, i) => t + Math.cos(T2 * y[i]), 0)) / T2;
  const rel = (i) => [wrap(x[i] - cx), wrap(y[i] - cy)], meanR = main.reduce((t, i) => t + Math.hypot(...rel(i)), 0) / main.length;
  const layers = [...Array(K).keys()].map((k) => { const m = main.filter((i) => kind[i] === k); if (!m.length) return { count: 0, radius: null, offset: null };
    const v = m.map(rel), rad = v.reduce((t, q) => t + Math.hypot(...q), 0) / m.length, mx = v.reduce((t, q) => t + q[0], 0) / m.length, my = v.reduce((t, q) => t + q[1], 0) / m.length;
    return { count: m.length, radius: rad, offset: Math.hypot(mx, my) / meanR }; });
  const order = [...Array(K).keys()].filter((k) => layers[k].count).sort((a, b) => layers[a].radius - layers[b].radius);
  const capK = [...Array(K).keys()].filter((k) => layers[k].count).sort((a, b) => layers[b].offset - layers[a].offset)[0];
  const cap = layers[capK].offset >= 0.5 ? capK : null;
  const res = { seed, start, A: A.map((row) => row.map((q) => +q.toFixed(2))), steps, settled, mainShare: main.length / N, meanRadius: meanR, close: close / N, layers, order, cap };
  fs.writeFileSync(path.join(POS_DIR, `k${K}-t${seed}-s${start}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]) }));
  say(`table ${seed} start ${start}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · main body ${(100 * res.mainShare).toFixed(0)} % · close ${res.close.toFixed(1)} · order (centre → edge) ${order.join(' ')} · radii ${layers.map((q) => q.radius === null ? '—' : q.radius.toFixed(3)).join(' ')} · offsets ${layers.map((q) => q.offset === null ? '—' : q.offset.toFixed(2)).join(' ')} · cap ${cap ?? 'none'}`);
  return res;
}
const t0 = Date.now();
say(`C357 · ${K} kinds · ${SHAPE} · reaches ${REACH.join(', ')} · ${N} particles`);
const results = [];
const rank = (v) => { const idx = v.map((q, k) => [q ?? 9, k]).sort((a, b) => a[0] - b[0]); const r = new Array(v.length); idx.forEach(([, k], p) => { r[k] = p; }); return r; };
const spear = (a, b) => { const ra = rank(a), rb = rank(b), n = a.length; let d2 = 0; for (let k = 0; k < n; k++) d2 += (ra[k] - rb[k]) ** 2; return 1 - 6 * d2 / (n * (n * n - 1)); };
for (const seed of SEEDS) {
  const rs = STARTS.map((st) => runOne(seed, st)); results.push(...rs);
  let sp = 0, np = 0; for (let a = 0; a < rs.length; a++) for (let b = a + 1; b < rs.length; b++) { sp += spear(rs[a].layers.map((q) => q.radius), rs[b].layers.map((q) => q.radius)); np++; }
  const keys = rs.map((q) => q.order.join(' ')), modal = Math.max(...keys.map((k) => keys.filter((q) => q === k).length)), caps = rs.map((q) => q.cap).filter((q) => q !== null);
  say(`  TABLE ${seed}: repeatability (mean Spearman) ${(sp / np).toFixed(2)} · same order in ${modal} of ${rs.length} starts · caps ${caps.length ? caps.join(',') : 'none'}`);
}
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-k${K}-t${TT}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-k${K}-t${TT}.txt`), out.join('\n') + '\n');

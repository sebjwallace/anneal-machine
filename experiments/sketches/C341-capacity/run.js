// C341 · Capacity (backlog B-79). See hypothesis.md (written before this ran).
// C337's single particles; attraction acts only through bonds, each particle holding at most V bonds. V=1|2|3|4|inf node run.js → out-v<..>.txt, results-v<..>.json; states to POS_DIR (default /tmp/c341-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const CORE = 0.03, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, N = 800, K = 4, RANGE = 0.1, BIAS = 0.3, FORM = 0.05;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4];
const VS = process.env.V || '2', V = VS === 'inf' ? Infinity : Number(VS);
const POS_DIR = process.env.POS_DIR || '/tmp/c341-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const push = (d) => (d < CORE ? d / CORE - 1 : 0);
const tri = (d, a) => { if (d < CORE || d >= RANGE) return 0; const u = (d - CORE) / (RANGE - CORE); return a * (1 - Math.abs(2 * u - 1)); };

function runOne(seed) {
  const tr = makeRandom(34100001 + seed * 1000), r = makeRandom(34150001 + seed * 1000);
  const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
  const bonds = Array.from({ length: N }, () => new Set());
  const G = Math.floor(1 / RANGE), speeds = []; let peak = 0, steps = 0, settled = false;
  const fx = new Float64Array(N), fy = new Float64Array(N);
  while (steps < MAXSTEPS) { // bounded
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(N);
    for (let i = 0; i < N; i++) { const c = (Math.floor(y[i] * G) % G) * G + Math.floor(x[i] * G) % G; next[i] = head[c]; head[c] = i; }
    fx.fill(0); fy.fill(0);
    const cand = [];
    for (let i = 0; i < N; i++) {
      const cx = Math.floor(x[i] * G) % G, cy = Math.floor(y[i] * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j <= i) continue; const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RANGE) continue;
        const a = A[kind[i]][kind[j]];
        let f = push(d);
        if (a < 0) f += tri(d, a); // pushes act on everyone
        else if (V === Infinity || bonds[i].has(j)) f += tri(d, a); // pulls only through bonds (or for everyone, unlimited)
        if (V !== Infinity && a > 0 && d < FORM && !bonds[i].has(j)) cand.push([d, i, j]);
        f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
      }
    }
    if (V !== Infinity) {
      cand.sort((p, q) => p[0] - q[0]); // closest first
      for (const [, i, j] of cand) if (bonds[i].size < V && bonds[j].size < V) { bonds[i].add(j); bonds[j].add(i); }
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    if (V !== Infinity) for (let i = 0; i < N; i++) for (const j of [...bonds[i]]) { if (j > i && Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) >= RANGE) { bonds[i].delete(j); bonds[j].delete(i); } }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  // readings
  const close = new Int32Array(N);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < CLOSE) { close[i]++; close[j]++; }
  const par = Int32Array.from({ length: N }, (_, i) => i), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < CLOSE) par[find(i)] = find(j);
  const size = new Map(); for (let i = 0; i < N; i++) { const g = find(i); size.set(g, (size.get(g) || 0) + 1); }
  const inCl = [...Array(N).keys()].filter((i) => size.get(find(i)) >= 5).length / N;
  const blob = close.filter((c) => c >= 5).length / N, coord = close.reduce((a, b) => a + b, 0) / N, used = bonds.reduce((a, b) => a + b.size, 0) / N;
  const res = { v: VS, seed, A: A.map((row) => row.map((q) => +q.toFixed(2))), steps, settled, blobShare: blob, coordination: coord, bondsPerParticle: used, inClusters: inCl, largest: Math.max(...size.values()) };
  const bl = []; if (V !== Infinity) for (let i = 0; i < N; i++) for (const j of bonds[i]) if (j > i) bl.push([i, j]);
  fs.writeFileSync(path.join(POS_DIR, `v${VS}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]), b: bl }));
  say(`capacity ${VS.padEnd(3)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · blob share ${blob.toFixed(2)} · coordination ${coord.toFixed(2)} · bonds per particle ${used.toFixed(2)} · in clusters ${inCl.toFixed(2)} · largest ${res.largest}`);
  return res;
}
const t0 = Date.now(), results = [];
say(`C341 · capacity ${VS} · ${N} particles, ${K} kinds, bias ${BIAS}, range ${RANGE}`);
for (const sd of SEEDS) results.push(runOne(sd));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-v${VS}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-v${VS}.txt`), out.join('\n') + '\n');

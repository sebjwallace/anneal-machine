// C337 · Ranges (backlog B-78). See hypothesis.md (written before this ran).
// Single particles, 4 kinds; each pair of kinds has a strength and a range. ARM=one|pairs|reference node run.js → out-<arm>.txt, results-<arm>.json; states to POS_DIR (default /tmp/c337-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const CORE = 0.03, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, N = 1000, K = 4, RMAX = 0.2;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, LINK = 0.045, SEEDS = [1, 2, 3, 4];
const ARM = process.env.ARM || 'one';
const POS_DIR = process.env.POS_DIR || '/tmp/c337-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
// universal push inside CORE; from CORE to R a triangular pull (a > 0) or push (a < 0), peaking halfway, zero at R
function force(d, a, R) {
  if (d < CORE) return d / CORE - 1;
  if (d >= R) return 0;
  const u = (d - CORE) / (R - CORE); return a * (1 - Math.abs(2 * u - 1));
}

function runOne(seed) {
  const tr = makeRandom(33700001 + seed * 1000), rr = makeRandom(33720001 + seed * 1000), r = makeRandom(33750001 + seed * 1000);
  const A = [], Rg = []; for (let a = 0; a < K; a++) { A.push(new Array(K).fill(0)); Rg.push(new Array(K).fill(0.1)); }
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = 2 * tr.next() - 1; A[a][b] = v; A[b][a] = v; const g = 0.05 + 0.15 * rr.next(); Rg[a][b] = g; Rg[b][a] = g; }
  if (ARM === 'one') for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) Rg[a][b] = 0.1;
  if (ARM === 'reference') for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { A[a][b] = a === b ? 1 : -0.5; Rg[a][b] = a === b ? 0.06 : 0.2; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
  const G = Math.floor(1 / RMAX), speeds = []; let peak = 0, steps = 0, settled = false;
  const fx = new Float64Array(N), fy = new Float64Array(N);
  while (steps < MAXSTEPS) { // bounded
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(N);
    for (let i = 0; i < N; i++) { const c = (Math.floor(y[i] * G) % G) * G + Math.floor(x[i] * G) % G; next[i] = head[c]; head[c] = i; }
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) {
      const cx = Math.floor(x[i] * G) % G, cy = Math.floor(y[i] * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j <= i) continue; const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); const R = Rg[kind[i]][kind[j]];
        if (d === 0 || d >= Math.max(R, CORE)) continue; const f = force(d, A[kind[i]][kind[j]], R) * SCALE, ux = dx / d * f, uy = dy / d * f;
        fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
      }
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  // clusters
  const par = Int32Array.from({ length: N }, (_, i) => i), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < LINK) par[find(i)] = find(j);
  const groups = new Map(); for (let i = 0; i < N; i++) { const g = find(i); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(i); }
  const cl = [...groups.values()].filter((g) => g.length >= 5);
  const cv = (v) => { if (v.length < 2) return 0; const m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) / m; };
  const centre = (g) => { const ang = (v) => 2 * Math.PI * v; return [Math.atan2(g.reduce((s, i) => s + Math.sin(ang(x[i])), 0), g.reduce((s, i) => s + Math.cos(ang(x[i])), 0)) / (2 * Math.PI), Math.atan2(g.reduce((s, i) => s + Math.sin(ang(y[i])), 0), g.reduce((s, i) => s + Math.cos(ang(y[i])), 0)) / (2 * Math.PI)]; };
  const cs = cl.map(centre), nn = cs.map((c, k) => Math.min(...cs.filter((_, m) => m !== k).map((o) => Math.hypot(wrap(o[0] - c[0]), wrap(o[1] - c[1])))));
  const sizes = cl.map((g) => g.length), pure = cl.filter((g) => new Set(g.map((i) => kind[i])).size === 1).length;
  const res = { arm: ARM, seed, A: A.map((row) => row.map((v) => +v.toFixed(2))), R: Rg.map((row) => row.map((v) => +v.toFixed(3))), steps, settled, clusters: cl.length, inClusters: sizes.reduce((a, b) => a + b, 0) / N,
    meanSize: sizes.length ? sizes.reduce((a, b) => a + b, 0) / sizes.length : 0, sizeCV: cv(sizes), spacing: nn.length ? nn.reduce((a, b) => a + b, 0) / nn.length : 0, spacingCV: cv(nn), oneKind: cl.length ? pure / cl.length : 0 };
  fs.writeFileSync(path.join(POS_DIR, `${ARM}-s${seed}.json`), JSON.stringify(Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]])));
  say(`${ARM.padEnd(9)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · clusters ${String(cl.length).padStart(3)} (in clusters ${res.inClusters.toFixed(2)}, one kind ${res.oneKind.toFixed(2)}) · mean size ${res.meanSize.toFixed(1)} (variation ${res.sizeCV.toFixed(2)}) · spacing ${res.spacing.toFixed(3)} (variation ${res.spacingCV.toFixed(2)})`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C337 · ranges · arm ${ARM} · ${N} particles, ${K} kinds · cap ${MAXSTEPS}`);
for (const s of SEEDS) results.push(runOne(s));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${ARM}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${ARM}.txt`), out.join('\n') + '\n');

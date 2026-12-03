// C344 · Ranges at three scales (backlog B-78). C342 (capacity 2, push −0.2 to 0.2, N 400) plus a weak long pull Q in a band 0.2 to 0.45 for every pair. See hypothesis.md.
// Q=0|0.02|0.05|0.1 node run.js → out-q<Q>.txt, results-q<Q>.json; states to POS_DIR (default /tmp/c344-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const CORE = 0.03, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, N = Number(process.env.N ?? 400), P = Number(process.env.P ?? -0.2), RLONG = 0.2, K = 4, RANGE = 0.1, BIAS = 0.3, FORM = 0.05;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4];
const VS = '2', V = 2, Q = Number(process.env.Q ?? 0), RFAR = 0.45;
const POS_DIR = process.env.POS_DIR || '/tmp/c344-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const push = (d) => (d < CORE ? d / CORE - 1 : 0);
const triL = (d, a) => { if (d < CORE || d >= RLONG) return 0; const u = (d - CORE) / (RLONG - CORE); return a * (1 - Math.abs(2 * u - 1)); };
const band = (d) => { if (d <= RLONG || d >= RFAR) return 0; const u = (d - RLONG) / (RFAR - RLONG); return Q * (1 - Math.abs(2 * u - 1)); };
const tri = (d, a) => { if (d < CORE || d >= RANGE) return 0; const u = (d - CORE) / (RANGE - CORE); return a * (1 - Math.abs(2 * u - 1)); };

function runOne(seed) {
  const tr = makeRandom(34100001 + seed * 1000), r = makeRandom(34150001 + seed * 1000);
  const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
  const bonds = Array.from({ length: N }, () => new Set());
  const G = Math.floor(1 / RLONG), speeds = []; let peak = 0, steps = 0, settled = false;
  const fx = new Float64Array(N), fy = new Float64Array(N);
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0);
    const cand = [];
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { // all pairs
        const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RFAR) continue;
        const a = A[kind[i]][kind[j]];
        let f = push(d) + triL(d, P) + band(d);
        if (a < 0) f += tri(d, a); // pushes act on everyone
        else if (V === Infinity || bonds[i].has(j)) f += tri(d, a); // pulls only through bonds (or for everyone, unlimited)
        if (V !== Infinity && a > 0 && d < FORM && !bonds[i].has(j)) cand.push([d, i, j]);
        f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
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
  // bonded components, rings, cycles, spacing
  const bp = Int32Array.from({ length: N }, (_, i) => i), bf = (q) => { while (bp[q] !== q) { bp[q] = bp[bp[q]]; q = bp[q]; } return q; };
  let edges = 0; for (let i = 0; i < N; i++) for (const j of bonds[i]) if (j > i) { bp[bf(i)] = bf(j); edges++; }
  const comps = new Map(); for (let i = 0; i < N; i++) { const g = bf(i); if (!comps.has(g)) comps.set(g, []); comps.get(g).push(i); }
  const cl = [...comps.values()], cycles = edges - N + cl.length, rings = cl.filter((g) => g.length >= 3 && g.every((i) => bonds[i].size === 2)).length;
  const big = cl.filter((g) => g.length >= 4), ang = (v) => 2 * Math.PI * v;
  const cc = big.map((g) => [Math.atan2(g.reduce((t, i) => t + Math.sin(ang(x[i])), 0), g.reduce((t, i) => t + Math.cos(ang(x[i])), 0)) / (2 * Math.PI), Math.atan2(g.reduce((t, i) => t + Math.sin(ang(y[i])), 0), g.reduce((t, i) => t + Math.cos(ang(y[i])), 0)) / (2 * Math.PI)]);
  const nn = cc.map((c, k) => cc.length > 1 ? Math.min(...cc.filter((_, m) => m !== k).map((o) => Math.hypot(wrap(o[0] - c[0]), wrap(o[1] - c[1])))) : 0);
  const mn = (v) => v.reduce((t, q) => t + q, 0) / (v.length || 1), spacing = mn(nn), spacingCV = nn.length > 1 ? Math.sqrt(mn(nn.map((q) => (q - spacing) ** 2))) / spacing : 0;
  // empty space (5 × 5 cells) and groups of units (single link 0.2 between unit centres)
  const occ = new Set(); for (let i = 0; i < N; i++) occ.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const empty = 1 - occ.size / 25;
  const gp = cc.map((_, k) => k), gf = (q) => { while (gp[q] !== q) { gp[q] = gp[gp[q]]; q = gp[q]; } return q; };
  for (let a = 0; a < cc.length; a++) for (let b = a + 1; b < cc.length; b++) if (Math.hypot(wrap(cc[a][0] - cc[b][0]), wrap(cc[a][1] - cc[b][1])) < 0.2) gp[gf(a)] = gf(b);
  const gs = new Map(); cc.forEach((_, k) => gs.set(gf(k), (gs.get(gf(k)) || 0) + 1));
  const groups = gs.size, topGroup = cc.length ? Math.max(...gs.values()) / cc.length : 0;
  Object.assign(res, { empty, groups, topGroup, components: big.length, meanComponent: mn(big.map((g) => g.length)), largestComponent: Math.max(...cl.map((g) => g.length)), rings, cycles, spacing, spacingCV });
  const bl = []; if (V !== Infinity) for (let i = 0; i < N; i++) for (const j of bonds[i]) if (j > i) bl.push([i, j]);
  fs.writeFileSync(path.join(POS_DIR, `q${Q}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]), b: bl }));
  say(`Q ${String(Q).padEnd(4)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · components ${res.components} (mean ${res.meanComponent.toFixed(1)}, largest ${res.largestComponent}) · empty ${empty.toFixed(2)} · groups ${groups} (largest ${(100 * topGroup).toFixed(0)} %) · rings ${rings} · cycles ${cycles} · spacing ${spacing.toFixed(3)} (variation ${spacingCV.toFixed(2)}) · bonds per particle ${used.toFixed(2)}`);
  return res;
}
const t0 = Date.now(), results = [];
say(`C344 · long pull ${Q} (0.2 to ${RFAR}) · capacity ${VS} · long push ${P} · ${N} particles, ${K} kinds, bias ${BIAS}, range ${RANGE}`);
for (const sd of SEEDS) results.push(runOne(sd));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-q${Q}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-q${Q}.txt`), out.join('\n') + '\n');

// C345 · Layered ranges with personal space (backlog B-78). Plain particles, no bonds; a strong short push for every pair plus bands of pull and push at widening ranges. See hypothesis.md.
// TIERS=1..4 F=0.03 S=5 RS=0.035 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c345-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, K = 4, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1;
const TIERS = Number(process.env.TIERS ?? 4), F = Number(process.env.F ?? 0.03), S = Number(process.env.S ?? 5), RS = Number(process.env.RS ?? 0.035), TAG = process.env.TAG || `t${TIERS}`;
const Q = Number(process.env.Q ?? 0.05), B1 = [RS, 0.1], B2 = [0.1, 0.2, -0.2], B3 = [0.2, 0.32, Q], B4 = [0.32, 0.45, -F], RMAX = 0.45;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4];
const POS_DIR = '/tmp/c345-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const band = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0); // linear, soft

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
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
      let f = space(d) + band(d, B1[0], B1[1], A[kind[i]][kind[j]]);
      if (TIERS >= 2) f += band(d, B2[0], B2[1], B2[2]);
      if (TIERS >= 3) f += band(d, B3[0], B3[1], B3[2]);
      if (TIERS >= 4) f += band(d, B4[0], B4[1], B4[2]);
      f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  const finalSpeed = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG / peak;
  // units and close neighbours
  const close = new Int32Array(N), par = Int32Array.from({ length: N }, (_, i) => i), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < CLOSE) { close[i]++; close[j]++; } if (d < 0.05) par[find(i)] = find(j); }
  const size = new Map(); for (let i = 0; i < N; i++) { const g = find(i); size.set(g, (size.get(g) || 0) + 1); }
  const us = [...size.values()].filter((q) => q >= 3), closeMean = close.reduce((a, b) => a + b, 0) / N, closeMax = Math.max(...close);
  // empty share (5 × 5) and bodies (8 × 8 occupied-cell groups of at least 3 cells)
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const empty = 1 - o5.size / 25, M = 8, occ = new Uint8Array(M * M);
  for (let i = 0; i < N; i++) occ[(Math.floor(y[i] * M) % M) * M + Math.floor(x[i] * M) % M] = 1;
  const seen = new Uint8Array(M * M), bodySizes = [];
  for (let c = 0; c < M * M; c++) if (occ[c] && !seen[c]) { let n = 0; const st = [c]; seen[c] = 1; let it = 0; while (st.length && it++ < M * M) { const q = st.pop(); n++; const qx = q % M, qy = Math.floor(q / M); for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nc = ((qy + oy + M) % M) * M + (qx + ox + M) % M; if (occ[nc] && !seen[nc]) { seen[nc] = 1; st.push(nc); } } } if (n >= 3) bodySizes.push(n); }
  const res = { seed, A: A.map((row) => row.map((q) => +q.toFixed(2))), steps, settled, finalSpeed, units: us.length, meanUnit: us.reduce((a, b) => a + b, 0) / (us.length || 1), largestUnit: Math.max(0, ...size.values()), closeMean, closeMax, empty, bodies: bodySizes.length, bodySizes };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]), b: [] }));
  say(`${TAG.padEnd(8)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · final speed ${(100 * finalSpeed).toFixed(1)} % · units ${us.length} (mean ${res.meanUnit.toFixed(1)}, largest ${res.largestUnit}) · close ${closeMean.toFixed(1)} (max ${closeMax}) · empty ${empty.toFixed(2)} · bodies ${bodySizes.length} [${bodySizes.join(',')}]`);
  return res;
}
const t0 = Date.now();
say(`C345 · ${TAG} · tiers ${TIERS} · long pull ${Q} · far push ${F} · personal space ${S} inside ${RS} · ${N} particles, ${K} kinds`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

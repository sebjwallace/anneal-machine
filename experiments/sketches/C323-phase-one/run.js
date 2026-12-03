// C323 · Phase one: finding a body plan (backlog B-72). See hypothesis.md (written before this ran).
// One mutual table per run (uniform −1..1 plus a bias, clipped), particles start in a central disc on an open plane, run to settling.
// K=3 node run.js and K=4 node run.js (in parallel) → out-K3.txt, out-K4.txt, results-K3.json, results-K4.json; final positions to POS_DIR (default /tmp/c323-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, R = 0.1;
const MAXSTEPS = 4000, MINSTEPS = 400, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, LINK = 0.08;
const KS = process.env.K ? [Number(process.env.K)] : [3, 4], BIASES = [0, 0.3, 0.6], NS = [200, 600], TABLES = [1, 2, 3, 4, 5, 6];
const POS_DIR = process.env.POS_DIR || '/tmp/c323-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);
const clip = (v) => Math.max(-1, Math.min(1, v));

function runOne(K, bias, N, table) {
  const tr = makeRandom(32300001 + K * 100000 + table * 1000), r = makeRandom(32350001 + N * 10 + table * 1000);
  const M = []; for (let a = 0; a < K; a++) M.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = clip(2 * tr.next() - 1 + bias); M[a][b] = v; M[b][a] = v; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const ang = 2 * Math.PI * r.next(), rad = 0.15 * Math.sqrt(r.next()); x[i] = 0.5 + rad * Math.cos(ang); y[i] = 0.5 + rad * Math.sin(ang); kind[i] = i % K; }
  const speeds = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    const grid = new Map(), key = (cx, cy) => cx * 100003 + cy;
    for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
    for (let i = 0; i < N; i++) {
      let fx = 0, fy = 0; const cx = Math.floor(x[i] / R), cy = Math.floor(y[i] / R);
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const cell = grid.get(key(cx + ox, cy + oy)); if (!cell) continue;
        for (const j of cell) { if (j === i) continue; const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy);
          if (d > 0 && d < R) { const f = profile(d / R, M[kind[i]][kind[j]]) * R; fx += dx / d * f; fy += dy / d * f; } } }
      vx[i] = vx[i] * FRICTION + fx * FORCE * DT; vy[i] = vy[i] * FRICTION + fy * FORCE * DT;
    }
    let s = 0; for (let i = 0; i < N; i++) { x[i] += vx[i] * DT; y[i] += vy[i] * DT; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const avg = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (avg < SETTLE * peak) { settled = true; break; } }
  }
  // largest body
  const par = Int32Array.from({ length: N }, (_, i) => i), find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < LINK) par[find(i)] = find(j);
  const count = new Map(); for (let i = 0; i < N; i++) { const g = find(i); count.set(g, (count.get(g) || 0) + 1); }
  let big = -1, bigN = 0; for (const [g, c] of count) if (c > bigN) { big = g; bigN = c; }
  const body = []; for (let i = 0; i < N; i++) if (find(i) === big) body.push(i);
  const mx = body.reduce((s, i) => s + x[i], 0) / body.length, my = body.reduce((s, i) => s + y[i], 0) / body.length;
  const rg = Math.sqrt(body.reduce((s, i) => s + (x[i] - mx) ** 2 + (y[i] - my) ** 2, 0) / body.length);
  const kr = []; for (let k = 0; k < K; k++) { const m = body.filter((i) => kind[i] === k); if (m.length) kr.push(m.reduce((s, i) => s + Math.hypot(x[i] - mx, y[i] - my), 0) / m.length); }
  const mean = kr.reduce((a, b) => a + b, 0) / kr.length, layering = rg > 0 ? Math.sqrt(kr.reduce((s, v) => s + (v - mean) ** 2, 0) / kr.length) / rg : 0;
  let sxx = 0, syy = 0, sxy = 0; for (const i of body) { sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; sxy += (x[i] - mx) * (y[i] - my); }
  const tr2 = (sxx + syy) / body.length, det = (sxx * syy - sxy * sxy) / body.length ** 2, disc = Math.sqrt(Math.max(0, tr2 * tr2 / 4 - det));
  const elong = Math.sqrt((tr2 / 2 + disc) / Math.max(1e-12, tr2 / 2 - disc));
  const res = { K, bias, N, table, M: M.map((row) => row.map((v) => +v.toFixed(2))), steps, settled, oneBody: bigN / N, radius: rg, layering, elongation: elong,
    candidate: bigN / N >= 0.7 && layering >= 0.25 };
  const f = new Float32Array(N * 3); for (let i = 0; i < N; i++) { f[3 * i] = x[i]; f[3 * i + 1] = y[i]; f[3 * i + 2] = kind[i]; }
  fs.writeFileSync(path.join(POS_DIR, `K${K}-b${bias}-N${N}-t${table}.bin`), Buffer.from(f.buffer));
  fs.writeFileSync(path.join(POS_DIR, `K${K}-b${bias}-N${N}-t${table}.json`), JSON.stringify(res));
  say(`K ${K}  bias ${String(bias).padEnd(3)}  N ${String(N).padEnd(3)}  table ${table}: ${settled ? 'settled' : 'LIMIT  '} ${String(steps).padStart(4)}  one body ${(bigN / N).toFixed(2)}  radius ${rg.toFixed(3)}  layering ${layering.toFixed(2)}  elongation ${elong.toFixed(2)}${res.candidate ? '  CANDIDATE' : ''}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C323 · phase one · open plane, start disc 0.15, range ${R} · K ${KS} · bias ${BIASES} · N ${NS} · tables ${TABLES.length}`);
for (const K of KS) for (const N of NS) for (const b of BIASES) for (const t of TABLES) results.push(runOne(K, b, N, t));
say(`candidates: ${results.filter((r) => r.candidate).length} of ${results.length}`);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const tag = process.env.K ? `-K${process.env.K}` : '';
fs.writeFileSync(path.join(__dirname, `results${tag}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out${tag}.txt`), out.join('\n') + '\n');

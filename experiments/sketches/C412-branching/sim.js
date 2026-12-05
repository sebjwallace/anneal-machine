// C412 · Branching (Part 2: daughter towards the nutrient gradient at any angle): cells eat a nutrient that diffuses in from a far rim; a cell divides after eating 1, if it has room, its daughter placed towards more nutrient. See hypothesis.md.
// node sim.js <n0> <seed> [--frames] → out/n<n0>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N0LEVEL = Number(process.argv[2]), seed = Number(process.argv[3]), FRAMES = process.argv.includes('--frames');
const rng = makeRandom(41200001 + seed * 1000 + Math.round(N0LEVEL * 100));
const CAP = 1500, MAX = 30000, DT = 0.1, REP = 1, ATT = 0.05, REACH = 2, TOUCH = 1.4, ROOM = 5, EAT = 0.05, R_RIM = 70, G = 2 * R_RIM + 4, D_SUB = 5, D_RATE = 0.2;
const X = [], Y = [], store = [], bornAt = [];
for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) { const px = c + (r % 2) * 0.5, py = r * Math.sqrt(3) / 2; if (Math.hypot(px, py) < 2.2) { X.push(px); Y.push(py); store.push(0); bornAt.push(0); } }
// nutrient grid centred at the origin; outside the rim held at N0LEVEL
const n = new Float64Array(G * G).fill(N0LEVEL), inside = new Uint8Array(G * G), idx = (gx, gy) => gy * G + gx, cellOf = (px, py) => idx(Math.floor(px) + G / 2, Math.floor(py) + G / 2);
for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) inside[idx(gx, gy)] = Math.hypot(gx - G / 2 + 0.5, gy - G / 2 + 0.5) < R_RIM ? 1 : 0;
const pairs = (R) => { const N = X.length, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000, out = []; for (let i = 0; i < N; i++) { const k = key(Math.floor(X[i] / R), Math.floor(Y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(X[i] / R), gy = Math.floor(Y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i) { const d = Math.hypot(X[j] - X[i], Y[j] - Y[i]); if (d < R) out.push([i, j, d]); } } } return out; };
const frames = []; let t = 0;
for (t = 0; t < MAX && X.length < CAP; t++) { // bounded by MAX
  // diffusion (rim held fixed)
  for (let k = 0; k < D_SUB; k++) { const m = n.slice(); for (let gy = 1; gy < G - 1; gy++) for (let gx = 1; gx < G - 1; gx++) { const q = idx(gx, gy); if (!inside[q]) continue; n[q] = m[q] + D_RATE * (m[q - 1] + m[q + 1] + m[q - G] + m[q + G] - 4 * m[q]); } }
  // physics
  const N = X.length, P = pairs(REACH), fx = new Float64Array(N), fy = new Float64Array(N), nbc = new Uint8Array(N);
  for (const [i, j, d] of P) { if (d === 0) continue; const f = d < 1 ? -REP * (1 - d) : ATT * (1 - Math.abs(2 * (d - 1) / (REACH - 1) - 1)); fx[i] += f * (X[j] - X[i]) / d; fy[i] += f * (Y[j] - Y[i]) / d; fx[j] -= f * (X[j] - X[i]) / d; fy[j] -= f * (Y[j] - Y[i]) / d; if (d < TOUCH) { nbc[i]++; nbc[j]++; } }
  for (let i = 0; i < N; i++) { X[i] += DT * fx[i]; Y[i] += DT * fy[i]; }
  // eating and birth
  for (let i = 0; i < N; i++) { const q = cellOf(X[i], Y[i]); const e = Math.min(EAT, n[q]); n[q] -= e; store[i] += e;
    if (store[i] >= 1 && nbc[i] < ROOM && X.length < CAP) { store[i] -= 1; const gx = Math.floor(X[i]) + G / 2, gy = Math.floor(Y[i]) + G / 2, ddx = n[idx(gx + 1, gy)] - n[idx(gx - 1, gy)], ddy = n[idx(gx, gy + 1)] - n[idx(gx, gy - 1)];
      // Part 2: towards the nutrient gradient (any angle), turned by up to ±0.3 radians; random if there is no gradient
      let ang = Math.hypot(ddx, ddy) > 1e-12 ? Math.atan2(ddy, ddx) : 2 * Math.PI * rng.next(); ang += 0.6 * (rng.next() - 0.5); X.push(X[i] + 0.5 * Math.cos(ang)); Y.push(Y[i] + 0.5 * Math.sin(ang)); store.push(0); bornAt.push(t); } }
  if (FRAMES && t % 8 === 0) frames.push([t, X.map((v, i) => [+v.toFixed(2), +Y[i].toFixed(2), bornAt[i]])]);
}
// compactness: cells × area per cell over the disc reaching the furthest cell (around the colony's centre)
const N = X.length, mx = X.reduce((a, b) => a + b, 0) / N, my = Y.reduce((a, b) => a + b, 0) / N, Rmax = Math.max(...X.map((v, i) => Math.hypot(v - mx, Y[i] - my))) + 0.5;
let sp = 0; for (const [i, j, d] of pairs(1.6)) { } { const nn = new Float64Array(N).fill(Infinity); for (const [i, j, d] of pairs(2)) { nn[i] = Math.min(nn[i], d); nn[j] = Math.min(nn[j], d); } const ok = [...nn].filter(Number.isFinite); sp = ok.reduce((a, b) => a + b, 0) / ok.length; }
const compactness = +(N * 0.866 * sp * sp / (Math.PI * Rmax * Rmax)).toFixed(3);
const res = { n0: N0LEVEL, seed, cells: N, steps: t, compactness, spacing: +sp.toFixed(3), rmax: +Rmax.toFixed(1), pos: X.map((v, i) => [+v.toFixed(2), +Y[i].toFixed(2), bornAt[i]]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `n${N0LEVEL}-s${seed}.json`), JSON.stringify(res));
if (FRAMES) fs.writeFileSync(path.join(__dirname, 'out', `frames-n${N0LEVEL}-s${seed}.json`), JSON.stringify(frames));
console.log(`n0 ${N0LEVEL} s${seed} · cells ${N} in ${t} steps · compactness ${compactness} · reach ${res.rmax} · spacing ${res.spacing}`);

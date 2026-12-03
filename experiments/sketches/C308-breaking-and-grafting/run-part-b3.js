// C308 Part B3 · a second source on a sheet 128 wide (see hypothesis-part-b3.md, written before this part ran).
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const WD = 128, HT = 64, S = makeSheet(WD, HT), N = S.N;
const SEEDS = [1, 2, 3, 4, 5], DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000, DECAY1 = 1 / 16, GSTEPS1 = 5000, THR1 = Math.exp(-1);
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, STEPS = 20000, RNOISE = 0.05, INIT = 0.01, BOOST = 0.2;
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
function field(src, decay, steps) { const m = new Float64Array(N), lap = new Float64Array(N); for (let s = 0; s < steps; s++) { S.laplacian(m, lap); for (let c = 0; c < N; c++) m[c] = src[c] ? 1 : m[c] + GSTEP * (lap[c] - decay[c] * m[c]); } return m; } // fixed steps
const srcOf = (p) => Uint8Array.from({ length: N }, (_, c) => (p(...S.xy(c)) ? 1 : 0));
// thresholds as Parts A to B2: from the 64 × 64 sheet's noise-free gradients at 21 and 43 (absolute positional values)
const S64 = makeSheet(64, 64), f64 = (edge) => { const m = new Float64Array(S64.N), lap = new Float64Array(S64.N); for (let s = 0; s < GSTEPS; s++) { S64.laplacian(m, lap); for (let c = 0; c < S64.N; c++) { const [x, y] = S64.xy(c); m[c] = (edge === 'left' ? x === 0 : y === 0) ? 1 : m[c] + GSTEP * (lap[c] - DECAY * m[c]); } } return m; };
const Ac = f64('left'), Bc = f64('top'), thrA = [Ac[S64.at(21, 32)], Ac[S64.at(43, 32)]], thrB = [Bc[S64.at(32, 21)], Bc[S64.at(32, 43)]];
const band = (v, t) => (v > t[0] ? 0 : v > t[1] ? 1 : 2);
function run(seed, two) {
  const r = makeRandom(6550001 + seed * 1000), dA = new Float64Array(N), dB = new Float64Array(N), dC = new Float64Array(N), dD = new Float64Array(N);
  for (let c = 0; c < N; c++) { dA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); dB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); dC[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r)); dD[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r)); }
  const A = field(srcOf((x) => x === 0 || (two && x === WD - 1)), dA, GSTEPS), B = field(srcOf((x, y) => y === 0), dB, GSTEPS);
  const bA = Int32Array.from(A, (v) => band(v, thrA)), bB = Int32Array.from(B, (v) => band(v, thrB)), sC = new Uint8Array(N), sD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < WD && bA[S.at(X, y)] !== bA[c]) sC[c] = 1; } for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < HT && bB[S.at(x, Y)] !== bB[c]) sD[c] = 1; } }
  const C = field(sC, dC, GSTEPS1), D = field(sD, dD, GSTEPS1), zone = Int32Array.from({ length: N }, (_, c) => (C[c] > THR1 ? 1 : 0) + (D[c] > THR1 ? 2 : 0));
  const rt = makeRandom(6560001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA * (1 + RNOISE * normal(rt)); a[c] = A0 + Math.min(BOOST, BOOST * (C[c] + D[c])); u[c] = a[c] + B0 + INIT * normal(rt); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(rt); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); } } // fixed steps
  return { bA, bB, zone, u };
}
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
const tint = (col, k) => col.map((x) => Math.round(255 - (255 - x) * k));
function png(name, maps, scale = 3, gap = 8) {
  const w = WD * scale, h = maps.length * HT * scale + (maps.length - 1) * gap, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < HT * scale; y++) for (let x = 0; x < w; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = ((k * (HT * scale + gap) + y) * w + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const over = (d) => { const m = mean(Array.from(d.u)); return Array.from(d.u, (v, c) => (v > m ? [0x1b, 0x1b, 0x1b] : tint(PAL[d.bA[c] * 3 + d.bB[c]], [0.35, 0.65, 0.65, 1][d.zone[c]]))); };
const mirror = (f) => Float64Array.from({ length: N }, (_, c) => { const [x, y] = S.xy(c); return f[S.at(WD - 1 - x, y)]; });
say(`C308 Part B3 · a second source on a sheet ${WD} × ${HT} · C307's cascade, absolute thresholds · 5 seeds`);
const pics = [];
for (const two of [false, true]) {
  const runs = SEEDS.map((s) => run(s, two)), bands = (d) => { const r = []; let last = -1; for (let x = 0; x < WD; x++) { const b = d.bA[S.at(x, 32)]; if (b !== last) { r.push(`${b}@${x}`); last = b; } } return r.join(' '); };
  const mir = runs.map((d) => corr(Array.from(d.u), Array.from(mirror(d.u)))), cr = pairs.map(([i, j]) => corr(Array.from(runs[i].u), Array.from(runs[j].u)));
  say(`  ${two ? 'two sources (left and right)' : 'one source (left)'}: A bands along the middle row, seed 1: ${bands(runs[0])} · mirror symmetry ${mir.map((v) => v.toFixed(2)).join(', ')} (mean ${mean(mir).toFixed(2)}) · repeats, correlation between seeds ${mean(cr).toFixed(2)}`);
  pics.push(over(runs[0]));
}
png('mirror-wide', pics);
fs.writeFileSync(path.join(__dirname, 'out-part-b3.txt'), out.join('\n') + '\n');

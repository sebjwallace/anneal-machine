// C313 · Orientation fields (backlog B-63). See hypothesis.md (written before this ran).
// Each cell a direction aligning with its four neighbours, plus optional cues (uniform; or away from C307's boundary organisers).
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const S = makeSheet(64, 64), N = S.N, at = S.at, TAU = 2 * Math.PI;
const SEEDS = [1, 2, 3, 4, 5], RATE = 0.1, NOISE_T = 0.05, STEPS = 5000, EVERY = 500, NEAR = 3; // chosen beforehand
const DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000, DECAY1 = 1 / 16, GSTEPS1 = 5000;
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
const wrap = (d) => { while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };

// C307's organisers C and D for a seed (its draws, in its order)
function field(src, decay, steps) { const m = new Float64Array(N), L = new Float64Array(N); for (let s = 0; s < steps; s++) { S.laplacian(m, L); for (let c = 0; c < N; c++) m[c] = src[c] ? 1 : m[c] + GSTEP * (L[c] - decay[c] * m[c]); } return m; } // fixed steps
const srcOf = (p) => Uint8Array.from({ length: N }, (_, c) => (p(...S.xy(c)) ? 1 : 0)), flat = new Float64Array(N).fill(DECAY);
const Ac = field(srcOf((x) => x === 0), flat, GSTEPS), Bc = field(srcOf((x, y) => y === 0), flat, GSTEPS), thrA = [Ac[at(21, 32)], Ac[at(43, 32)]], thrB = [Bc[at(32, 21)], Bc[at(32, 43)]];
const band = (v, t) => (v > t[0] ? 0 : v > t[1] ? 1 : 2);
function organisers(seed) {
  const r = makeRandom(6510001 + seed * 1000), dA = new Float64Array(N), dB = new Float64Array(N); for (let c = 0; c < N; c++) { dA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); dB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); }
  const A = field(srcOf((x) => x === 0), dA, GSTEPS), B = field(srcOf((x, y) => y === 0), dB, GSTEPS), bA = Int32Array.from(A, (v) => band(v, thrA)), bB = Int32Array.from(B, (v) => band(v, thrB));
  const sC = new Uint8Array(N), sD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < 64 && bA[at(X, y)] !== bA[c]) sC[c] = 1; } for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < 64 && bB[at(x, Y)] !== bB[c]) sD[c] = 1; } }
  const r1 = makeRandom(6530001 + seed * 1000), dC = new Float64Array(N), dD = new Float64Array(N); for (let c = 0; c < N; c++) { dC[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); dD[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); }
  const C = field(sC, dC, GSTEPS1), D = field(sD, dD, GSTEPS1), M = Float64Array.from(C, (v, c) => v + D[c]);
  const cue = new Float64Array(N), w = new Float64Array(N); let mx = 0;
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c), gx = (M[at(Math.min(63, x + 1), y)] - M[at(Math.max(0, x - 1), y)]) / 2, gy = (M[at(x, Math.min(63, y + 1))] - M[at(x, Math.max(0, y - 1))]) / 2; cue[c] = Math.atan2(-gy, -gx); w[c] = Math.hypot(gx, gy); mx = Math.max(mx, w[c]); }
  for (let c = 0; c < N; c++) w[c] /= mx;
  return { cue, w, id9: Int32Array.from(bA, (v, c) => v * 3 + bB[c]) };
}
function defects(th) {
  const list = [];
  for (let y = 0; y < 63; y++) for (let x = 0; x < 63; x++) { const a = th[at(x, y)], b = th[at(x + 1, y)], c = th[at(x + 1, y + 1)], d = th[at(x, y + 1)]; const wnd = Math.round((wrap(b - a) + wrap(c - b) + wrap(d - c) + wrap(a - d)) / TAU); if (wnd) list.push({ x: x + 0.5, y: y + 0.5, s: wnd }); }
  return list;
}
function run(seed, G, cueOf) {
  const r = makeRandom(6800001 + seed * 1000), th = Float64Array.from({ length: N }, () => TAU * r.next()), trace = [];
  for (let t = 1; t <= STEPS; t++) { // fixed steps
    const old = Float64Array.from(th);
    for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); let p = 0; for (const [X, Y] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) if (X >= 0 && Y >= 0 && X < 64 && Y < 64) p += Math.sin(old[at(X, Y)] - old[c]); if (G) { const [cue, w] = cueOf(c); p += G * w * Math.sin(cue - old[c]); } th[c] = old[c] + RATE * p + NOISE_T * normal(r); }
    if (t % EVERY === 0) trace.push(defects(th).length);
  }
  return { th, trace, def: defects(th) };
}
const order = (th) => { let sx = 0, sy = 0; for (const v of th) { sx += Math.cos(v); sy += Math.sin(v); } return Math.hypot(sx, sy) / th.length; };
const likeness = (a, b) => mean(Array.from(a, (v, c) => Math.cos(v - b[c])));
const sameDef = (P, Q) => (P.length ? mean(P.map((p) => (Q.some((q) => q.s === p.s && Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0))) : 0);
function hsv(h, s, v) { const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s); const [r, g, b] = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][((i % 6) + 6) % 6]; return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]; }
function png(name, runs, scale = 4, gap = 6) {
  const W = runs.length * 64 * scale + (runs.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(W * h * 3, 255);
  runs.forEach((rn, k) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = hsv((((rn.th[at(Math.floor(x / scale), Math.floor(y / scale))] % TAU) + TAU) % TAU) / TAU, 0.65, 0.95), o = (y * W + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; }
    for (const d of rn.def) { const cx = Math.round((d.x + 0.5) * scale), cy = Math.round((d.y + 0.5) * scale); for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { if (dx * dx + dy * dy > 9) continue; const X = cx + dx, Y = cy + dy; if (X < 0 || Y < 0 || X >= 64 * scale || Y >= h) continue; const o = (Y * W + k * (64 * scale + gap) + X) * 3, col = d.s > 0 ? [0, 0, 0] : [255, 255, 255]; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } }
  });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${W} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const started = Date.now(), results = {}, orgs = SEEDS.map(organisers), picsOne = [];
say(`C313 · orientation fields · 64 × 64 directions aligning with four neighbours (rate ${RATE}, noise ±${NOISE_T}), random start, ${STEPS} steps · defects: +1 (black in pictures), −1 (white) · 5 seeds`);
for (const [key, G, cueOf] of [['alignment', 0, null], ['uniform', 0.2, () => [0, 1]], ['organisers', 0.2, null], ['organisers-weak', 0.05, null]]) {
  const runs = SEEDS.map((s, i) => run(s, G, cueOf || ((c) => [orgs[i].cue[c], orgs[i].w[c]])));
  const nd = runs.map((r) => r.def.length), plus = runs.map((r) => r.def.filter((d) => d.s > 0).length), minus = runs.map((r) => r.def.filter((d) => d.s < 0).length);
  const lk = mean(pairs.map(([i, j]) => likeness(runs[i].th, runs[j].th))), sd = mean(pairs.map(([i, j]) => (sameDef(runs[i].def, runs[j].def) + sameDef(runs[j].def, runs[i].def)) / 2));
  say(`  ${key.padEnd(16)}: defects at the end ${nd.join(', ')} (+1: ${plus.join(', ')}; −1: ${minus.join(', ')}) · over time, seed 1: ${runs[0].trace.join(' ')} · order ${mean(runs.map((r) => order(r.th))).toFixed(2)} · likeness between seeds ${lk.toFixed(2)} · defects in the same place ${(100 * sd).toFixed(1)}%`);
  results[key] = { defects: nd, plus, minus, trace: runs[0].trace, order: mean(runs.map((r) => order(r.th))), likeness: lk, same: sd };
  picsOne.push(runs[0]);
  if (key === 'organisers') png('organisers-seeds', runs);
}
png('arms', picsOne);
// the organisers' cue field itself, for reference
png('cue', [{ th: orgs[0].cue, def: [] }]);
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

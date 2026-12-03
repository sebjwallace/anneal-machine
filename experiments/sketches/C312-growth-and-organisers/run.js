// C312 · Growth and organisers together (backlog B-66). See hypothesis.md (written before this ran).
// C311 Part B's growing sheet and spots, with C307's horizontal organiser D (from gradient B's band boundaries) raising the activator.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const H = 64, WMAX = 64, N = WMAX * H, at = (x, y) => y * WMAX + x, S = makeSheet(64, 64);
const SEEDS = [1, 2, 3, 4, 5], DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, RNOISE = 0.05, INIT = 0.01, SETTLE = 20000, NEAR = 3, START_B = 16, BOOST = 0.2;
const DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000, DECAY1 = 1 / 16, GSTEPS1 = 5000;
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
// C307's horizontal organiser D, with C307's draws (the B gradient's draws are the second of each pair from stream 6510001; D's the second from 6530001)
function field(src, decay, steps) { const m = new Float64Array(N), L = new Float64Array(N); for (let s = 0; s < steps; s++) { S.laplacian(m, L); for (let c = 0; c < N; c++) m[c] = src[c] ? 1 : m[c] + GSTEP * (L[c] - decay[c] * m[c]); } return m; } // fixed steps
const Bc = field(Uint8Array.from({ length: N }, (_, c) => (Math.floor(c / 64) === 0 ? 1 : 0)), new Float64Array(N).fill(DECAY), GSTEPS), thrB = [Bc[at(32, 21)], Bc[at(32, 43)]];
const band = (v) => (v > thrB[0] ? 0 : v > thrB[1] ? 1 : 2);
function organiserD(seed) {
  const r = makeRandom(6510001 + seed * 1000), dB = new Float64Array(N); for (let c = 0; c < N; c++) { normal(r); dB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); }
  const r1 = makeRandom(6530001 + seed * 1000), dD = new Float64Array(N); for (let c = 0; c < N; c++) { normal(r1); dD[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); }
  const B = field(Uint8Array.from({ length: N }, (_, c) => (Math.floor(c / 64) === 0 ? 1 : 0)), dB, GSTEPS), bB = Int32Array.from(B, band), sD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const x = c % 64, y = Math.floor(c / 64); for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < 64 && bB[at(x, Y)] !== bB[c]) sD[c] = 1; } }
  return field(sD, dD, GSTEPS1);
}
function lap(f, w, o) { for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const c = at(x, y); o[c] = f[at(Math.max(0, x - 1), y)] + f[at(Math.min(w - 1, x + 1), y)] + f[at(x, Math.max(0, y - 1))] + f[at(x, Math.min(H - 1, y + 1))] - 4 * f[c]; } }
const copyColumn = (arr, w) => { for (let y = 0; y < H; y++) arr[at(w, y)] = arr[at(w - 1, y)]; };
function grow(seed, every, D) {
  const r = makeRandom(6520001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA * (1 + RNOISE * normal(r)); a[c] = A0 + Math.min(BOOST, BOOST * D[c]); u[c] = a[c] + B0 + INIT * normal(r); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(r); }
  let w = every ? START_B : WMAX; const total = (every ? (WMAX - START_B) * every : 0) + SETTLE;
  for (let t = 1; t <= total; t++) { // fixed steps
    if (every && t % every === 0 && w < WMAX) { copyColumn(u, w); copyColumn(v, w); w++; }
    lap(u, w, lu); lap(v, w, lv);
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const c = at(x, y), uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); }
  }
  return u;
}
function spots(f) {
  const m = mean(Array.from(f)), seen = new Uint8Array(N), list = [];
  for (let c = 0; c < N; c++) { if (seen[c] || f[c] <= m) continue; const cells = [c]; seen[c] = 1; const st = [c]; while (st.length) { const k = st.pop(), x = k % 64, y = Math.floor(k / 64); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = at(X, Y); if (!seen[j] && f[j] > m) { seen[j] = 1; st.push(j); cells.push(j); } } } list.push({ x: mean(cells.map((k) => k % 64)), y: mean(cells.map((k) => Math.floor(k / 64))) }); }
  return list;
}
const samePlace = (P, Q) => (P.length ? mean(P.map((p) => (Q.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0))) : 0);
function png(name, maps, scale = 4, gap = 6) { const W = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(W * h * 3, 255); maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * W + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } }); const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${W} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm); }
const fieldMap = (f) => { const lo = Math.min(...f), hi = Math.max(...f); return Array.from(f, (val) => { const t = (val - lo) / (hi - lo || 1); return [Math.round(255 - t * (255 - 0x1b)), Math.round(255 - t * (255 - 0x64)), Math.round(255 - t * (255 - 0xbe))]; }); };
const started = Date.now(), results = {}, Ds = SEEDS.map(organiserD);
say(`C312 · growth and organisers · C311 Part B's growing sheet (16 → 64 columns, then ${SETTLE} steps) · C307's horizontal organiser D (gradient B's band boundaries), activator + ${BOOST} × D (capped) · 5 seeds`);
for (const every of [0, 500, 2000]) {
  const fields = SEEDS.map((s, i) => grow(s, every, Ds[i])), sp = fields.map(spots);
  const cr = pairs.map(([i, j]) => corr(Array.from(fields[i]), Array.from(fields[j]))), same = pairs.map(([i, j]) => (samePlace(sp[i], sp[j]) + samePlace(sp[j], sp[i])) / 2);
  const thirds = [0, 1, 2].map((tq) => mean(pairs.map(([i, j]) => { const idx = []; for (let c = 0; c < N; c++) if (Math.floor((c % 64) / 21.34) === tq) idx.push(c); return corr(idx.map((c) => fields[i][c]), idx.map((c) => fields[j][c])); })));
  const label = every ? `growing, a column every ${every} steps, with D` : 'fixed sheet with D';
  say(`  ${label.padEnd(42)}: spots ${sp.map((s) => s.length).join(', ')} · field correlation between seeds ${mean(cr).toFixed(2)} (range ${Math.min(...cr).toFixed(2)}–${Math.max(...cr).toFixed(2)}; thirds along x ${thirds.map((v) => v.toFixed(2)).join(', ')}) · spots in the same place ${(100 * mean(same)).toFixed(1)}%`);
  results[every] = { corr: mean(cr), thirds, same: mean(same), counts: sp.map((s) => s.length) };
  png(`spots-${every || 'fixed'}`, fields.map(fieldMap));
}
say('  (references, C311: growing without D, a column every 500 steps 0.24 / 38.2%; every 2,000 steps 0.05 / 22.5%; fixed free sheet −0.04 / 17.1%)');
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

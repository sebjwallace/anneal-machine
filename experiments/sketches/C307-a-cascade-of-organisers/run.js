// C307 · A cascade of organisers (backlog B-58). See hypothesis.md (written before this ran).
// Level 0: C306's gradients and 9 regions. Level 1: boundary cells make C (vertical) and D (horizontal), short-range: zones within regions.
// Level 2: Turing repeats, free (C306 reference), anchored by a stronger edge gradient, or anchored by the organisers.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');

const S = makeSheet(64, 64), N = S.N;
const SEEDS = [1, 2, 3, 4, 5], DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000; // C306's gradients
const DECAY1 = 1 / 16, GSTEPS1 = 5000, THR1 = Math.exp(-1); // level 1, chosen beforehand (decay length 4; threshold about 0.37)
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, STEPS = 20000, RNOISE = 0.05, INIT = 0.01; // C306's reactions
const BOOST = 0.2, NEAR = 3; // level 2 and the "same place" reading, chosen beforehand
const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db); };
const pairs = []; for (let i = 0; i < SEEDS.length; i++) for (let j = i + 1; j < SEEDS.length; j++) pairs.push([i, j]);

// a chemical held at 1 in its source cells, diffusing (rate 1) and decaying (each cell its own rate)
function field(isSource, decay, steps) {
  const m = new Float64Array(N), lap = new Float64Array(N);
  for (let s = 0; s < steps; s++) { S.laplacian(m, lap); for (let c = 0; c < N; c++) m[c] = isSource[c] ? 1 : m[c] + GSTEP * (lap[c] - decay[c] * m[c]); } // fixed steps
  return m;
}
const edge = (which) => Uint8Array.from({ length: N }, (_, c) => { const [x, y] = S.xy(c); return which === 'left' ? x === 0 : y === 0; });
const flat = new Float64Array(N).fill(DECAY), A_clean = field(edge('left'), flat, GSTEPS), B_clean = field(edge('top'), flat, GSTEPS);
const thrA = [A_clean[S.at(21, 32)], A_clean[S.at(43, 32)]], thrB = [B_clean[S.at(32, 21)], B_clean[S.at(32, 43)]];
const band = (v, thr) => (v > thr[0] ? 0 : v > thr[1] ? 1 : 2);

const seedData = SEEDS.map((seed) => {
  const r = makeRandom(6510001 + seed * 1000), decA = new Float64Array(N), decB = new Float64Array(N); // C306's draws, in C306's order
  for (let c = 0; c < N; c++) { decA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); decB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); }
  const A = field(edge('left'), decA, GSTEPS), B = field(edge('top'), decB, GSTEPS), bA = new Int32Array(N), bB = new Int32Array(N);
  for (let c = 0; c < N; c++) { bA[c] = band(A[c], thrA); bB[c] = band(B[c], thrB); }
  // level 1: boundary cells are sources
  const srcC = new Uint8Array(N), srcD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < 64 && bA[S.at(X, y)] !== bA[c]) srcC[c] = 1; } for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < 64 && bB[S.at(x, Y)] !== bB[c]) srcD[c] = 1; } }
  const r1 = makeRandom(6530001 + seed * 1000), decC = new Float64Array(N), decD = new Float64Array(N);
  for (let c = 0; c < N; c++) { decC[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); decD[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); }
  const C = field(srcC, decC, GSTEPS1), D = field(srcD, decD, GSTEPS1), zone = new Int32Array(N), id36 = new Int32Array(N);
  for (let c = 0; c < N; c++) { zone[c] = (C[c] > THR1 ? 1 : 0) + (D[c] > THR1 ? 2 : 0); id36[c] = (bA[c] * 3 + bB[c]) * 4 + zone[c]; }
  return { seed, A, B, C, D, id9: Int32Array.from(bA, (v, c) => v * 3 + bB[c]), zone, id36 };
});

function turing(seed, aOf) { // C306's reaction and draws; aOf(c) the activator's production
  const r = makeRandom(6520001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA * (1 + RNOISE * normal(r)); a[c] = aOf(c); u[c] = a[c] + B0 + INIT * normal(r); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(r); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); } } // fixed steps
  return u;
}
function spots(f) {
  const m = mean(Array.from(f)), seen = new Uint8Array(N), list = [];
  for (let c = 0; c < N; c++) {
    if (seen[c] || f[c] <= m) continue;
    const cells = [c]; seen[c] = 1; const st = [c];
    while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = S.at(X, Y); if (!seen[j] && f[j] > m) { seen[j] = 1; st.push(j); cells.push(j); } } }
    list.push({ x: mean(cells.map((k) => S.xy(k)[0])), y: mean(cells.map((k) => S.xy(k)[1])), size: cells.length });
  }
  return list;
}
const samePlace = (P, Q) => mean(P.map((p) => (Q.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0)));

// pictures
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
const tint = (col, k) => col.map((x) => Math.round(255 - (255 - x) * k));
function png(name, maps, scale = 4, gap = 6) {
  const w = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * w + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf]));
  execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const zoneMap = (d) => Array.from(d.id9, (k, c) => tint(PAL[k], [0.35, 0.65, 0.65, 1][d.zone[c]])); // core light, rims mid, corners full
const fieldMap = (f) => { const lo = Math.min(...f), hi = Math.max(...f); return Array.from(f, (v) => { const t = (v - lo) / (hi - lo || 1); return [Math.round(255 - t * (255 - 0x1b)), Math.round(255 - t * (255 - 0x64)), Math.round(255 - t * (255 - 0xbe))]; }); };

const started = Date.now();
say(`C307 · a cascade of organisers · C306's sheet, noise and 5 seeds · level 1: boundary cells make C (vertical) and D (horizontal), decay length 4, ±${100 * NOISE}% noise, threshold ${THR1.toFixed(2)} · level 2: Turing (γ ${GAMMA}), activator raised by ${BOOST} × (C + D) (capped at +${BOOST}) or by ${BOOST} × A`);
say('');
say('level 0 (regions) and level 1 (zones within regions: core, vertical rim, horizontal rim, corner; 36 identities)');
const agree = (key) => pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += seedData[i][key][c] === seedData[j][key][c]; return n / N; });
const a9 = agree('id9'), a36 = agree('id36');
const zoneShare = seedData.map((d) => [0, 1, 2, 3].map((z) => d.zone.filter((v) => v === z).length));
const byZone = [0, 1, 2, 3].map((z) => mean(pairs.map(([i, j]) => { let n = 0, m = 0; for (let c = 0; c < N; c++) if (seedData[i].zone[c] === z) { m++; n += seedData[j].id36[c] === seedData[i].id36[c]; } return n / m; })));
say(`  agreement between seeds: 9 regions ${(100 * mean(a9)).toFixed(1)}% · 36 identities ${(100 * mean(a36)).toFixed(1)}% (range ${(100 * Math.min(...a36)).toFixed(1)}–${(100 * Math.max(...a36)).toFixed(1)}%)`);
say(`  by zone (cells of that zone in one seed with the same identity in another): core ${(100 * byZone[0]).toFixed(1)}%, vertical rim ${(100 * byZone[1]).toFixed(1)}%, horizontal rim ${(100 * byZone[2]).toFixed(1)}%, corner ${(100 * byZone[3]).toFixed(1)}%`);
say(`  cells per zone (core, vertical rim, horizontal rim, corner), per seed: ${zoneShare.map((z) => z.join('/')).join(' · ')}`);
png('zones-seeds', seedData.map(zoneMap));
const results = { level0: mean(a9), level1: { agree: mean(a36), byZone, zoneShare } };

for (const [key, label, aOf] of [
  ['free', 'level 2 · free repeats (C306 reference)', () => () => A0],
  ['edge', 'level 2 · anchored by the edge gradient A, boost 0.2', (d) => (c) => A0 + BOOST * d.A[c]],
  ['organisers', 'level 2 · anchored by the organisers C and D, boost 0.2', (d) => (c) => A0 + Math.min(BOOST, BOOST * (d.C[c] + d.D[c]))],
]) {
  say('');
  say(label);
  const fields = seedData.map((d) => turing(d.seed, aOf(d))), sp = fields.map(spots), counts = sp.map((p) => p.length);
  const cr = pairs.map(([i, j]) => corr(fields[i], fields[j]));
  const crZone = [0, 1].map((rim) => mean(pairs.map(([i, j]) => { const idx = []; for (let c = 0; c < N; c++) if ((seedData[0].zone[c] > 0 ? 1 : 0) === rim) idx.push(c); return corr(idx.map((c) => fields[i][c]), idx.map((c) => fields[j][c])); })));
  const same = pairs.map(([i, j]) => (samePlace(sp[i], sp[j]) + samePlace(sp[j], sp[i])) / 2);
  const perRegion = sp.map((p) => { const n = new Array(9).fill(0); for (const q of p) n[seedData[0].id9[S.at(Math.round(q.x), Math.round(q.y))]]++; return n; });
  say(`  spots per seed ${counts.join(', ')} (spread ${sd(counts).toFixed(1)}) · spots in the same place in another seed (within ${NEAR} cells) ${(100 * mean(same)).toFixed(1)}% (range ${(100 * Math.min(...same)).toFixed(1)}–${(100 * Math.max(...same)).toFixed(1)}%)`);
  say(`  field correlation between seeds ${mean(cr).toFixed(2)} (range ${Math.min(...cr).toFixed(2)}–${Math.max(...cr).toFixed(2)}) · in cores ${crZone[0].toFixed(2)}, in rims and corners ${crZone[1].toFixed(2)}`);
  say(`  spots per region (seed 1's regions), per seed: ${perRegion.map((n) => n.join('')).join(' · ')}`);
  png(`${key}-seeds`, fields.map(fieldMap));
  results[key] = { counts, same, corr: cr, crZone, perRegion };
  if (key === 'organisers') { const d = seedData[0], f = fields[0], m = mean(Array.from(f)); png('cascade', [zoneMap(d), fieldMap(f), Array.from(f, (v, c) => (v > m ? [0x1b, 0x1b, 0x1b] : zoneMap(d)[c]))], 5, 8); }
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

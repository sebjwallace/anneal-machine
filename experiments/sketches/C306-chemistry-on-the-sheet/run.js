// C306 · Chemistry on the sheet (backlog B-55). See hypothesis.md (written before this ran) and calibrate.txt (γ, before the main runs).
// Four conditions × 5 seeds: gradients and thresholds; Turing repeats free; anchored by a gradient; composed with a second gradient.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');

const S = makeSheet(64, 64), N = S.N, W = 64;
const SEEDS = [1, 2, 3, 4, 5], DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000; // gradients (chosen beforehand)
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, STEPS = 20000, RNOISE = 0.05, INIT = 0.01; // reactions (γ from the calibration)
const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => x.reduce((a, b) => a + b, 0) / x.length;
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db); };
const pairs = []; for (let i = 0; i < SEEDS.length; i++) for (let j = i + 1; j < SEEDS.length; j++) pairs.push([i, j]);

// a morphogen made along one edge (held at 1 there), diffusing (rate 1) and decaying (each cell its own rate)
function gradient(edge, decay) {
  const m = new Float64Array(N), lap = new Float64Array(N);
  const source = (c) => { const [x, y] = S.xy(c); return edge === 'left' ? x === 0 : y === 0; };
  for (let s = 0; s < GSTEPS; s++) { S.laplacian(m, lap); for (let c = 0; c < N; c++) m[c] = source(c) ? 1 : m[c] + GSTEP * (lap[c] - decay[c] * m[c]); } // fixed steps
  return m;
}
const flat = new Float64Array(N).fill(DECAY), A_clean = gradient('left', flat), B_clean = gradient('top', flat);
const thrA = [A_clean[S.at(21, 32)], A_clean[S.at(43, 32)]], thrB = [B_clean[S.at(32, 21)], B_clean[S.at(32, 43)]];
const band = (v, thr) => (v > thr[0] ? 0 : v > thr[1] ? 1 : 2);

// per seed: noisy gradients and identities
const seedData = SEEDS.map((seed) => {
  const r = makeRandom(6510001 + seed * 1000), decA = new Float64Array(N), decB = new Float64Array(N);
  for (let c = 0; c < N; c++) { decA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); decB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); }
  const A = gradient('left', decA), B = gradient('top', decB), id = new Int32Array(N);
  for (let c = 0; c < N; c++) id[c] = band(A[c], thrA) * 3 + band(B[c], thrB);
  return { seed, A, B, id };
});

// Schnakenberg, with per-cell rates (each cell's own factor) and optional morphogen-set parameters
function turing(seed, { anchor = null, gammaOf = null }) {
  const r = makeRandom(6520001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = (gammaOf ? gammaOf(c) : GAMMA) * (1 + RNOISE * normal(r)); a[c] = A0 + (anchor ? 0.1 * anchor[c] : 0); u[c] = a[c] + B0 + INIT * normal(r); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(r); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); } } // fixed steps
  return u;
}
function patches(f) {
  const m = mean(Array.from(f)), lab = new Int32Array(N).fill(-1), list = [];
  for (let c = 0; c < N; c++) {
    if (lab[c] >= 0 || f[c] <= m) continue;
    const cells = [c]; lab[c] = list.length; const st = [c];
    while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = S.at(X, Y); if (lab[j] < 0 && f[j] > m) { lab[j] = list.length; st.push(j); cells.push(j); } } }
    const xs = cells.map((k) => S.xy(k)[0]), ys = cells.map((k) => S.xy(k)[1]), mx = mean(xs), my = mean(ys);
    let sxx = 0, syy = 0, sxy = 0; for (let i = 0; i < cells.length; i++) { sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; sxy += (xs[i] - mx) * (ys[i] - my); }
    sxx /= cells.length; syy /= cells.length; sxy /= cells.length;
    const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = Math.max(1e-6, tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det)));
    list.push({ size: cells.length, cx: mx, cy: my, elong: Math.sqrt(l1 / l2) });
  }
  return list;
}

// ---- pictures (from the data): PPM written, converted to PNG ----
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
function png(name, maps, scale = 4, gap = 6) { // maps: arrays of [r,g,b] per cell
  const w = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * w + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf]));
  execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const idMap = (id) => Array.from(id, (k) => PAL[k]);
const fieldMap = (f) => { const lo = Math.min(...f), hi = Math.max(...f); return Array.from(f, (v) => { const t = (v - lo) / (hi - lo || 1), s = Math.round(255 - t * (255 - 0x1b)), g2 = Math.round(255 - t * (255 - 0x64)), b2 = Math.round(255 - t * (255 - 0xbe)); return [s, g2, b2]; }); };

const started = Date.now();
say(`C306 · chemistry on the sheet · 64 × 64 cells, no wiring · ${SEEDS.length} seeds (each cell's own rates: gradients' decay ±${100 * NOISE}%, reactions' γ ±${100 * RNOISE}%) · gradients: decay length 16, made at the left (A) and top (B) edges · Schnakenberg a ${A0}, b ${B0}, inhibitor ${DV}× faster, γ ${GAMMA} (calibrated: about 12 cells apart)`);
// 1 · regions
say('');
say('1 · gradients and thresholds (9 identities: 3 bands of A × 3 of B)');
const ragged = seedData.map(({ id }) => { let extra = 0; for (let y = 0; y < 64; y++) { let ch = 0; for (let x = 1; x < 64; x++) if (Math.floor(id[S.at(x, y)] / 3) !== Math.floor(id[S.at(x - 1, y)] / 3)) ch++; extra += Math.max(0, ch - 2); } for (let x = 0; x < 64; x++) { let ch = 0; for (let y = 1; y < 64; y++) if (id[S.at(x, y)] % 3 !== id[S.at(x, y - 1)] % 3) ch++; extra += Math.max(0, ch - 2); } return extra / 128; });
const areas = seedData.map(({ id }) => { const a = new Array(9).fill(0); for (const k of id) a[k]++; return a; });
const same = pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += seedData[i].id[c] === seedData[j].id[c]; return n / N; });
const nearFar = seedData.map(({ id }) => { let near = 0, far = 0; for (let y = 0; y < 64; y++) { let chN = 0, chF = 0; for (let x = 1; x < 64; x++) if (Math.floor(id[S.at(x, y)] / 3) !== Math.floor(id[S.at(x - 1, y)] / 3)) { if (x < 32) chN++; else chF++; } near += Math.max(0, chN - 1); far += Math.max(0, chF - 1); } return [near / 64, far / 64]; });
say(`  regions' areas (cells), per seed: ${areas.map((a) => a.join('/')).join(' · ')}`);
say(`  ragged boundaries (extra identity changes per row or column; 0 is clean): ${ragged.map((v) => v.toFixed(2)).join(', ')} · near boundary (A, x < 32) ${mean(nearFar.map((p) => p[0])).toFixed(2)}, far boundary ${mean(nearFar.map((p) => p[1])).toFixed(2)} per row`);
say(`  reproducibility: cells with the same identity in two seeds, mean over pairs ${(100 * mean(same)).toFixed(1)}% (range ${(100 * Math.min(...same)).toFixed(1)}–${(100 * Math.max(...same)).toFixed(1)}%)`);
png('regions-seeds', seedData.map((d) => idMap(d.id)));

// 2–4 · repeats
const results = { regions: { areas, ragged, same, nearFar } };
for (const [key, label, opts] of [
  ['free', '2 · repeats from noise (Turing, uniform)', () => ({})],
  ['anchored', '3 · repeats anchored by gradient A (activator made a little more where A is high)', (d) => ({ anchor: d.A })],
  ['composed', '4 · composition: anchored by A, repeat size set by B (γ from 1 at the top to about 2 at the bottom)', (d) => ({ anchor: d.A, gammaOf: (c) => GAMMA * (1 + (1 - d.B[c])) })],
]) {
  say('');
  say(label);
  const fields = seedData.map((d) => turing(d.seed, opts(d))), pl = fields.map(patches);
  const counts = pl.map((p) => p.length), elong = pl.map((p) => mean(p.map((q) => q.elong)));
  const cr = pairs.map(([i, j]) => corr(fields[i], fields[j]));
  const thirds = [0, 1, 2].map((t) => pairs.map(([i, j]) => { const idx = []; for (let c = 0; c < N; c++) { const x = S.xy(c)[0]; if (Math.floor(x / 21.34) === t) idx.push(c); } return corr(idx.map((c) => fields[i][c]), idx.map((c) => fields[j][c])); }));
  say(`  patches per seed ${counts.join(', ')} (spread ${sd(counts).toFixed(1)}) · spacing about ${Math.sqrt(N / mean(counts)).toFixed(1)} cells · elongation (1 = round) mean ${mean(elong).toFixed(2)} (largest per seed ${pl.map((p) => Math.max(...p.map((q) => q.elong)).toFixed(1)).join(', ')})`);
  say(`  reproducibility: field correlation between seeds, mean over pairs ${mean(cr).toFixed(2)} (range ${Math.min(...cr).toFixed(2)}–${Math.max(...cr).toFixed(2)}) · by thirds across the sheet (left, near A's source → right): ${thirds.map((t) => mean(t).toFixed(2)).join(', ')}`);
  const byBand = [0, 1, 2].map((t) => pl.map((p) => p.filter((q) => Math.floor(q.cy / 21.34) === t)));
  say(`  by thirds down the sheet (top → bottom): patches ${byBand.map((b) => mean(b.map((x) => x.length)).toFixed(1)).join(', ')} · mean patch size (cells) ${byBand.map((b) => mean(b.flat().map((q) => q.size)).toFixed(1)).join(', ')}`);
  png(`${key}-seeds`, fields.map(fieldMap));
  results[key] = { counts, elong, corr: cr, thirds: thirds.map(mean), byBand: byBand.map((b) => b.map((x) => x.length)) };
  if (key === 'composed') { // composition picture: regions under the repeats (repeats drawn dark over each region's colour)
    const d = seedData[0], f = fields[0], m = mean(Array.from(f));
    png('composition', [idMap(d.id), fieldMap(f), Array.from(f, (v, c) => (v > m ? [0x1b, 0x1b, 0x1b] : PAL[d.id[c]].map((x) => Math.round(255 - (255 - x) * 0.45))))], 5, 8);
  }
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

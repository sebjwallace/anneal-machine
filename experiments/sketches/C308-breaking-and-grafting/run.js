// C308 · Breaking and grafting (backlog B-59). See hypothesis.md (written before this ran).
// C307's cascade (the same settings, noise and seeds). Part A: cut a square, let it regrow. Part B1: a second source of A at the right
// edge. Part B2: a line of cells grafted as an organiser (making C) in the top-left region's core.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');

const S = makeSheet(64, 64), N = S.N;
const SEEDS = [1, 2, 3, 4, 5], DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000; // C306/C307
const DECAY1 = 1 / 16, GSTEPS1 = 5000, THR1 = Math.exp(-1); // C307 level 1
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, STEPS = 20000, RNOISE = 0.05, INIT = 0.01, BOOST = 0.2, NEAR = 3; // C307 level 2
const CUT = [22, 41], GRAFT = { x: 10, y0: 4, y1: 16 }; // C308, chosen beforehand
const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };
const pairs = []; for (let i = 0; i < SEEDS.length; i++) for (let j = i + 1; j < SEEDS.length; j++) pairs.push([i, j]);
const inCut = (c) => { const [x, y] = S.xy(c); return x >= CUT[0] && x <= CUT[1] && y >= CUT[0] && y <= CUT[1]; };
const cutCells = [...Array(N).keys()].filter(inCut);

function field(isSource, decay, steps, init = null) {
  const m = init ? Float64Array.from(init) : new Float64Array(N), lap = new Float64Array(N);
  for (let s = 0; s < steps; s++) { S.laplacian(m, lap); for (let c = 0; c < N; c++) m[c] = isSource[c] ? 1 : m[c] + GSTEP * (lap[c] - decay[c] * m[c]); } // fixed steps
  return m;
}
const srcOf = (pred) => Uint8Array.from({ length: N }, (_, c) => (pred(...S.xy(c)) ? 1 : 0));
const flat = new Float64Array(N).fill(DECAY), A_clean = field(srcOf((x) => x === 0), flat, GSTEPS), B_clean = field(srcOf((x, y) => y === 0), flat, GSTEPS);
const thrA = [A_clean[S.at(21, 32)], A_clean[S.at(43, 32)]], thrB = [B_clean[S.at(32, 21)], B_clean[S.at(32, 43)]];
const band = (v, thr) => (v > thr[0] ? 0 : v > thr[1] ? 1 : 2);

// each seed's cells: their own rates (C306/C307's draws, in the same order)
const cellsOf = (seed) => {
  const r = makeRandom(6510001 + seed * 1000), decA = new Float64Array(N), decB = new Float64Array(N);
  for (let c = 0; c < N; c++) { decA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); decB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); }
  const r1 = makeRandom(6530001 + seed * 1000), decC = new Float64Array(N), decD = new Float64Array(N);
  for (let c = 0; c < N; c++) { decC[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); decD[c] = DECAY1 * Math.max(0.2, 1 + NOISE * normal(r1)); }
  return { decA, decB, decC, decD };
};
// levels 0 and 1, optionally from given starting fields (for regrowth), with a mirror source or a grafted organiser
function develop(cells, { mirror = false, graft = false, init = null } = {}) {
  const A = field(srcOf((x) => x === 0 || (mirror && x === 63)), cells.decA, GSTEPS, init && init.A), B = field(srcOf((x, y) => y === 0), cells.decB, GSTEPS, init && init.B);
  const bA = Int32Array.from(A, (v) => band(v, thrA)), bB = Int32Array.from(B, (v) => band(v, thrB));
  const sC = new Uint8Array(N), sD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < 64 && bA[S.at(X, y)] !== bA[c]) sC[c] = 1; } for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < 64 && bB[S.at(x, Y)] !== bB[c]) sD[c] = 1; } if (graft && x === GRAFT.x && y >= GRAFT.y0 && y <= GRAFT.y1) sC[c] = 1; }
  const C = field(sC, cells.decC, GSTEPS1, init && init.C), D = field(sD, cells.decD, GSTEPS1, init && init.D);
  const zone = Int32Array.from({ length: N }, (_, c) => (C[c] > THR1 ? 1 : 0) + (D[c] > THR1 ? 2 : 0)), id9 = Int32Array.from(bA, (v, c) => v * 3 + bB[c]);
  return { A, B, C, D, bA, zone, id9, id36: Int32Array.from(id9, (v, c) => v * 4 + zone[c]), sC };
}
function turingStart(seed, aOf) {
  const r = makeRandom(6520001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA * (1 + RNOISE * normal(r)); a[c] = aOf(c); u[c] = a[c] + B0 + INIT * normal(r); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(r); }
  return { u, v, g, a };
}
function turingRun(st, steps) {
  const { u, v, g, a } = st, lu = new Float64Array(N), lv = new Float64Array(N);
  for (let s = 0; s < steps; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); } } // fixed steps
  return st;
}
const orgA = (d) => (c) => A0 + Math.min(BOOST, BOOST * (d.C[c] + d.D[c]));
function spots(f) {
  const m = mean(Array.from(f)), seen = new Uint8Array(N), list = [];
  for (let c = 0; c < N; c++) {
    if (seen[c] || f[c] <= m) continue;
    const cells = [c]; seen[c] = 1; const st = [c];
    while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = S.at(X, Y); if (!seen[j] && f[j] > m) { seen[j] = 1; st.push(j); cells.push(j); } } }
    list.push({ x: mean(cells.map((k) => S.xy(k)[0])), y: mean(cells.map((k) => S.xy(k)[1])) });
  }
  return list;
}
const samePlace = (P, Q) => (P.length ? mean(P.map((p) => (Q.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0))) : 0);
const mirrorOf = (f) => Float64Array.from({ length: N }, (_, c) => { const [x, y] = S.xy(c); return f[S.at(63 - x, y)]; });

// pictures
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
const tint = (col, k) => col.map((x) => Math.round(255 - (255 - x) * k));
function png(name, maps, scale = 4, gap = 6) {
  const w = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * w + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf]));
  execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const zoneMap = (d) => Array.from(d.id9, (k, c) => tint(PAL[k], [0.35, 0.65, 0.65, 1][d.zone[c]]));
const overMap = (d, f, mark = null) => { const m = mean(Array.from(f)); return Array.from(f, (v, c) => (mark && mark(c) ? [0xd0, 0x10, 0x10] : v > m ? [0x1b, 0x1b, 0x1b] : zoneMap(d)[c])); };
const fieldMap = (f) => { const lo = Math.min(...f), hi = Math.max(...f); return Array.from(f, (v) => { const t = (v - lo) / (hi - lo || 1); return [Math.round(255 - t * (255 - 0x1b)), Math.round(255 - t * (255 - 0x64)), Math.round(255 - t * (255 - 0xbe))]; }); };

const started = Date.now(), results = {};
say(`C308 · breaking and grafting · C307's cascade (5 seeds) · Part A: cut x, y ${CUT[0]}–${CUT[1]} (${cutCells.length} cells), regrow ${STEPS} steps · Part B1: A made at the right edge too · Part B2: cells x ${GRAFT.x}, y ${GRAFT.y0}–${GRAFT.y1} make C`);

// ---- Part A ----
say('');
say('Part A · cut and regrow');
for (const kind of ['organisers', 'free']) {
  const rows = [];
  for (const seed of SEEDS) {
    const cells = cellsOf(seed), d = develop(cells), aOf = kind === 'free' ? () => A0 : orgA(d), st = turingRun(turingStart(seed, aOf), STEPS);
    const before = Float64Array.from(st.u), spBefore = spots(before).filter((p) => inCut(S.at(Math.round(p.x), Math.round(p.y))));
    // the cut: every chemical in the square to zero; the repeat chemistry to its uniform state with fresh noise
    const wipe = (f) => { const g2 = Float64Array.from(f); for (const c of cutCells) g2[c] = 0; return g2; };
    const d2 = develop(cells, { init: { A: wipe(d.A), B: wipe(d.B), C: wipe(d.C), D: wipe(d.D) } });
    const rf = makeRandom(6540001 + seed * 1000), a2 = kind === 'free' ? () => A0 : orgA(d2);
    for (let c = 0; c < N; c++) st.a[c] = a2(c);
    for (const c of cutCells) { st.u[c] = st.a[c] + B0 + INIT * normal(rf); st.v[c] = B0 / (st.a[c] + B0) ** 2 + INIT * normal(rf); }
    turingRun(st, STEPS);
    const spAfter = spots(st.u).filter((p) => inCut(S.at(Math.round(p.x), Math.round(p.y))));
    const idSame = cutCells.filter((c) => d2.id36[c] === d.id36[c]).length / cutCells.length;
    rows.push({ seed, idSame, corrCut: corr(cutCells.map((c) => before[c]), cutCells.map((c) => st.u[c])), corrAll: corr(Array.from(before), Array.from(st.u)), same: (samePlace(spBefore, spAfter) + samePlace(spAfter, spBefore)) / 2, nBefore: spBefore.length, nAfter: spAfter.length, d, before, after: Float64Array.from(st.u) });
  }
  say(`  ${kind}: identities in the square back as before ${rows.map((r) => (100 * r.idSame).toFixed(1) + '%').join(', ')} · repeats in the square, correlation with before ${rows.map((r) => r.corrCut.toFixed(2)).join(', ')} (mean ${mean(rows.map((r) => r.corrCut)).toFixed(2)}) · whole sheet ${mean(rows.map((r) => r.corrAll)).toFixed(2)} · spots in the square before / after ${rows.map((r) => `${r.nBefore}/${r.nAfter}`).join(', ')}, back in the same place ${(100 * mean(rows.map((r) => r.same))).toFixed(1)}%`);
  results[`cut-${kind}`] = rows.map(({ seed, idSame, corrCut, corrAll, same, nBefore, nAfter }) => ({ seed, idSame, corrCut, corrAll, same, nBefore, nAfter }));
  const r0 = rows[0], edgeMark = (c) => { const [x, y] = S.xy(c); return inCut(c) && (x === CUT[0] || x === CUT[1] || y === CUT[0] || y === CUT[1]); };
  png(`cut-${kind}`, [overMap(r0.d, r0.before, edgeMark), overMap(r0.d, r0.after, edgeMark)], 5, 8);
}

// ---- Part B ----
for (const [key, label, opts] of [['normal', 'the normal sheet (C307)', {}], ['mirror', 'Part B1 · A made at both edges', { mirror: true }], ['graft', 'Part B2 · an organiser grafted into the top-left core', { graft: true }]]) {
  say('');
  say(label);
  const devs = SEEDS.map((seed) => develop(cellsOf(seed), opts)), fields = SEEDS.map((seed, i) => turingRun(turingStart(seed, orgA(devs[i])), STEPS).u);
  const bandsRow = devs.map((d) => { const r = []; let last = -1; for (let x = 0; x < 64; x++) { const b = d.bA[S.at(x, 32)]; if (b !== last) { r.push(`${b}@${x}`); last = b; } } return r.join(' '); });
  const agree = mean(pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += devs[i].id36[c] === devs[j].id36[c]; return n / N; }));
  const crSeeds = mean(pairs.map(([i, j]) => corr(fields[i], fields[j]))), mir = fields.map((f) => corr(f, mirrorOf(f)));
  say(`  A bands along the middle row (band@from x), seed 1: ${bandsRow[0]} · identities agree between seeds ${(100 * agree).toFixed(1)}% · repeats: correlation between seeds ${crSeeds.toFixed(2)} · mirror symmetry (field against its left–right mirror) ${mir.map((v) => v.toFixed(2)).join(', ')} (mean ${mean(mir).toFixed(2)}) · spots per seed ${fields.map((f) => spots(f).length).join(', ')}`);
  results[key] = { devs, fields, agree, crSeeds, mir, bandsRow };
}
// the graft against the normal sheet, per seed
{
  const nf = results.normal.fields, gf = results.graft.fields, region0 = (c) => results.normal.devs[0].id9[c] === 0;
  const inside = [...Array(N).keys()].filter(region0), outside = [...Array(N).keys()].filter((c) => !region0(c));
  const rows = SEEDS.map((_, i) => { const sn = spots(nf[i]), sg = spots(gf[i]); const onLine = sg.filter((p) => Math.abs(p.x - GRAFT.x) <= 2 && p.y >= GRAFT.y0 - 2 && p.y <= GRAFT.y1 + 2).length; const moved = sg.filter((p) => !sn.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR)).length; return { inside: corr(inside.map((c) => nf[i][c]), inside.map((c) => gf[i][c])), outside: corr(outside.map((c) => nf[i][c]), outside.map((c) => gf[i][c])), onLine, moved, n: sg.length, nNormal: sn.length }; });
  say('');
  say(`Part B2 against the normal sheet (same seed): field correlation inside the grafted region ${rows.map((r) => r.inside.toFixed(2)).join(', ')} (mean ${mean(rows.map((r) => r.inside)).toFixed(2)}), outside it ${mean(rows.map((r) => r.outside)).toFixed(2)} · spots on the graft line ${rows.map((r) => r.onLine).join(', ')} · spots not in a normal position ${rows.map((r) => r.moved).join(', ')} · spots ${rows.map((r) => `${r.nNormal}→${r.n}`).join(', ')}`);
  results.graftVsNormal = rows;
}
const graftMark = (c) => { const [x, y] = S.xy(c); return x === GRAFT.x && y >= GRAFT.y0 && y <= GRAFT.y1; };
png('mirror', [zoneMap(results.mirror.devs[0]), overMap(results.mirror.devs[0], results.mirror.fields[0]), overMap(results.mirror.devs[1], results.mirror.fields[1])], 5, 8);
png('graft', [overMap(results.normal.devs[0], results.normal.fields[0]), overMap(results.graft.devs[0], results.graft.fields[0], graftMark), overMap(results.graft.devs[1], results.graft.fields[1], graftMark)], 5, 8);
png('mirror-seeds', results.mirror.fields.map(fieldMap));
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
for (const k of ['normal', 'mirror', 'graft']) { delete results[k].devs; delete results[k].fields; }
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

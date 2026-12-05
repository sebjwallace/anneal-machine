// C461 · A dotted top: C460's sim with an optional third layer (kind 2, green) of one row on top of the orange layer: strip.cap = { period, width } puts `width` cells every `period` columns (period = width for a solid row). node sim-strip.js <arm> 1
// From C460 · A tighter arc: C459's sim unchanged.
// C459 · Dense top, sparse bottom: C458's sim with the bottom (blue) layer spaced out by strip.bottomSpacing with strip.bottomCols cells per row (and the top by strip.topSpacing, as C458). node sim-strip.js <arm>
// From C458 · A sparse top on a dense bottom: C456's sim with the top (orange) layer spaced out; also the length of each layer.
// From C456 · Strips that tear: C445's strip sim with fibers that break, recording which fibers break (by layer and direction) and the strain of those left. node sim-strip.js <arm> <seed>
// From C445 · Fold wavelength: C444's strip sim with a fold count (bends along the midline). node sim-strip.js <across-OB-COLS>
// From C441 · Attracting spine: C440's sim; orange's own attraction varied by gene. node sim.js <base|strong|long|strong-long|very-long>
// From C440 · Thickness ratio: built on C439's sim; strip.orangeRows sets how many top rows contract. node sim.js <oX-bY>
// From C439 · Curling by layers: a strip of layers along its length (contracting top, expanding bottom, optional neutral middle), fibered together; watch it bend.
// See hypothesis.md. node sim.js <arm> → out/<arm>.json, out/frames-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1), gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`))), S = gene.strip, N = gene.count;
let kind = null, col = null, t = 0; const frames = [], turnTrack = [];
const init = (x, y, k) => { const s = 0.037, f = S.topSpacing || 1, TC = S.topCols || S.cols, fb = S.bottomSpacing || 1, BC = S.bottomCols || S.cols; col = new Int16Array(N); let i = 0;
  // blue rows below, spaced by fb; orange rows above, spaced by f; both the same length; the gap at the junction is the mean of the two row spacings. Columns: x mapped to 0..cols-1
  const colOf = (v) => Math.max(0, Math.min(S.cols - 1, Math.round(v / s + (S.cols - 1) / 2)));
  for (let r = 0; r < 3; r++) for (let c = 0; c < BC; c++) { x[i] = (c + (r % 2) * 0.5 - (BC - 1) / 2) * s * fb; y[i] = r * s * fb * 0.866; col[i] = colOf(x[i]); k[i] = 1; i++; }
  for (let r = 0; r < 3; r++) for (let c = 0; c < TC; c++) { x[i] = (c + (r % 2) * 0.5 - (TC - 1) / 2) * s * f; y[i] = -(0.5 * fb + 0.5 * f) * s * 0.866 - r * s * f * 0.866; col[i] = colOf(x[i]); k[i] = 0; i++; }
  if (S.cap) { const r = 3, f = S.topSpacing || 1; for (let c = 0; c < TC; c++) if (c % S.cap.period < S.cap.width) { x[i] = (c + (r % 2) * 0.5 - (TC - 1) / 2) * s * f; y[i] = -(0.5 * fb + 0.5 * f) * s * 0.866 - r * s * f * 0.866; col[i] = colOf(x[i]); k[i] = 2; i++; } }
  if (i !== N) throw new Error(`placed ${i} cells, gene count ${N}`);
  kind = Uint8Array.from(k); };
const turn = (x, y) => { const SEG = 11, cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / S.cols * SEG)); cx[g] += x[i]; cy[g] += y[i]; n[g]++; }
  for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } let tot = 0, prev = null; for (let g = 1; g < SEG; g++) { const a = Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1]); if (prev !== null) { let d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; } prev = a; } return tot * 180 / Math.PI; };
let start = null; const brokenTrack = [];
const external = (x, y, fx, fy, u, fibers) => { if (t === 0) start = { rest: new Map(fibers), x: Float64Array.from(x), y: Float64Array.from(y) };
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)]), [...fibers.keys()]]); if (t % 250 === 0) { turnTrack.push(+turn(x, y).toFixed(1)); brokenTrack.push(start.rest.size - fibers.size); } t++; };
const out = express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(44500001 + (SEED - 1) * 1000), { external, noSettle: true, init });
const X = out.x, Y = out.y, nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 0.06) { nb[i].push(j); nb[j].push(i); }
const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 10) pieces++; }
// folds: the midline through segments of 3 columns; turning angles smoothed over 3; a fold is a run of same-sign turning adding up to at least 25 degrees
const folds = (() => { const SEG = Math.floor(S.cols / 3), cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / 3)); cx[g] += X[i]; cy[g] += Y[i]; n[g]++; }
  for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } const ang = []; for (let g = 1; g < SEG; g++) ang.push(Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1])); const tu = []; for (let g = 1; g < ang.length; g++) { let d = ang[g] - ang[g - 1]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tu.push(d); }
  const sm = tu.map((_, k) => (tu[Math.max(0, k - 1)] + tu[k] + tu[Math.min(tu.length - 1, k + 1)]) / 3); let count = 0, run = 0, sign = 0; const list = [];
  for (const v of sm) { const sg = Math.sign(v); if (sg !== sign) { if (Math.abs(run) * 180 / Math.PI >= 25) { count++; list.push(Math.round(run * 180 / Math.PI)); } run = 0; sign = sg; } run += v; } if (Math.abs(run) * 180 / Math.PI >= 25) { count++; list.push(Math.round(run * 180 / Math.PI)); } return { count, list }; })();
// which fibers broke: by layer pair (orange-orange, blue-blue, across the layers) and by direction at the start (along the strip: within 45 degrees of horizontal; else across)
const typ = (i, j) => kind[i] === kind[j] ? (kind[i] === 0 ? 'OO' : 'BB') : 'OB', dirOf = (i, j) => Math.abs(start.y[j] - start.y[i]) <= Math.abs(start.x[j] - start.x[i]) ? 'along' : 'across';
const total = {}, broke = {}, strain = { OO: [], BB: [], OB: [] }; for (const key of start.rest.keys()) { const i = Math.floor(key / N), j = key - i * N, k = typ(i, j) + '-' + dirOf(i, j); total[k] = (total[k] || 0) + 1; if (!out.bonds.has(key)) broke[k] = (broke[k] || 0) + 1; else { const r = start.rest.get(key); strain[typ(i, j)].push((Math.hypot(X[j] - X[i], Y[j] - Y[i]) - r) / r); } }
const q = (a, p) => { if (!a.length) return null; const b = [...a].sort((m, n) => m - n); return +b[Math.min(b.length - 1, Math.floor(p * b.length))].toFixed(2); };
const strainSummary = Object.fromEntries(Object.entries(strain).map(([k, a]) => [k, { min: q(a, 0), median: q(a, 0.5), p95: q(a, 0.95), max: q(a, 0.9999) }]));
const brokenBy = Object.fromEntries(Object.keys(total).sort().map((k) => [k, `${broke[k] || 0}/${total[k]}`]));
// length of each layer: along its midline through 11 segments by column
const layerLen = (kk, xs, ys) => { const SEG = 11, cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) if (kind[i] === kk) { const g = Math.min(SEG - 1, Math.floor(col[i] / S.cols * SEG)); cx[g] += xs[i]; cy[g] += ys[i]; n[g]++; } let L = 0; for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } for (let g = 1; g < SEG; g++) L += Math.hypot(cx[g] - cx[g - 1], cy[g] - cy[g - 1]); return L; };
const lengths = { orangeStart: +layerLen(0, start.x, start.y).toFixed(3), orangeEnd: +layerLen(0, X, Y).toFixed(3), blueStart: +layerLen(1, start.x, start.y).toFixed(3), blueEnd: +layerLen(1, X, Y).toFixed(3) };
const res = { arm: ARM, seed: SEED, lengths, fibersStart: start.rest.size, fibersEnd: out.bonds.size, brokenBy, brokenTrack, strainSummary, turnEnd: +turn(X, Y).toFixed(1), turnTrack, pieces, folds, kind: Array.from(kind) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} · cells ${N} · fibers ${res.fibersStart} · layer lengths orange ${lengths.orangeStart} → ${lengths.orangeEnd}, blue ${lengths.blueStart} → ${lengths.blueEnd} · strain left ${JSON.stringify(strainSummary)} · folds ${folds.count} [${folds.list.join(' ')}] · total turn ${res.turnEnd}° · pieces ${pieces} · turn every 250 steps: ${turnTrack.join(' ')}`);

// C452 · Gradients: C445's strip sim; gene.pushGradient sets blue cells' state u to their position along the strip (0 at left, 1 at right), switching on a blend push; a curvature profile.
// From C445 · Fold wavelength: C444's strip sim with a fold count (bends along the midline). node sim-strip.js <across-OB-COLS>
// From C441 · Attracting spine: C440's sim; orange's own attraction varied by gene. node sim.js <base|strong|long|strong-long|very-long>
// From C440 · Thickness ratio: built on C439's sim; strip.orangeRows sets how many top rows contract. node sim.js <oX-bY>
// From C439 · Curling by layers: a strip of layers along its length (contracting top, expanding bottom, optional neutral middle), fibered together; watch it bend.
// See hypothesis.md. node sim.js <arm> → out/<arm>.json, out/frames-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`))), S = gene.strip, N = gene.count;
let kind = null, col = null, t = 0; const frames = [], turnTrack = [];
const init = (x, y, k) => { const s = 0.037; col = new Int16Array(N); let i = 0;
  for (let r = 0; r < S.rows; r++) for (let c = 0; c < S.cols; c++) { x[i] = (c + (r % 2) * 0.5 - S.cols / 2) * s; y[i] = (r - (S.rows - 1) / 2) * s * 0.866; col[i] = c;
    k[i] = S.layers === 3 ? (r < S.rows / 3 ? 0 : r < 2 * S.rows / 3 ? 2 : 1) : (r < (S.orangeRows ?? S.rows / 2) ? 0 : 1); i++; }
  kind = Uint8Array.from(k); };
const turn = (x, y) => { const SEG = 11, cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / S.cols * SEG)); cx[g] += x[i]; cy[g] += y[i]; n[g]++; }
  for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } let tot = 0, prev = null; for (let g = 1; g < SEG; g++) { const a = Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1]); if (prev !== null) { let d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; } prev = a; } return tot * 180 / Math.PI; };
let gxs = null;
const external = (x, y, fx, fy, u, fibers) => {
  if (gene.pushGradient) { if (!gxs) { const lo = Math.min(...x), hi = Math.max(...x); gxs = Float64Array.from(x, (v) => (v - lo) / (hi - lo)); } for (let i = 0; i < N; i++) u[i] = kind[i] === 1 ? gxs[i] : 0; } if (t % 5 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)]), [...fibers.keys()]]); if (t % 250 === 0) turnTrack.push(+turn(x, y).toFixed(1)); t++; };
const out = express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(45200001), { external, noSettle: true, init });
const X = out.x, Y = out.y, nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 0.06) { nb[i].push(j); nb[j].push(i); }
const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 10) pieces++; }
// folds: the midline through segments of 3 columns; turning angles smoothed over 3; a fold is a run of same-sign turning adding up to at least 25 degrees
const folds = (() => { const SEG = Math.floor(S.cols / 3), cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / 3)); cx[g] += X[i]; cy[g] += Y[i]; n[g]++; }
  for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } const ang = []; for (let g = 1; g < SEG; g++) ang.push(Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1])); const tu = []; for (let g = 1; g < ang.length; g++) { let d = ang[g] - ang[g - 1]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tu.push(d); }
  const sm = tu.map((_, k) => (tu[Math.max(0, k - 1)] + tu[k] + tu[Math.min(tu.length - 1, k + 1)]) / 3); let count = 0, run = 0, sign = 0; const list = [];
  for (const v of sm) { const sg = Math.sign(v); if (sg !== sign) { if (Math.abs(run) * 180 / Math.PI >= 25) { count++; list.push(Math.round(run * 180 / Math.PI)); } run = 0; sign = sg; } run += v; } if (Math.abs(run) * 180 / Math.PI >= 25) { count++; list.push(Math.round(run * 180 / Math.PI)); } return { count, list }; })();
const profile = (() => { const SEG = Math.floor(S.cols / 6), cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / 6)); cx[g] += X[i]; cy[g] += Y[i]; n[g]++; } for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; }
  const a = []; for (let g = 1; g < SEG; g++) a.push(Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1])); const t = []; for (let g = 1; g < a.length; g++) { let d = a[g] - a[g - 1]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; t.push(Math.round(d * 180 / Math.PI)); } return t; })();
const res = { profile, arm: ARM, turnEnd: +turn(X, Y).toFixed(1), turnTrack, pieces, folds, kind: Array.from(kind) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}.json`), JSON.stringify(frames));
console.log(`${ARM} · turn by stretch along the strip (left to right, each 6 columns): ${profile.join(' ')} · folds ${folds.count} [${folds.list.join(' ')}] · total turn ${res.turnEnd}° · pieces ${pieces} · turn every 250 steps: ${turnTrack.join(' ')}`);

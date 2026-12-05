// C442 · Pulsed swelling: blue's self-push in the gene's blend section is switched on per cell by its state u, which the hook sets from pulses (a wave passing a blue cell
// sets u = 1, falling to 0 over holdFor steps). Strips (C439 layout) or a core in a ring (C437 layout). See hypothesis.md. node sim.js <arm>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`))), N = gene.count, SG = gene.signal, S = gene.strip;
let kind = null, col = null, t = 0, st = new Uint8Array(N), nb = [], pacers = []; const act = new Float64Array(N), frames = [], track = [];
const init = (x, y, k) => { const s = 0.037; col = new Int16Array(N);
  if (gene.layout === 'strip') { let i = 0; for (let r = 0; r < S.rows; r++) for (let c = 0; c < S.cols; c++) { x[i] = (c + (r % 2) * 0.5 - S.cols / 2) * s; y[i] = (r - (S.rows - 1) / 2) * s * 0.866; col[i] = c; k[i] = r < S.orangeRows ? 0 : 1; i++; } }
  else { const pts = []; for (let r = -15; r <= 15; r++) for (let c = -15; c <= 15; c++) pts.push([(c + (r % 2) * 0.5) * s, r * s * 0.866]); pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); for (let i = 0; i < N; i++) { x[i] = pts[i][0]; y[i] = pts[i][1]; k[i] = i < 160 ? 1 : 0; } }
  kind = Uint8Array.from(k);
  pacers = gene.layout === 'strip' ? [...Array(N).keys()].filter((i) => col[i] < 2) : [...Array(N).keys()].filter((i) => Math.hypot(x[i], y[i]) < 0.06); };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < SG.touch) { nb[i].push(j); nb[j].push(i); } };
const turn = (x, y) => { const SEG = 11, cx = new Float64Array(SEG), cy = new Float64Array(SEG), n = new Float64Array(SEG); for (let i = 0; i < N; i++) { const g = Math.min(SEG - 1, Math.floor(col[i] / S.cols * SEG)); cx[g] += x[i]; cy[g] += y[i]; n[g]++; }
  for (let g = 0; g < SEG; g++) { cx[g] /= n[g]; cy[g] /= n[g]; } let tot = 0, prev = null; for (let g = 1; g < SEG; g++) { const a = Math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1]); if (prev !== null) { let d = a - prev; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; tot += d; } prev = a; } return tot * 180 / Math.PI; };
const spread = (x, y, k) => { let mx = 0, my = 0, n = 0; for (let i = 0; i < N; i++) if (kind[i] === k) { mx += x[i]; my += y[i]; n++; } mx /= n; my /= n; let s = 0; for (let i = 0; i < N; i++) if (kind[i] === k) s += Math.hypot(x[i] - mx, y[i] - my); return s / n; };
const external = (x, y, fx, fy, u, fibers) => {
  if (t % 5 === 0) rebuild(x, y);
  if (SG.mode === 'steady') { for (let i = 0; i < N; i++) u[i] = kind[i] === 1 ? 1 : 0; }
  else { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < SG.rest + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    if (t % SG.period === 0) for (const i of pacers) if (next[i] === 0) next[i] = 1;
    for (let i = 0; i < N; i++) { act[i] = next[i] === 1 ? 1 : Math.max(0, act[i] - 1 / SG.holdFor); u[i] = kind[i] === 1 ? act[i] : 0; } st = next; }
  if (t % 50 === 0) { const mx = x.reduce((a, b) => a + b, 0) / N; track.push(gene.layout === 'strip' ? [t, +turn(x, y).toFixed(1), +mx.toFixed(4)] : [t, +spread(x, y, 1).toFixed(4)]); }
  if (t % 5 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), Math.round((kind[i] === 1 ? u[i] : 0) * 9), st[i] === 1 ? 1 : 0]), [...fibers.keys()]]);
  t++;
};
const out = express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(44200001), { external, noSettle: true, init });
const res = { arm: ARM, kind: Array.from(kind), track };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}.json`), JSON.stringify(frames));
const last = track.slice(-40);
if (gene.layout === 'strip') { const tu = last.map((q) => q[1]), cx = track.map((q) => q[2]); console.log(`${ARM} · turn at end ${tu[tu.length - 1]}° (range over last 2,000 steps ${Math.min(...tu)} to ${Math.max(...tu)}) · strip centre moved ${(cx[cx.length - 1] - cx[0]).toFixed(4)} · turn every 250 steps: ${track.filter((q) => q[0] % 250 === 0).map((q) => q[1]).join(' ')}`); }
else { const sp = last.map((q) => q[1]); console.log(`${ARM} · core spread over last 2,000 steps ${Math.min(...sp).toFixed(3)} to ${Math.max(...sp).toFixed(3)} · every 50 steps (last 400): ${track.slice(-8).map((q) => q[1].toFixed(3)).join(' ')}`); }

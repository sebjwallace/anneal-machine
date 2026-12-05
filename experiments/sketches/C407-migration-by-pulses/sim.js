// C407 · Migration by pulses: module 27's cells, free (letting go of the rest) or held, crawl towards the touching neighbour whose pulse delays best match a target's,
// on the particle world's physics (physics.js) with per-source waves on the live tissue. See hypothesis.md.
// node sim.js <free-seek | held-seek | free-still | loose-seek | loose-still> (Part 2: loose = grip on non-migrants scaled to 0.3) → out/<arm>.json, out/frames-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const P = require('./physics.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], FREE = ARM.startsWith('free') || ARM.startsWith('loose'), SEEK = ARM.endsWith('seek');
const STEPS = 3000, REST = 8, TOUCH = 1.5, CRAWL = 0.02, MIGRANT_UNIT = 27;
const s = P.load(2); if (ARM.startsWith('loose')) s.loose = 0.3; const N = s.N, { x, y } = s, wrap = P.wrap, L = JSON.parse(fs.readFileSync(path.join(__dirname, 'tissue/s2-labels.json'))).cells;
const dist = (i, j) => Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]));
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(i, j)); sp += m; } sp /= N;
let nb = []; const rebuild = () => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(i, j) < TOUCH * sp) { nb[i].push(j); nb[j].push(i); } };
rebuild();
// sources: module centres (units 24 to 30) except the migrants', periods and phases drawn as in C405
const r405 = makeRandom(40500001), all = [24, 25, 26, 27, 28, 29, 30].map((u) => { const period = 60 + Math.floor(r405.next() * 61); return { unit: u, period }; }); for (const q of all) q.phase = Math.floor(r405.next() * q.period);
const sources = all.filter((q) => q.unit !== MIGRANT_UNIT).map((q) => ({ ...q, cells: [...Array(N).keys()].filter((i) => L[i].unit === q.unit && L[i].role === 'centre') })), K = sources.length;
const migrants = [...Array(N).keys()].filter((i) => L[i].unit === MIGRANT_UNIT), isMig = new Uint8Array(N); for (const i of migrants) isMig[i] = 1;
const free = FREE ? isMig : null;
// connected piece; target: the connected cell (≥ 3 touching neighbours) furthest from the migrants' centre
const piece = new Int32Array(N).fill(-1); let pc = 0; for (let i = 0; i < N; i++) { if (piece[i] >= 0) continue; const q = [i]; piece[i] = pc; while (q.length) { const a = q.pop(); for (const b of nb[a]) if (piece[b] < 0) { piece[b] = pc; q.push(b); } } pc++; }
const sizes = new Array(pc).fill(0); for (const p of piece) sizes[p]++; const main = sizes.indexOf(Math.max(...sizes));
const T2 = 2 * Math.PI, cmean = (a) => (Math.atan2(a.reduce((t, v) => t + Math.sin(T2 * v), 0), a.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2 + 1) % 1;
const centre = () => [cmean(migrants.map((i) => x[i])), cmean(migrants.map((i) => y[i]))], c0 = centre();
let target = -1, bd = -1; for (let i = 0; i < N; i++) if (piece[i] === main && !isMig[i] && nb[i].length >= 3) { const v = Math.hypot(wrap(x[i] - c0[0]), wrap(y[i] - c0[1])); if (v > bd) { bd = v; target = i; } }
const tx0 = x[target], ty0 = y[target];
// waves per source on the live tissue; latest delay per cell per source
const state = Array.from({ length: K }, () => new Uint8Array(N)), lastBeat = new Int32Array(K).fill(-1), delay = Array.from({ length: K }, () => new Float64Array(N).fill(NaN));
let targetCode = null;
const mismatch = (i) => { let q = 0; for (let k = 0; k < K; k++) { const v = delay[k][i]; if (Number.isNaN(v)) return Infinity; q += (v - targetCode[k]) ** 2; } return q; };
const x0 = x.slice(), y0 = y.slice(), frames = [], track = [];
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  if (t % 10 === 0) rebuild();
  for (let k = 0; k < K; k++) { const st = state[k], next = new Uint8Array(N), src = sources[k];
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    if (t >= src.phase && (t - src.phase) % src.period === 0) { lastBeat[k] = t; for (const i of src.cells) if (next[i] === 0) next[i] = 1; }
    state[k] = next; if (lastBeat[k] >= 0) for (let i = 0; i < N; i++) if (next[i] === 1) delay[k][i] = t - lastBeat[k]; }
  // the target is named once every source has reached it (its delays then)
  if (!targetCode && delay.every((dk) => !Number.isNaN(dk[target])) && t > 130) targetCode = delay.map((dk) => dk[target]);
  const fxA = new Float64Array(N), fyA = new Float64Array(N);
  if (SEEK && targetCode) for (const i of migrants) { let best = mismatch(i), to = -1; for (const j of nb[i]) { const v = mismatch(j); if (v < best) { best = v; to = j; } }
    if (to >= 0) { const dx = wrap(x[to] - x[i]), dy = wrap(y[to] - y[i]), d = Math.hypot(dx, dy); if (d > 0) { fxA[i] = CRAWL * dx / d; fyA[i] = CRAWL * dy / d; } } }
  P.step(s, fxA, fyA, free);
  if (t % 6 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)])]);
  if (t % 100 === 99) { const c = centre(); track.push([t + 1, +Math.hypot(wrap(c[0] - tx0), wrap(c[1] - ty0)).toFixed(4)]); }
  if (t % 500 === 499) console.error(ARM, t + 1, track[track.length - 1][1]);
}
const c1 = centre(), d0 = Math.hypot(wrap(c0[0] - tx0), wrap(c0[1] - ty0)), d1 = Math.hypot(wrap(c1[0] - tx0), wrap(c1[1] - ty0));
const med = (a) => { const b = [...a].sort((p, q) => p - q); return b[Math.floor(b.length / 2)]; };
const near = migrants.filter((i) => dist(i, target) < 3 * sp).length / migrants.length;
const spreadOf = (cx, cy) => med(migrants.map((i) => Math.hypot(wrap(x[i] - cx), wrap(y[i] - cy))));
const res = { arm: ARM, migrants: migrants.length, target, targetCode, spacing: sp, distStart: +d0.toFixed(4), distEnd: +d1.toFixed(4), change: +((d1 - d0) / d0).toFixed(3), nearTarget: +near.toFixed(3),
  groupSpreadEnd: +(spreadOf(c1[0], c1[1]) / sp).toFixed(2), othersMoved: +(med([...Array(N).keys()].filter((i) => !isMig[i]).map((i) => Math.hypot(wrap(x[i] - x0[i]), wrap(y[i] - y0[i])))) / sp).toFixed(2), track,
  reg: Array.from(s.reg), mig: Array.from(isMig), startPos: Array.from(x0, (v, i) => [v, y0[i]]), endPos: Array.from(x, (v, i) => [v, y[i]]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}.json`), JSON.stringify(frames));
console.log(`${ARM} · distance to target ${res.distStart} → ${res.distEnd} (${res.change}) · migrants within 3 spacings of the target ${res.nearTarget} · group spread ${res.groupSpreadEnd} spacings · others moved ${res.othersMoved} spacings`);

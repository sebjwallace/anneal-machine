// C400 · Settled modules: the 2D try with ARM env c399 | settle (borders glue across segments, push only core-to-other-segment, maturation, clearer ranking); shared tail clock. From the try:
// Try (not an experiment): C399's module pipeline in 2D. The growth zone is a ring of tail cells expanding outward (radius grows at V); each leaves
// daughters behind it, inward; the front trails inside the rim. Clock, roles from frozen halves, identity by tick count, push −0.3 between segments,
// core–core 0.4, core–border 0.3, border–border 0.2 inside a segment (C399 Part 1). node run.js <T> [extra steps] → out/T<T>.json, out/frames-T<T>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const T = Number(process.argv[2] || 300), EXTRA = Number(process.argv[3] || 4000), rng = makeRandom(40000001 + T);
const V = 0.02, R0 = 3, RMAX = 36, GROW = Math.round((RMAX - R0) / V), STEPS = GROW + EXTRA, DT = 0.2, REP = 1, ADH = 0.2, NB = 1.6, K = 0.05;
const SIG_SPREAD = 0.5, SIG_DECAY = 0.02, FREEZE = 0.05, NOISE = 0.1, W0 = 2 * Math.PI / T, PUSH = -0.3, ADH_SEG = [[0.4, 0.3], [0.3, 0.2]];
const x = [], y = [], ph = [], om = [], sig = [], frozen = [], tail = [], born = [], role = [], seg = [], tFrozen = [];
const add = (px, py, p, isTail, t) => { x.push(px); y.push(py); ph.push(p); om.push(W0 * (1 + NOISE * (2 * rng.next() - 1))); sig.push(isTail ? 1 : 0); frozen.push(false); tFrozen.push(-1); tail.push(isTail); born.push(t); role.push(-1); seg.push(-1); return x.length - 1; };
// tail ring: list of cell indices with angles; re-spaced as the ring grows (a new tail cell takes its neighbour's phase)
let R = R0, ring = [];
for (let k = 0; k < Math.round(2 * Math.PI * R0); k++) ring.push(add(0, 0, 0.05 * (rng.next() - 0.5), true, 0));
// a small starting disc inside the ring
for (let r = 0.8; r < R0 - 0.8; r += 1) for (let a = 0; a < 2 * Math.PI; a += 1 / Math.max(r, 0.5)) add(r * Math.cos(a), r * Math.sin(a), 0, false, 0);
const lastSpawn = new Map(ring.map((i) => [i, R0]));
const ARM = process.env.ARM || 'settle', SETTLE = ARM === 'settle' || ARM === 'sheet', SHEET = ARM === 'sheet', ADH_IN = SETTLE ? [[0.5, 0.25], [0.25, 0.2]] : ADH_SEG, GLUE = 0.2, HALF = 1000;
const adh = (i, j) => { if (role[i] < 0 || role[j] < 0) return ADH; if (seg[i] === seg[j]) return ADH_IN[role[i]][role[j]]; if (SHEET) return role[i] === 0 && role[j] === 0 ? PUSH : GLUE; if (SETTLE && role[i] === 1 && role[j] === 1) return GLUE; return PUSH; };

const neighbours = () => { const N = x.length, g = new Map(), key = (a, b) => (a + 5000) * 100003 + b + 5000;
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / NB), Math.floor(y[i] / NB)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  const nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / NB), gy = Math.floor(y[i] / NB);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i) { const d = Math.hypot(x[j] - x[i], y[j] - y[i]); if (d < NB) { nb[i].push([j, d]); nb[j].push([i, d]); } } } }
  return nb; };
const frames = []; let late = null;
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  if (t < GROW) { R += V;
    while (2 * Math.PI * R / ring.length > 1.15) { const k = Math.floor(rng.next() * ring.length), src = ring[k], ni = add(0, 0, ph[src], true, t); ring.splice(k + 1, 0, ni); lastSpawn.set(ni, R); }
    ring.forEach((i, k) => { const a = 2 * Math.PI * k / ring.length; x[i] = R * Math.cos(a); y[i] = R * Math.sin(a); });
    for (const i of ring) if (R - lastSpawn.get(i) >= 1) { lastSpawn.set(i, R); const a = Math.atan2(y[i], x[i]); add((R - 0.7) * Math.cos(a) + 0.1 * (rng.next() - 0.5), (R - 0.7) * Math.sin(a) + 0.1 * (rng.next() - 0.5), ph[i], false, t); } }
  const N = x.length, nb = neighbours(), fx = new Float64Array(N), fy = new Float64Array(N);
  for (let i = 0; i < N; i++) { if (tail[i]) continue; for (const [j, d] of nb[i]) { if (tail[j] || d === 0) continue; const f = d < 1 ? -REP * (1 - d) : adh(i, j) * (1 - Math.abs(2 * (d - 1) / (NB - 1) - 1)); fx[i] += f * (x[j] - x[i]) / d; fy[i] += f * (y[j] - y[i]) / d; } }
  for (let i = 0; i < N; i++) if (!tail[i]) { const m = SETTLE && frozen[i] ? Math.pow(0.5, (t - tFrozen[i]) / HALF) : 1; x[i] += DT * m * fx[i]; y[i] += DT * m * fy[i]; }
  for (let r = 0; r < 2; r++) { const s = sig.slice(); for (let i = 0; i < N; i++) { if (tail[i] || !nb[i].length) continue; const m = nb[i].reduce((q, [j]) => q + s[j], 0) / nb[i].length; sig[i] = s[i] + SIG_SPREAD * (m - s[i]) - SIG_DECAY * s[i]; } }
  const p = ph.slice();
  const tailIdx = ring; for (let i = 0; i < N; i++) { if (frozen[i]) continue; if (tail[i]) { let c = 0; for (const j of tailIdx) c += Math.sin(p[j] - p[i]); ph[i] = p[i] + om[i] + K * c / tailIdx.length; continue; } let c = 0, n = 0; for (const [j] of nb[i]) { if (frozen[j] || (tail[i] && !tail[j])) continue; c += Math.sin(p[j] - p[i]); n++; } ph[i] = p[i] + om[i] + (n ? K * c / n : 0); }
  for (let i = 0; i < N; i++) if (!tail[i] && !frozen[i] && t - born[i] > 50 && sig[i] < FREEZE) { frozen[i] = true; tFrozen[i] = t; const q = ((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); role[i] = q < Math.PI ? 0 : 1; seg[i] = ((Math.floor(ph[i] / (2 * Math.PI)) % 2) + 2) % 2; }
  if (t === STEPS - 1000) late = x.map((v, i) => [v, y[i]]);
  if (t % (t < GROW + 600 ? 5 : 20) === 0) frames.push({ t, c: x.map((v, i) => [+v.toFixed(2), +y[i].toFixed(2), +(((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)).toFixed(2), frozen[i] ? 1 : 0, tail[i] ? 1 : 0]) });
}
// readings
const N = x.length, nb = neighbours(), F = [...Array(N).keys()].filter((i) => frozen[i]);
const pieceOf = new Int32Array(N).fill(-1), sizes = []; for (const i of F) { if (pieceOf[i] >= 0) continue; const id = sizes.length, q = [i]; pieceOf[i] = id; let n = 1; while (q.length) { const a = q.pop(); for (const [b, d] of nb[a]) if (frozen[b] && d < 1.3 && pieceOf[b] < 0) { pieceOf[b] = id; q.push(b); n++; } } sizes.push(n); }
const coreOf = new Int32Array(N).fill(-1), cores = []; for (const i of F) { if (role[i] !== 0 || coreOf[i] >= 0) continue; const id = cores.length, q = [i], m = [i]; coreOf[i] = id; while (q.length) { const a = q.pop(); for (const [b] of nb[a]) if (role[b] === 0 && seg[b] === seg[i] && coreOf[b] < 0) { coreOf[b] = id; q.push(b); m.push(b); } } cores.push(m); }
const big = cores.filter((m) => m.length >= 3), sep = big.filter((m) => !m.some((a) => nb[a].some(([b, d]) => d < 1.3 && role[b] === 0 && seg[b] !== seg[a]))).length;
const moved = F.reduce((s2, i) => s2 + Math.hypot(x[i] - late[i][0], y[i] - late[i][1]), 0) / F.length;
const res = { arm: ARM, pieces: sizes.filter((n) => n >= 5).length, cores: big.length, separateShare: +(sep / big.length).toFixed(3), movedLast1000: +moved.toFixed(3) };
console.log(JSON.stringify(res));
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `readings-${ARM}.json`), JSON.stringify(res));
fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}.json`), JSON.stringify(frames));
fs.writeFileSync(path.join(__dirname, 'out', `last-${ARM}.json`), JSON.stringify(frames[frames.length - 1]));
console.log('done', x.length, 'cells');

// C404 · Receptive cells: C403 with two signalled pacemakers (A right, B left, alternating beats) and a response table by region (+1 towards, −1 away, 0 ignore). See hypothesis.md.
// Part 2: PERIOD env (two-signal arms: 100, B at half period) and CRAWL env (strong: 0.1).
// node sim.js <arm: one | two | attrep | random> → out/<arm>.json, out/frames-<arm>.json. From C403:
// C403 · Cells crawl towards the waves, on the particle world's own physics (physics.js).
'use strict';
const fs = require('fs'), path = require('path');
const P = require('./physics.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], rng = makeRandom(40400001 + ['one', 'two', 'attrep', 'random'].indexOf(ARM) * 100);
const STEPS = 3000, REST = 8, PERIOD = Number(process.env.PERIOD || 50), CRAWL = Number(process.env.CRAWL || 0.02), CRAWL_FOR = 10, TOUCH = 1.5, THETA = 1;
const s = P.load(2), N = s.N, { x, y, reg } = s, wrap = P.wrap;
const dist = (i, j) => Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]));
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(i, j)); sp += m; } sp /= N;
let nb = [];
const rebuild = () => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(i, j) < TOUCH * sp) { nb[i].push(j); nb[j].push(i); } };
rebuild();
// main connected piece and the tissue's centre (circular mean on the torus)
const piece = new Int32Array(N).fill(-1); let pc = 0; for (let i = 0; i < N; i++) { if (piece[i] >= 0) continue; const q = [i]; piece[i] = pc; while (q.length) { const a = q.pop(); for (const b of nb[a]) if (piece[b] < 0) { piece[b] = pc; q.push(b); } } pc++; }
const sizes = new Array(pc).fill(0); for (const p of piece) sizes[p]++; const main = sizes.indexOf(Math.max(...sizes));
const T2 = 2 * Math.PI, cmean = (a) => (Math.atan2(a.reduce((t, v) => t + Math.sin(T2 * v), 0), a.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2 + 1) % 1;
const cx = cmean(x), cy = cmean(y);
// pacemakers: the outermost main-piece cell to the right (and to the left for pace2), with its neighbours
const outer = (sign) => { let b = -1, bv = -Infinity; for (let i = 0; i < N; i++) if (piece[i] === main) { const v = sign * wrap(x[i] - cx) - 0.3 * Math.abs(wrap(y[i] - cy)); if (v > bv) { bv = v; b = i; } } return b; };
const pacers = ARM === 'one' || ARM === 'attrep' ? [outer(1)] : [outer(1), outer(-1)]; // pacers[0] = A (right, beats at 0 mod 50), pacers[1] = B (left, beats at 25 mod 50)
// response[i] = [to A, to B]
const TABLE = { one: { 0: [1, 0] }, two: { 0: [1, 0], 3: [0, 1] }, attrep: { 0: [1, 0], 3: [-1, 0] }, random: { 0: [1, 0], 3: [0, 1] } }[ARM];
const response = Array.from({ length: N }, (_, i) => TABLE[reg[i]] || [0, 0]);
if (ARM === 'random') { const perm = [...Array(N).keys()]; for (let k = N - 1; k > 0; k--) { const j = Math.floor(rng.next() * (k + 1)); [perm[k], perm[j]] = [perm[j], perm[k]]; } const copy = response.map((r) => r.slice()); for (let i = 0; i < N; i++) response[perm[i]] = copy[i]; }
const ref = pacers.length ? pacers[0] : null, refX = ref !== null ? x[ref] : cx, refY = ref !== null ? y[ref] : cy; // the reference point is fixed at the pacemaker's starting place
let state = new Uint8Array(N), signal = new Int8Array(N).fill(-1); const prevFired = new Uint8Array(N), crawlX = new Float64Array(N), crawlY = new Float64Array(N), crawlLeft = new Uint16Array(N);
const x0 = x.slice(), y0 = y.slice(), frames = [], fireCount = new Uint32Array(N);
const integrityBy = () => [0, 1, 2, 3].map((r) => { const is = [...Array(N).keys()].filter((i) => reg[i] === r); let k = 0; for (const i of is) { const c = []; for (let j = 0; j < N; j++) if (j !== i) c.push([dist(i, j), j]); c.sort((a, b) => a[0] - b[0]); k += c.slice(0, 6).filter(([, j]) => reg[j] === reg[i]).length >= 4; } return +(k / is.length).toFixed(3); });
const integrity = () => { let k = 0; for (let i = 0; i < N; i++) { const c = []; for (let j = 0; j < N; j++) if (j !== i) c.push([dist(i, j), j]); c.sort((a, b) => a[0] - b[0]); k += c.slice(0, 6).filter(([, j]) => reg[j] === reg[i]).length >= 4; } return +(k / N).toFixed(3); };
const meanDistTo = (px, py) => +(Array.from(x, (v, i) => Math.hypot(wrap(v - px), wrap(y[i] - py))).reduce((a, b) => a + b, 0) / N).toFixed(4);
const regionCentres = () => [0, 1, 2, 3].map((r) => { const is = [...Array(N).keys()].filter((i) => reg[i] === r); return [+cmean(is.map((i) => x[i])).toFixed(4), +cmean(is.map((i) => y[i])).toFixed(4)]; });
const gyr = () => { const mx = cmean(x), my = cmean(y); return +Math.sqrt(Array.from(x, (v, i) => wrap(v - mx) ** 2 + wrap(y[i] - my) ** 2).reduce((a, b) => a + b, 0) / N).toFixed(4); };
const start = { meanDist: meanDistTo(refX, refY), regionCentres: regionCentres(), tissueCentre: [cmean(x), cmean(y)], gyration: gyr(), integrity: integrity(), integrityBy: integrityBy() };
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  if (t % 10 === 0) rebuild();
  const next = new Uint8Array(N);
  for (let i = 0; i < N; i++) { if (state[i] === 1) { next[i] = 2; continue; } if (state[i] > 1) { next[i] = state[i] < REST + 1 ? state[i] + 1 : 0; continue; }
    let k = 0; for (const j of nb[i]) if (state[j] === 1) k++; if (k >= THETA) next[i] = 1; }
  const nextSig = new Int8Array(N).fill(-1);
  for (let i = 0; i < N; i++) if (next[i] === 1) { let a = 0, b = 0; for (const j of nb[i]) if (state[j] === 1) { if (signal[j] === 0) a++; else if (signal[j] === 1) b++; } nextSig[i] = a >= b ? (a ? 0 : (b ? 1 : -1)) : 1; }
  const beats = []; if (t % PERIOD === 0) beats.push([pacers[0], 0]); if (pacers[1] !== undefined && t % PERIOD === PERIOD / 2) beats.push([pacers[1], 1]);
  for (const [i, g] of beats) for (const j of [i, ...nb[i]]) if (next[j] === 0) { next[j] = 1; nextSig[j] = g; }
  // crawling: a cell that fires now takes the direction towards neighbours that fired on the previous step
  for (let i = 0; i < N; i++) { if (next[i] !== 1) continue; fireCount[i]++; let vx = 0, vy = 0;
    const g = nextSig[i]; if (g < 0) continue; const sign = response[i][g]; if (!sign) continue;
    for (const j of nb[i]) if (state[j] === 1) { const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } }
    const m = Math.hypot(vx, vy); if (m === 0) continue; crawlX[i] = sign * vx / m; crawlY[i] = sign * vy / m; crawlLeft[i] = CRAWL_FOR; }
  state = next; signal = nextSig;
  const fxA = new Float64Array(N), fyA = new Float64Array(N);
  for (let i = 0; i < N; i++) if (crawlLeft[i] > 0) { fxA[i] = CRAWL * crawlX[i]; fyA[i] = CRAWL * crawlY[i]; crawlLeft[i]--; }
  P.step(s, fxA, fyA);
  if (t % 6 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), state[i] === 1 ? 1 : 0])]);
  if (t % 500 === 499) console.error(ARM, 'step', t + 1, 'mean distance', meanDistTo(refX, refY));
}
const end = { meanDist: meanDistTo(refX, refY), regionCentres: regionCentres(), tissueCentre: [cmean(x), cmean(y)], gyration: gyr(), integrity: integrity(), integrityBy: integrityBy() };
const tissueShift = wrap(end.tissueCentre[0] - start.tissueCentre[0]), regionShift = [0, 1, 2, 3].map((r) => +(wrap(end.regionCentres[r][0] - start.regionCentres[r][0]) - tissueShift).toFixed(4));
const res = { arm: ARM, tissueShift: +tissueShift.toFixed(4), regionShift, responders: response.filter((r) => r[0] || r[1]).length, pacers, ref: [refX, refY], start, end, gatherChange: +((end.meanDist - start.meanDist) / start.meanDist).toFixed(3), firesPerCell: +(fireCount.reduce((a, b) => a + b, 0) / N).toFixed(1),
  reg: Array.from(reg), modRole: Array.from(s.role), mainPiece: Array.from(piece, (p) => (p === main ? 1 : 0)), startPos: Array.from(x0, (v, i) => [v, y0[i]]), endPos: Array.from(x, (v, i) => [v, y[i]]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
const TAG = ARM + (process.env.TAG || ''); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${TAG}.json`), JSON.stringify(frames));
console.log(`${ARM} · tissue shift ${res.tissueShift} · region shifts relative to tissue ${regionShift.join(' ')} · integrity by region ${start.integrityBy.join(' ')} → ${end.integrityBy.join(' ')} · mean distance to ${ref !== null ? 'pacemaker' : 'centre'} ${start.meanDist} → ${end.meanDist} (${res.gatherChange}) · spread ${start.gyration} → ${end.gyration} · integrity ${start.integrity} → ${end.integrity} · fires per cell ${res.firesPerCell}`);

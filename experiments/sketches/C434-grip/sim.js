// C434 · Grip: C433 with a grip on pull bonds (a fraction of the strength still pulls at contact). Built on C433's sim. node sim.js <nogrip|grip|grip-slow|grip-fast> <seed>
// From C433 · Partner swapping: C432's medium (no holding bonds); near bonds hand over: a cell drops its farthest near partner for its nearest unbonded neighbour, at a rate by arm.
// Built on C432's sim. node sim.js <none|slow|fast> <seed>
// From C432 · Organise, then hold: the bond medium (personal space; pull bonds that pull until touching; holding bonds that keep a remembered distance), 300 cells,
// core-and-shell table; distant bonds pull, hold from the start, or turn into holding bonds after organising. Squeeze, release. See hypothesis.md.
// node sim.js <never|start|after> <seed> → out/<arm>-s<seed>.json, out/frames-<arm>-s<seed>.json
'use strict';
const fs = require('fs'); const { makeRandom } = require('./random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), rng = makeRandom(43400001 + seed * 1000), RATE = { nogrip: 0, grip: 0, 'grip-slow': 1 / 200, 'grip-fast': 1 / 20 }[ARM], GRIP = ARM === 'nogrip' ? 0 : 0.2;
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, TOUCH = 0.04, HOLD = 1.0;
const N = 300, NEAR = 6, FAR = 4, FAR_RANGE = 0.3, TABLE = [[0.4, 0.2], [0.2, 0.05]], HOLD_AT = Infinity;
const LOAD_FROM = 2000, LOAD_FOR = 800, RELEASE = 1500, SQUEEZE = 0.02, STEPS = LOAD_FROM + LOAD_FOR + RELEASE;
const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = Uint8Array.from({ length: N }, () => (rng.next() < 0.5 ? 0 : 1));
for (let i = 0; i < N; i++) { const a = 2 * Math.PI * rng.next(), r = 0.45 * Math.sqrt(rng.next()); x[i] = r * Math.cos(a); y[i] = r * Math.sin(a); }
const personal = (fx, fy) => { for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d >= RS || d === 0) continue; const f = -S * (1 - d / RS) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; } };
const move = (fx, fy) => { for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] += vx[i] * DT; y[i] += vy[i] * DT; } };
for (let k = 0; k < 300; k++) { const fx = new Float64Array(N), fy = new Float64Array(N); personal(fx, fy); move(fx, fy); } // pack without overlaps
const near = new Map(), far = new Map(), held = new Map(), key = (i, j) => Math.min(i, j) * N + Math.max(i, j);
for (let i = 0; i < N; i++) { const o = [...Array(N).keys()].filter((j) => j !== i).sort((a, b) => Math.hypot(x[a] - x[i], y[a] - y[i]) - Math.hypot(x[b] - x[i], y[b] - y[i]));
  for (let k = 0; k < NEAR; k++) near.set(key(i, o[k]), 1); const c = o.slice(NEAR).filter((j) => Math.hypot(x[j] - x[i], y[j] - y[i]) < FAR_RANGE); for (let k = 0; k < FAR && c.length; k++) { const j = c[Math.floor(rng.next() * c.length)]; if (!near.has(key(i, j))) far.set(key(i, j), 1); } }
const pull = (k) => { const i = Math.floor(k / N), j = k - i * N; return [i, j, TABLE[kind[i]][kind[j]]]; };
const centre = () => { let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } return [mx / N, my / N]; };
const shellOverCore = () => { const [mx, my] = centre(), r = [0, 0], n = [0, 0]; for (let i = 0; i < N; i++) { r[kind[i]] += Math.hypot(x[i] - mx, y[i] - my); n[kind[i]]++; } return +((r[1] / n[1]) / (r[0] / n[0])).toFixed(3); };
const aspect = () => { const [mx, my] = centre(); let sx = 0, sy = 0; for (let i = 0; i < N; i++) { sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return Math.sqrt(sy / sx); };
let side = null, A0, A1, org0, swaps = 0; const frames = [], orgTrack = [];
const partners = Array.from({ length: N }, () => new Set()); for (const k of near.keys()) { const i = Math.floor(k / N), j = k - i * N; partners[i].add(j); partners[j].add(i); }
const dist = (i, j) => Math.hypot(x[j] - x[i], y[j] - y[i]);
const swap = (i) => { if (!partners[i].size) return; let fj = -1, fd = -1; for (const j of partners[i]) { const d = dist(i, j); if (d > fd) { fd = d; fj = j; } }
  let nj = -1, nd = Infinity; for (let j = 0; j < N; j++) { if (j === i || partners[i].has(j)) continue; const d = dist(i, j); if (d < nd) { nd = d; nj = j; } }
  if (nj < 0 || nd >= fd) return; near.delete(key(i, fj)); partners[i].delete(fj); partners[fj].delete(i); near.set(key(i, nj), 1); partners[i].add(nj); partners[nj].add(i); swaps++; };
for (let t = 0; t < STEPS; t++) {
  if (t === HOLD_AT) { for (const k of far.keys()) { const i = Math.floor(k / N), j = k - i * N; held.set(k, Math.hypot(x[j] - x[i], y[j] - y[i])); } far.clear(); }
  if (t === LOAD_FROM) { A0 = aspect(); org0 = shellOverCore(); const xs = [...x].sort((a, b) => a - b); side = Int8Array.from(x, (v) => (v < xs[Math.floor(N / 4)] ? -1 : v > xs[Math.floor(3 * N / 4)] ? 1 : 0)); }
  if (t === LOAD_FROM + LOAD_FOR) A1 = aspect();
  if (RATE) for (let i = 0; i < N; i++) if (rng.next() < RATE) swap(i);
  if (t % 250 === 0) orgTrack.push(shellOverCore());
  const fx = new Float64Array(N), fy = new Float64Array(N); personal(fx, fy);
  for (const M of [near, far]) for (const k of M.keys()) { const [i, j, s] = pull(k), dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d === 0) continue; const f = s * (GRIP + (1 - GRIP) * Math.tanh(Math.max(0, d - TOUCH) / 0.05)) * SCALE; fx[i] += dx / d * f; fy[i] += dy / d * f; fx[j] -= dx / d * f; fy[j] -= dy / d * f; }
  for (const [k, rest] of held) { const i = Math.floor(k / N), j = k - i * N, dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d === 0) continue; const f = HOLD * (d - rest) / rest * SCALE; fx[i] += dx / d * f; fy[i] += dy / d * f; fx[j] -= dx / d * f; fy[j] -= dy / d * f; }
  if (t >= LOAD_FROM && t < LOAD_FROM + LOAD_FOR) for (let i = 0; i < N; i++) fx[i] -= side[i] * SQUEEZE;
  move(fx, fy);
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), kind[i], side ? side[i] : 0])]);
}
const A2 = aspect(), res = { arm: ARM, seed, organisationBeforeSqueeze: org0, organisationAtEnd: shellOverCore(), A0: +A0.toFixed(3), A1: +A1.toFixed(3), A2: +A2.toFixed(3), kept: +((A2 - A0) / (A1 - A0)).toFixed(3), swaps, orgTrack };
fs.mkdirSync('out', { recursive: true }); fs.writeFileSync(`out/${ARM}-s${seed}.json`, JSON.stringify(res)); fs.writeFileSync(`out/frames-${ARM}-s${seed}.json`, JSON.stringify(frames));
console.log(`${ARM} s${seed} · shell over core ${org0} (before squeeze) → ${res.organisationAtEnd} (end) · aspect ${res.A0} → squeezed ${res.A1} → released ${res.A2} · kept ${res.kept} · swaps ${swaps} · shell over core every 250 steps: ${orgTrack.join(' ')}`);

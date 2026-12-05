// Sandbox (not a numbered experiment): the owner's "bond medium". No anonymous fields between cells: only personal space (cells never overlap) plus a fixed set of bonds per cell,
// to near and distant partners, each pulling or pushing with a strength from a type-pair table (the "genome"). A pull bond pulls until the two cells touch (no rest length, no
// breaking); a push bond pushes, fading with distance. Same integrator conventions as the engine (DT, friction, personal space). node sim.js <scenario> <seed>
'use strict';
const fs = require('fs'); const { makeRandom } = require('./random.js');
const SC = process.argv[2], seed = Number(process.argv[3] || 1), rng = makeRandom(44000001 + seed * 1000);
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, TOUCH = 0.04, PUSH_REACH = 0.4;
const SCN = {
  sort:       { n: 300, shape: 'disc', kinds: 2, near: 6, far: 4, table: [[0.3, -0.15], [-0.15, 0.3]], steps: 3000 },
  coreshell:  { n: 300, shape: 'disc', kinds: 2, near: 6, far: 4, table: [[0.4, 0.2], [0.2, 0.05]], steps: 3000 },
  stripNear:  { n: 260, shape: 'strip', kinds: 1, near: 6, far: 0, table: [[0.3]], steps: 4900, bend: true },
  stripFar:   { n: 260, shape: 'strip', kinds: 1, near: 6, far: 3, table: [[0.3]], steps: 4900, bend: true },
  // step 2: distant bonds remember the distance they were made at and hold it (spring, never breaking); near bonds still pull until touching
  stripHoldAny:  { n: 260, shape: 'strip', kinds: 1, near: 6, far: 3, hold: true, farRange: 9, table: [[0.3]], steps: 4900, bend: true },
  stripHoldNear: { n: 260, shape: 'strip', kinds: 1, near: 6, far: 3, hold: true, farRange: 0.25, table: [[0.3]], steps: 4900, bend: true },
  sortHold:      { n: 300, shape: 'disc', kinds: 2, near: 6, far: 4, hold: true, farRange: 9, table: [[0.3, -0.15], [-0.15, 0.3]], steps: 3000 },
}[SC];
const N = SCN.n, x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
for (let i = 0; i < N; i++) { kind[i] = SCN.kinds === 2 ? (rng.next() < 0.5 ? 0 : 1) : 0;
  if (SCN.shape === 'disc') { const a = 2 * Math.PI * rng.next(), r = 0.45 * Math.sqrt(rng.next()); x[i] = r * Math.cos(a); y[i] = r * Math.sin(a); }
  else { x[i] = (rng.next() - 0.5) * 1.6; y[i] = (rng.next() - 0.5) * 0.12; } }
// relax overlaps first (personal space only) so bonds are made in a packed tissue
const personal = (fx, fy) => { for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d >= RS || d === 0) continue; const f = -S * (1 - d / RS) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; } };
const step = (fx, fy) => { for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] += vx[i] * DT; y[i] += vy[i] * DT; } };
for (let k = 0; k < 300; k++) { const fx = new Float64Array(N), fy = new Float64Array(N); personal(fx, fy); step(fx, fy); }
// bonds: each cell to its `near` nearest cells and `far` random cells anywhere; strength and sign from the type-pair table
const bonds = new Map(), held = new Map(), HOLD = 1.0; const add = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); if (a !== b) bonds.set(a * N + b, SCN.table[kind[a]][kind[b]]); };
const addHold = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); if (a !== b && !bonds.has(a * N + b)) held.set(a * N + b, Math.hypot(x[b] - x[a], y[b] - y[a])); };
for (let i = 0; i < N; i++) { const o = [...Array(N).keys()].filter((j) => j !== i).sort((a, b) => Math.hypot(x[a] - x[i], y[a] - y[i]) - Math.hypot(x[b] - x[i], y[b] - y[i])); for (let k = 0; k < SCN.near; k++) add(i, o[k]); for (let k = 0; k < SCN.far; k++) { if (!SCN.hold) { add(i, Math.floor(rng.next() * N)); continue; } const c = o.filter((j) => Math.hypot(x[j] - x[i], y[j] - y[i]) < SCN.farRange).slice(SCN.near); if (c.length) addHold(i, c[Math.floor(rng.next() * c.length)]); } }
let end = null; const xs = [...x].sort((a, b) => a - b); if (SCN.bend) end = Int8Array.from(x, (v) => (v < xs[Math.floor(N / 6)] ? -1 : v > xs[Math.floor(5 * N / 6)] ? 1 : 0));
const frames = [];
for (let t = 0; t < SCN.steps; t++) {
  const fx = new Float64Array(N), fy = new Float64Array(N); personal(fx, fy);
  for (const [key, s] of bonds) { const i = Math.floor(key / N), j = key - i * N, dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d === 0) continue;
    const f = s > 0 ? s * Math.tanh(Math.max(0, d - TOUCH) / 0.05) : s * Math.max(0, 1 - d / PUSH_REACH); // pull until touching; push fading with distance
    const ux = dx / d * f * SCALE, uy = dy / d * f * SCALE; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; }
  for (const [key, rest] of held) { const i = Math.floor(key / N), j = key - i * N, dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d === 0) continue; const f = HOLD * (d - rest) / rest * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; } // hold the remembered distance
  if (SCN.bend && t >= 400 && t < 2900) for (let i = 0; i < N; i++) if (end[i]) { fy[i] -= 0.03; fx[i] -= end[i] * 0.015; } // C430 Part 2's load
  step(fx, fy);
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), kind[i], end ? end[i] : 0])]);
}
let same = 0, cnt = 0; for (let i = 0; i < N; i++) { const nb = []; for (let j = 0; j < N; j++) if (j !== i && Math.hypot(x[j] - x[i], y[j] - y[i]) < 0.05) nb.push(j); if (nb.length) { same += nb.filter((j) => kind[j] === kind[i]).length / nb.length; cnt++; } }
fs.mkdirSync('out', { recursive: true }); fs.writeFileSync(`out/${SC}-s${seed}.json`, JSON.stringify({ frames, bonds: [...bonds.keys()], held: [...held.keys()] }));
const r0 = (k) => { let mx = 0, my = 0, n = 0; for (let i = 0; i < N; i++) if (kind[i] === k) { mx += x[i]; my += y[i]; n++; } mx /= n; my /= n; let s = 0; for (let i = 0; i < N; i++) if (kind[i] === k) s += Math.hypot(x[i] - mx, y[i] - my); return (s / n).toFixed(3); };
console.log(`${SC} s${seed} · bonds ${bonds.size} (+ ${held.size} holding) · same-type neighbour share ${(same / cnt).toFixed(3)} · mean distance from own-type centre: type 0 ${r0(0)}${SCN.kinds === 2 ? ', type 1 ' + r0(1) : ''}`);

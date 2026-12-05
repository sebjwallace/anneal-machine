// C409 · Response tables: C408's model (all relay) with a table resp[type][wave type] in {-1, 0, +1}; readings add domain motion and separation. From C408:
// C408 · Pulses instead of charges: type-blind short-range physics; each type's cells start waves on their own channel; cells move towards where their own type's waves came from.
// Part 2: crawl 0.5 for 10 steps (Part 1: CRAWL=0.1 CRAWL_FOR=5). See hypothesis.md. node sim.js <own|all|scrambled|none> <seed> [--frames] → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), FRAMES = process.argv.includes('--frames');
const TABLES = { self: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], flee: [[1, 0, 0], [-1, 1, 0], [0, 0, 1]], chase: [[1, 1, 0], [-1, 1, 0], [0, 0, 0]], cycle: [[0, 1, 0], [0, 0, 1], [1, 0, 0]], cycleself: [[1, 1, 0], [0, 1, 1], [1, 0, 1]] };
let RESP = TABLES[ARM]; if (ARM.startsWith('random')) { const tr = makeRandom(40900001 + Number(ARM.slice(6)) * 7919); RESP = [0, 1, 2].map(() => [0, 1, 2].map(() => Math.floor(tr.next() * 3) - 1)); }
const rng = makeRandom(40900001 + seed * 1000 + [...ARM].reduce((t, ch) => t * 31 + ch.charCodeAt(0), 0) % 997), init = makeRandom(40800001 + seed * 1000);
const N = 600, TYPES = 3, SETTLE = 300, STEPS = 4000, DT = 0.1, REP = 1, ATT = 0.05, REACH = 2, TOUCH = 1.4, REST = 8, P_START = 2.5e-4, CRAWL = Number(process.env.CRAWL || 0.5), CRAWL_FOR = Number(process.env.CRAWL_FOR || 10);
// packed disc (hexagonal lattice cut to a disc), types at random
const x = [], y = [], type = [];
for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) { const px = c + (r % 2) * 0.5, py = r * Math.sqrt(3) / 2; x.push(px); y.push(py); }
const order = [...x.keys()].sort((a, b) => Math.hypot(x[a], y[a]) - Math.hypot(x[b], y[b])).slice(0, N);
const X = Float64Array.from(order, (i) => x[i] + 0.05 * (init.next() - 0.5)), Y = Float64Array.from(order, (i) => y[i] + 0.05 * (init.next() - 0.5));
const T = new Uint8Array(N); for (let i = 0; i < N; i++) T[i] = i % TYPES; for (let k = N - 1; k > 0; k--) { const j = Math.floor(init.next() * (k + 1)); [T[k], T[j]] = [T[j], T[k]]; }
const pairs = (R) => { const g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000, out = []; for (let i = 0; i < N; i++) { const k = key(Math.floor(X[i] / R), Math.floor(Y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(X[i] / R), gy = Math.floor(Y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i) { const d = Math.hypot(X[j] - X[i], Y[j] - Y[i]); if (d < R) out.push([i, j, d]); } } } return out; };
const st = Array.from({ length: TYPES }, () => new Uint8Array(N)), cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint8Array(N), frames = [];
const sorting = () => { const nbT = pairs(TOUCH); let same = 0, tot = 0; const sc = new Float64Array(N), ct = new Float64Array(N); for (const [i, j] of nbT) { ct[i]++; ct[j]++; if (T[i] === T[j]) { sc[i]++; sc[j]++; } } for (let i = 0; i < N; i++) if (ct[i]) { same += sc[i] / ct[i]; tot++; } return +(((same / tot) - 1 / TYPES) / (1 - 1 / TYPES)).toFixed(3); };
const clumps = () => { const nbT = pairs(TOUCH), adj = Array.from({ length: N }, () => []); for (const [i, j] of nbT) if (T[i] === T[j]) { adj[i].push(j); adj[j].push(i); } const seen = new Uint8Array(N), out = [0, 0, 0];
  for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of adj[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 3) out[T[i]]++; } return out; };
const pieces = () => { const adj = Array.from({ length: N }, () => []); for (const [i, j] of pairs(TOUCH)) { adj[i].push(j); adj[j].push(i); } const seen = new Uint8Array(N); let p = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; p++; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); for (const b of adj[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } } return p; };
let start = null; const track = [], cent = [];
const centres = () => { const mx = X.reduce((a, b) => a + b, 0) / N, my = Y.reduce((a, b) => a + b, 0) / N; return [0, 1, 2].map((k) => { let sx = 0, sy = 0, n = 0; for (let i = 0; i < N; i++) if (T[i] === k) { sx += X[i]; sy += Y[i]; n++; } return [sx / n - mx, sy / n - my]; }); };
for (let t = 0; t < SETTLE + STEPS; t++) { // bounded by SETTLE + STEPS
  const P = pairs(REACH), fx = new Float64Array(N), fy = new Float64Array(N), touch = Array.from({ length: N }, () => []);
  for (const [i, j, d] of P) { if (d === 0) continue; const f = d < 1 ? -REP * (1 - d) : ATT * (1 - Math.abs(2 * (d - 1) / (REACH - 1) - 1)); fx[i] += f * (X[j] - X[i]) / d; fy[i] += f * (Y[j] - Y[i]) / d; fx[j] -= f * (X[j] - X[i]) / d; fy[j] -= f * (Y[j] - Y[i]) / d; if (d < TOUCH) { touch[i].push(j); touch[j].push(i); } }
  const live = t >= SETTLE;
  if (t === SETTLE) start = { sorting: sorting(), clumps: clumps() };
  const firing = []; // per type: cells firing this step
  if (live) for (let k = 0; k < TYPES; k++) { const s = st[k], next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (s[i] === 1) { next[i] = 2; continue; } if (s[i] > 1) { next[i] = s[i] < REST + 1 ? s[i] + 1 : 0; continue; } 
      for (const j of touch[i]) if (s[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) if (T[i] === k && next[i] === 0 && rng.next() < P_START) next[i] = 1;
    // a cell of type k reached by its type's wave steps towards the neighbours that fired before it
    for (let i = 0; i < N; i++) { if (next[i] !== 1) continue; const sign = RESP[T[i]][k]; if (!sign) continue; let vx = 0, vy = 0; for (const j of touch[i]) if (s[j] === 1) { const dx = X[j] - X[i], dy = Y[j] - Y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } }
      const m = Math.hypot(vx, vy); if (m === 0) continue; cx[i] = sign * vx / m; cy[i] = sign * vy / m; cl[i] = CRAWL_FOR; }
    st[k] = next; firing.push(next); }
  for (let i = 0; i < N; i++) { if (cl[i] > 0) { fx[i] += CRAWL * cx[i]; fy[i] += CRAWL * cy[i]; cl[i]--; } X[i] += DT * fx[i]; Y[i] += DT * fy[i]; }
  if (FRAMES && t >= SETTLE && (t - SETTLE) % 8 === 0) frames.push([t - SETTLE, Array.from(X, (v, i) => [+v.toFixed(2), +Y[i].toFixed(2), live ? firing.findIndex((f) => f[i] === 1) : -1])]);
  if (t >= SETTLE && (t - SETTLE) % 500 === 0) track.push([t - SETTLE, sorting()]);
  if (t >= SETTLE + STEPS - 1000 && (t - SETTLE) % 100 === 0) cent.push(centres());
}
const end = { sorting: sorting(), clumps: clumps(), pieces: pieces() };
let motion = 0; for (let q = 1; q < cent.length; q++) for (let k = 0; k < 3; k++) motion += Math.hypot(cent[q][k][0] - cent[q - 1][k][0], cent[q][k][1] - cent[q - 1][k][1]);
const cE = centres(), sep = { AB: +Math.hypot(cE[0][0] - cE[1][0], cE[0][1] - cE[1][1]).toFixed(2), BC: +Math.hypot(cE[1][0] - cE[2][0], cE[1][1] - cE[2][1]).toFixed(2), AC: +Math.hypot(cE[0][0] - cE[2][0], cE[0][1] - cE[2][1]).toFixed(2) };
const res = { arm: ARM, seed, table: RESP, motion: +motion.toFixed(2), sep, start, end, track, type: Array.from(T), pos: Array.from(X, (v, i) => [+v.toFixed(2), +Y[i].toFixed(2)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res));
if (FRAMES) fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · table ${JSON.stringify(RESP)} · motion ${res.motion} · separation AB ${sep.AB} BC ${sep.BC} AC ${sep.AC} · sorting ${start.sorting} → ${end.sorting} (track ${track.map((q) => q[1]).join(' ')}) · clumps per type ${start.clumps.join('/')} → ${end.clumps.join('/')} · pieces ${end.pieces}`);

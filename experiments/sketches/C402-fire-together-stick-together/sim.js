// C402 · Cells that fire together stick together: C401's waves on the settled tissue, with links as springs whose rest length learns from firing. See hypothesis.md.
// node sim.js <tissue 1|2> <θ> <learn|shuffled|none> [--frames] → out/s<tissue>-t<θ>-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const tissue = Number(process.argv[2]), THETA = Number(process.argv[3]), ARM = process.argv[4], FRAMES = process.argv.includes('--frames');
const rng = makeRandom(40200001 + tissue * 1000 + THETA * 100 + ['learn', 'shuffled', 'none'].indexOf(ARM) * 10);
const STEPS = 6000, REST = 8, P_RANDOM = 5e-5, TOUCH = 1.5, BREAK = 2.5, PUSH = 0.6, K = 0.5, DT = 0.05, MAXSTEP = 0.05, RATE = 0.05, SHORT = 0.7, LONG = 1.3, HIST = 40;
const C = JSON.parse(fs.readFileSync(path.join(__dirname, `tissue/s${tissue}.json`))).cells, N = C.length;
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, Math.hypot(C[i].x - C[j].x, C[i].y - C[j].y)); sp += m; } sp /= N;
// positions in units of the mean spacing
const x = Float64Array.from(C, (c) => c.x / sp), y = Float64Array.from(C, (c) => c.y / sp), x0 = x.slice(), y0 = y.slice(), region = C.map((c) => c.region);
const dist = (i, j) => Math.hypot(x[j] - x[i], y[j] - y[i]);
// links
const la = [], lb = [], L = [], L0 = [], Dl = [], born = [], alive = [], key = new Map();
const addLink = (i, j, t) => { const k = i < j ? i * N + j : j * N + i; if (key.has(k)) return; key.set(k, la.length); la.push(Math.min(i, j)); lb.push(Math.max(i, j)); const d = dist(i, j); L.push(d); L0.push(d); Dl.push(10 + Math.floor(rng.next() * 21)); born.push(t); alive.push(true); };
const near = (R) => { const g = new Map(), gk = (a, b) => (a + 10000) * 100003 + b + 10000, out = [];
  for (let i = 0; i < N; i++) { const k = gk(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(gk(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && dist(i, j) < R) out.push([i, j]); } }
  return out; };
for (const [i, j] of near(TOUCH)) addLink(i, j, 0);
// firing history: ring buffer of the last HIST steps
const hist = Array.from({ length: HIST }, () => new Uint8Array(N)), firedAt = (i, t) => t >= 0 && t > -HIST && hist[((t % HIST) + HIST) % HIST][i] === 1;
let state = new Uint8Array(N), close = [], touchNb = [];
const rebuild = (t) => { close = near(BREAK); touchNb = Array.from({ length: N }, () => []); for (const [i, j] of close) { const d = dist(i, j); if (d < TOUCH) { touchNb[i].push(j); touchNb[j].push(i); addLink(i, j, t); } }
  for (let l = 0; l < la.length; l++) if (alive[l] && dist(la[l], lb[l]) > BREAK) alive[l] = false; };
rebuild(0);
const firesOut = [0, 0, 0], firesAll = [0, 0, 0], frames = []; let tFired = [];
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  if (t % 20 === 0) rebuild(t);
  // activity
  const next = new Uint8Array(N), starts = [];
  for (let i = 0; i < N; i++) { if (state[i] === 1) { next[i] = 2; continue; } if (state[i] > 1) { next[i] = state[i] < REST + 1 ? state[i] + 1 : 0; continue; }
    let k = 0; for (const j of touchNb[i]) if (state[j] === 1) k++; if (k >= THETA) next[i] = 1; else if (rng.next() < P_RANDOM) starts.push(i); }
  for (const i of starts) for (const j of [i, ...touchNb[i]]) if (next[j] === 0) next[j] = 1;
  state = next; const h = hist[t % HIST]; for (let i = 0; i < N; i++) h[i] = state[i] === 1 ? 1 : 0;
  const third = Math.min(2, Math.floor(3 * t / STEPS)); for (let i = 0; i < N; i++) if (state[i] === 1) { firesAll[third]++; if (region[i] !== 1) firesOut[third]++; }
  // learning: for a cell that fired on the last step, is its partner in step (fired within one step of it)?
  if (ARM !== 'none') for (let l = 0; l < la.length; l++) { if (!alive[l]) continue;
    for (const [a, b] of [[la[l], lb[l]], [lb[l], la[l]]]) { if (!firedAt(a, t - 1)) continue; const s = ARM === 'shuffled' ? Dl[l] : 0;
      const inStep = firedAt(b, t - 2 - s) || firedAt(b, t - 1 - s) || (s === 0 ? firedAt(b, t) : firedAt(b, t - s));
      L[l] += RATE * ((inStep ? SHORT : LONG) * L0[l] - L[l]); } }
  // mechanics: springs on live links, short push between any close pair
  const fx = new Float64Array(N), fy = new Float64Array(N);
  for (let l = 0; l < la.length; l++) { if (!alive[l]) continue; const i = la[l], j = lb[l], d = dist(i, j); if (d === 0) continue; const f = K * (d - L[l]); fx[i] += f * (x[j] - x[i]) / d; fy[i] += f * (y[j] - y[i]) / d; fx[j] -= f * (x[j] - x[i]) / d; fy[j] -= f * (y[j] - y[i]) / d; }
  for (const [i, j] of close) { const d = dist(i, j); if (d < PUSH && d > 0) { const f = (PUSH - d); fx[i] -= f * (x[j] - x[i]) / d; fy[i] -= f * (y[j] - y[i]) / d; fx[j] += f * (x[j] - x[i]) / d; fy[j] += f * (y[j] - y[i]) / d; } }
  // numerical safeguard: a cell moves at most MAXSTEP spacings per step
  for (let i = 0; i < N; i++) { let dx = DT * fx[i], dy = DT * fy[i]; const m = Math.hypot(dx, dy); if (m > MAXSTEP) { dx *= MAXSTEP / m; dy *= MAXSTEP / m; } x[i] += dx; y[i] += dy; }
  if (FRAMES && t % 8 === 0) frames.push({ t, p: Array.from(x, (v, i) => [+v.toFixed(2), +y[i].toFixed(2), state[i]]) });
}
// readings: links present at the start, by place
const med = (a) => { const b = [...a].sort((p, q) => p - q); return b.length ? +b[Math.floor(b.length / 2)].toFixed(3) : null; };
const place = (l) => (region[la[l]] === 1 && region[lb[l]] === 1 ? 'inside' : region[la[l]] === 1 || region[lb[l]] === 1 ? 'boundary' : 'elsewhere');
const ratio = {}; for (let l = 0; l < la.length; l++) { if (born[l] !== 0) continue; const p = place(l); (ratio[p] = ratio[p] || []).push(dist(la[l], lb[l]) / L0[l]); }
const lengths = Object.fromEntries(Object.entries(ratio).map(([p, a]) => [p, { links: a.length, median: med(a) }]));
const moved = med(Array.from(x, (v, i) => Math.hypot(v - x0[i], y[i] - y0[i])));
const res = { tissue, theta: THETA, arm: ARM, spacing: sp, lengths, movedMedian: moved, outsideShareByThird: firesOut.map((v, k) => +(v / Math.max(1, firesAll[k])).toFixed(3)), firesByThird: firesAll,
  linksStart: born.filter((b) => b === 0).length, linksAdded: born.filter((b) => b > 0).length, linksBroken: alive.filter((a) => !a).length,
  start: Array.from(x0, (v, i) => [+v.toFixed(2), +y0[i].toFixed(2), region[i]]), end: Array.from(x, (v, i) => [+v.toFixed(2), +y[i].toFixed(2), region[i]]),
  links: la.map((a, l) => [a, lb[l], +(dist(a, lb[l]) / L0[l]).toFixed(3), born[l] === 0 ? 1 : 0, alive[l] ? 1 : 0]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', `s${tissue}-t${THETA}-${ARM}.json`), JSON.stringify(res));
if (FRAMES) fs.writeFileSync(path.join(__dirname, 'out', `frames-s${tissue}-t${THETA}-${ARM}.json`), JSON.stringify(frames));
console.log(`s${tissue} θ${THETA} ${ARM} · link length now/start: inside ${lengths.inside.median}, boundary ${lengths.boundary.median}, elsewhere ${lengths.elsewhere.median} · moved ${moved} · firing outside region 1 by third ${res.outsideShareByThird} (fires ${firesAll}) · links +${res.linksAdded} −${res.linksBroken}`);

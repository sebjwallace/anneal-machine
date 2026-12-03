// C319 · Particles, a tangent (backlog B-70). See hypothesis.md (written before this ran).
// Stage A charges, B weighted charges, C groups with a mutual or lopsided table. node run.js → out.txt, results.json; frames to FRAMES_DIR (default /tmp/c319-frames).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { step } = require('./lab/particles.js');

const STEPS = 3000, LATE = 2000, FRAME_EVERY = 10, LINK = 0.04, MINC = 10, HORIZON = 100;
const FRAMES_DIR = process.env.FRAMES_DIR || '/tmp/c319-frames';
fs.mkdirSync(FRAMES_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);

function makeWorld(n, seed) {
  const r = makeRandom(31900001 + seed * 1000);
  const w = { n, x: new Float64Array(n), y: new Float64Array(n), vx: new Float64Array(n), vy: new Float64Array(n), group: new Uint8Array(n), r };
  for (let i = 0; i < n; i++) { w.x[i] = r.next(); w.y[i] = r.next(); }
  return w;
}
function stageA(seed) {
  const w = makeWorld(1000, seed), q = new Float64Array(w.n);
  for (let i = 0; i < w.n; i++) { w.group[i] = i % 2; q[i] = i % 2 ? -1 : 1; }
  w.pull = (i, j) => -q[i] * q[j]; w.q = q; return w;
}
function stageB(seed) {
  const w = makeWorld(1000, seed), q = new Float64Array(w.n);
  for (let i = 0; i < w.n; i++) { w.group[i] = i % 2; q[i] = (i % 2 ? -1 : 1) * (0.3 + 1.2 * w.r.next()); }
  w.pull = (i, j) => -q[i] * q[j]; w.q = q; return w;
}
function stageC(seed, kind) {
  const w = makeWorld(1500, seed), G = 6, tr = makeRandom(31950001 + seed * 1000), M = [];
  for (let a = 0; a < G; a++) M.push(new Array(G).fill(0));
  for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) M[a][b] = 2 * tr.next() - 1;
  if (kind === 'mutual') for (let a = 0; a < G; a++) for (let b = a + 1; b < G; b++) M[b][a] = M[a][b];
  for (let i = 0; i < w.n; i++) w.group[i] = i % G;
  w.pull = (i, j) => M[w.group[i]][w.group[j]]; w.M = M; return w;
}

function clusters(w) { // link closer than LINK (wrapped), union–find; clusters of at least MINC
  const p = Int32Array.from({ length: w.n }, (_, i) => i), find = (a) => { while (p[a] !== a) { p[a] = p[p[a]]; a = p[a]; } return a; };
  const G = Math.floor(1 / LINK), head = new Int32Array(G * G).fill(-1), next = new Int32Array(w.n);
  for (let i = 0; i < w.n; i++) { const c = (Math.floor(w.y[i] * G) % G) * G + Math.floor(w.x[i] * G) % G; next[i] = head[c]; head[c] = i; }
  for (let i = 0; i < w.n; i++) {
    const cx = Math.floor(w.x[i] * G) % G, cy = Math.floor(w.y[i] * G) % G;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
      if (j <= i) continue; if (Math.hypot(wrap(w.x[j] - w.x[i]), wrap(w.y[j] - w.y[i])) < LINK) p[find(i)] = find(j);
    }
  }
  const by = new Map(); for (let i = 0; i < w.n; i++) { const r = find(i); if (!by.has(r)) by.set(r, []); by.get(r).push(i); }
  return [...by.values()].filter((c) => c.length >= MINC);
}

function run(label, w) {
  const speed = [], frames = [], bodies = []; let pending = null;
  for (let t = 0; t <= STEPS; t++) {
    if (t % FRAME_EVERY === 0) { const f = new Float32Array(w.n * 2); for (let i = 0; i < w.n; i++) { f[2 * i] = w.x[i]; f[2 * i + 1] = w.y[i]; } frames.push(f); }
    if (pending && t === pending.t + HORIZON) {
      for (const c of pending.cs) {
        let mx = 0, my = 0, ml = 0;
        for (const i of c) { const dx = wrap(w.x[i] - pending.x[i]), dy = wrap(w.y[i] - pending.y[i]); mx += dx; my += dy; ml += Math.hypot(dx, dy); }
        mx /= c.length; my /= c.length; ml /= c.length;
        const disp = Math.hypot(mx, my); bodies.push({ size: c.length, disp, coherence: ml > 0 ? disp / ml : 0 });
      }
      pending = null;
    }
    if (t >= LATE && (t - LATE) % 200 === 0 && t + HORIZON <= STEPS) pending = { t, cs: clusters(w), x: Float64Array.from(w.x), y: Float64Array.from(w.y) };
    if (t === STEPS) break;
    step(w);
    let s = 0; for (let i = 0; i < w.n; i++) s += Math.hypot(w.vx[i], w.vy[i]); speed.push(s / w.n);
  }
  const peak = Math.max(...speed), late = speed.slice(LATE).reduce((a, b) => a + b, 0) / (STEPS - LATE);
  const moving = bodies.filter((b) => b.disp >= 0.05 && b.coherence >= 0.7);
  const res = { label, n: w.n, peak, late, ratio: late / peak, clustersSeen: bodies.length, moving: moving.length,
    medianSize: bodies.length ? bodies.map((b) => b.size).sort((a, b) => a - b)[Math.floor(bodies.length / 2)] : 0,
    maxDisp: bodies.length ? Math.max(...bodies.map((b) => b.disp)) : 0, M: w.M, speedCurve: speed.filter((_, i) => i % 50 === 0) };
  const meta = { n: w.n, group: Array.from(w.group), q: w.q ? Array.from(w.q) : null, frames: frames.length };
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.bin`), Buffer.concat(frames.map((f) => Buffer.from(f.buffer))));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.json`), JSON.stringify(meta));
  say(`${label.padEnd(14)} peak speed ${peak.toFixed(5)}  late ${late.toExponential(2)}  late/peak ${(late / peak).toFixed(4)}  clusters seen ${String(bodies.length).padStart(4)}  moving ${String(moving.length).padStart(3)}  median size ${res.medianSize}  largest shift ${res.maxDisp.toFixed(3)}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C319 · ${STEPS} steps · late window ${LATE}–${STEPS} · clusters linked under ${LINK}, at least ${MINC}; moving = shift ≥ 0.05 in ${HORIZON} steps, coherence ≥ 0.7`);
for (const seed of [1, 2]) results.push(run(`A-s${seed}`, stageA(seed)));
for (const seed of [1, 2]) results.push(run(`B-s${seed}`, stageB(seed)));
for (const kind of ['mutual', 'lopsided']) for (const seed of [1, 2, 3, 4]) results.push(run(`C-${kind}-s${seed}`, stageC(seed, kind)));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');

// C321 · Drifting pulls (backlog B-70, the particle tangent). See hypothesis.md (written before this ran).
// C319's particles; every step each table entry takes a random step of size σ, reflected at ±1 (mutual tables kept mutual: both entries of a pair take the same step).
// ARMS=mutual or lopsided node run.js → out-<arm>.txt, results-<arm>.json; frames to FRAMES_DIR (default /tmp/c321-frames).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { step } = require('./lab/particles.js');

const N = 1000, G = 6, STEPS = 5000, LATE = 2500, WIN = 250, FRAME_EVERY = 10, LINK = 0.04, MINC = 10;
const SIGMAS = [0, 0.008, 0.024, 0.064], SEEDS = [1, 2], KIND = process.env.ARMS || 'mutual';
const FRAMES_DIR = process.env.FRAMES_DIR || '/tmp/c321-frames';
fs.mkdirSync(FRAMES_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);

function gauss(r) { let u = 0; while (u === 0) u = r.next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r.next()); }
const reflect = (v) => { while (v > 1 || v < -1) v = v > 1 ? 2 - v : -2 - v; return v; };

function clusters(w) {
  const p = Int32Array.from({ length: w.n }, (_, i) => i), find = (a) => { while (p[a] !== a) { p[a] = p[p[a]]; a = p[a]; } return a; };
  const C = Math.floor(1 / LINK), head = new Int32Array(C * C).fill(-1), next = new Int32Array(w.n);
  for (let i = 0; i < w.n; i++) { const c = (Math.floor(w.y[i] * C) % C) * C + Math.floor(w.x[i] * C) % C; next[i] = head[c]; head[c] = i; }
  for (let i = 0; i < w.n; i++) {
    const cx = Math.floor(w.x[i] * C) % C, cy = Math.floor(w.y[i] * C) % C;
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + C) % C) * C + (cx + ox + C) % C]; j !== -1; j = next[j]) {
      if (j <= i) continue; if (Math.hypot(wrap(w.x[j] - w.x[i]), wrap(w.y[j] - w.y[i])) < LINK) p[find(i)] = find(j);
    }
  }
  const sizes = new Map(); for (let i = 0; i < w.n; i++) { const r = find(i); sizes.set(r, (sizes.get(r) || 0) + 1); }
  const big = [...sizes.values()].filter((s) => s >= MINC);
  return { share: big.reduce((a, b) => a + b, 0) / w.n, count: big.length, largest: big.length ? Math.max(...big) : 0 };
}

function runOne(seed, sigma) {
  const r = makeRandom(32100001 + seed * 1000), tr = makeRandom(32150001 + seed * 1000), dr = makeRandom(32170001 + seed * 1000);
  const w = { n: N, x: new Float64Array(N), y: new Float64Array(N), vx: new Float64Array(N), vy: new Float64Array(N), group: new Uint8Array(N) };
  for (let i = 0; i < N; i++) { w.x[i] = r.next(); w.y[i] = r.next(); w.group[i] = i % G; }
  const M = []; for (let a = 0; a < G; a++) { M.push([]); for (let b = 0; b < G; b++) M[a].push(2 * tr.next() - 1); }
  if (KIND === 'mutual') for (let a = 0; a < G; a++) for (let b = a + 1; b < G; b++) M[b][a] = M[a][b];
  const M0 = M.map((row) => row.slice());
  w.pull = (i, j) => M[w.group[i]][w.group[j]];
  const speed = [], windows = [], frames = [], tables = [];
  for (let t = 0; t <= STEPS; t++) {
    if (t % FRAME_EVERY === 0) { const f = new Float32Array(N * 2); for (let i = 0; i < N; i++) { f[2 * i] = w.x[i]; f[2 * i + 1] = w.y[i]; } frames.push(f); }
    if (t > 0 && t % WIN === 0) { const c = clusters(w); const sp = speed.slice(t - WIN, t).reduce((a, b) => a + b, 0) / WIN; windows.push({ t, ...c, speed: sp }); tables.push(M.map((row) => row.map((v) => +v.toFixed(3)))); }
    if (t === STEPS) break;
    if (sigma) {
      if (KIND === 'mutual') { for (let a = 0; a < G; a++) for (let b = a; b < G; b++) { const v = reflect(M[a][b] + sigma * gauss(dr)); M[a][b] = v; M[b][a] = v; } }
      else for (let a = 0; a < G; a++) for (let b = 0; b < G; b++) M[a][b] = reflect(M[a][b] + sigma * gauss(dr));
    }
    step(w);
    let s = 0; for (let i = 0; i < N; i++) s += Math.hypot(w.vx[i], w.vy[i]); speed.push(s / N);
  }
  const peak = Math.max(...speed), late = speed.slice(LATE).reduce((a, b) => a + b, 0) / (STEPS - LATE);
  const lw = windows.filter((x) => x.t > LATE);
  const res = { kind: KIND, seed, sigma, peak, late, ratio: late / peak, share: lw.reduce((a, x) => a + x.share, 0) / lw.length, count: lw.reduce((a, x) => a + x.count, 0) / lw.length,
    largest: lw.reduce((a, x) => a + x.largest, 0) / lw.length, windows, tables, M0 };
  const label = `${KIND}-s${seed}-sig${sigma}`;
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.bin`), Buffer.concat(frames.map((f) => Buffer.from(f.buffer))));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.json`), JSON.stringify({ n: N, group: Array.from(w.group), frames: frames.length, tables }));
  say(`${label.padEnd(24)} late/peak speed ${res.ratio.toFixed(4)}  late: in clusters ${res.share.toFixed(2)}  clusters ${res.count.toFixed(1)}  largest ${res.largest.toFixed(0)}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C321 · ${KIND} · ${N} particles, ${G} kinds · ${STEPS} steps · drift σ ${SIGMAS.join(', ')} per step, reflected at ±1`);
for (const s of SEEDS) for (const sg of SIGMAS) results.push(runOne(s, sg));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${KIND}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${KIND}.txt`), out.join('\n') + '\n');

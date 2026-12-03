// C346 · Gathering by kind (backlog B-78). Plain particles, personal space; own kind pulls strongly at short range, other kinds weakly at long range. See hypothesis.md.
// W=0.05 R=0.35 TAG=<name> node run.js → out-<tag>.txt, results-<tag>.json; states to /tmp/c346-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, K = 4, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, RSELF = 0.1;
const W = Number(process.env.W ?? 0.05), R = Number(process.env.R ?? 0.35), TAG = process.env.TAG || `w${W}-r${R}`, RMAX = Math.max(RSELF, R);
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, CLOSE = 0.045, SEEDS = [1, 2, 3, 4], SNAPS = [50, 150, 400, 1000];
const POS_DIR = '/tmp/c346-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const band = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0);

function read(x, y, kind) {
  const par = Int32Array.from({ length: N }, (_, i) => i), cpar = Int32Array.from({ length: N }, (_, i) => i);
  const f = (p, q) => { while (p[q] !== q) { p[q] = p[p[q]]; q = p[q]; } return q; };
  let own = 0, all = 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]));
    if (d < CLOSE) { all++; if (kind[i] === kind[j]) own++; }
    if (d < 0.05 && kind[i] === kind[j]) cpar[f(cpar, i)] = f(cpar, j);
    if (d < 0.08) par[f(par, i)] = f(par, j);
  }
  const cs = new Map(); for (let i = 0; i < N; i++) { const g = f(cpar, i); cs.set(g, (cs.get(g) || 0) + 1); }
  const clumps = [...cs.values()].filter((q) => q >= 3);
  const bk = new Map(); for (let i = 0; i < N; i++) { const g = f(par, i); if (!bk.has(g)) bk.set(g, [0, 0, 0, 0]); bk.get(g)[kind[i]]++; }
  const bodies = [...bk.values()].filter((c) => c.reduce((a, b) => a + b, 0) >= 10), kpb = bodies.map((c) => c.filter((q) => q >= 5).length);
  return { ownShare: all ? own / all : 0, clumps: clumps.length, meanClump: clumps.reduce((a, b) => a + b, 0) / (clumps.length || 1), bodies: bodies.length, kindsPerBody: kpb.reduce((a, b) => a + b, 0) / (kpb.length || 1) };
}

function runOne(seed) {
  const r = makeRandom(34150001 + seed * 1000);
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
  const fx = new Float64Array(N), fy = new Float64Array(N), speeds = [], snaps = {}; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= RMAX) continue;
      let f = space(d) + (kind[i] === kind[j] ? band(d, RS, RSELF, 1) : band(d, RSELF, R, W));
      f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (SNAPS.includes(steps)) snaps[steps] = read(x, y, kind);
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  const end = read(x, y, kind);
  const o5 = new Set(); for (let i = 0; i < N; i++) o5.add(Math.floor(x[i] * 5) % 5 * 5 + Math.floor(y[i] * 5) % 5);
  const res = { seed, steps, settled, snaps, end, empty: 1 - o5.size / 25 };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]]), b: [] }));
  const fmt = (q) => `own ${q.ownShare.toFixed(2)} kinds/body ${q.kindsPerBody.toFixed(1)} (${q.bodies})`;
  say(`${TAG.padEnd(12)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · ` + SNAPS.filter((t) => snaps[t]).map((t) => `@${t} ${fmt(snaps[t])}`).join(' · ') + ` · END ${fmt(end)} · clumps ${end.clumps} (mean ${end.meanClump.toFixed(1)}) · empty ${res.empty.toFixed(2)}`);
  return res;
}
const t0 = Date.now();
say(`C346 · ${TAG} · cross-kind pull ${W} from ${RSELF} to ${R} · own-kind pull 1 to ${RSELF} · personal space ${S} inside ${RS} · ${N} particles`);
const results = SEEDS.map(runOne);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

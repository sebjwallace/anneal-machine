// C339 · Two-term relationships (backlog B-78). See hypothesis.md. C338 with each pair's force = universal push + a short term (range 0.06) + a long term (range 0.2);
// outer–outer: short o, long −0.5. O=0|0.3|0.6|1 node run.js → out-o<..>.txt, results-o<..>.json; states to POS_DIR (default /tmp/c339-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const CORE = 0.03, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, K = 3, RMAX = 0.2;
const COUNTS = [200, 300, 400], N = 900, MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, LINK = 0.045, SEEDS = [1, 2, 3, 4];
const O = Number(process.env.O ?? 0.6), S = O; // S kept as the label in outputs
const POS_DIR = process.env.POS_DIR || '/tmp/c339-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const tri = (d, a, R) => { if (d < CORE || d >= R) return 0; const u = (d - CORE) / (R - CORE); return a * (1 - Math.abs(2 * u - 1)); };
const RS = 0.06, RL = 0.2;
const AS = [[1, 0.8, -0.3], [0.8, 0.2, 0.8], [-0.3, 0.8, O]], AL = [[0, 0, 0], [0, 0, 0], [0, 0, -0.5]];
function force(d, i, j) { return (d < CORE ? d / CORE - 1 : 0) + tri(d, AS[i][j], RS) + tri(d, AL[i][j], RL); }

function runOne(seed) {
  const r = makeRandom(33800001 + seed * 1000);
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), kind = new Uint8Array(N);
  { let i = 0; COUNTS.forEach((c, k) => { for (let q = 0; q < c; q++) { x[i] = r.next(); y[i] = r.next(); kind[i] = k; i++; } }); }
  const G = Math.floor(1 / RMAX), speeds = []; let peak = 0, steps = 0, settled = false;
  const fx = new Float64Array(N), fy = new Float64Array(N);
  while (steps < MAXSTEPS) { // bounded
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(N);
    for (let i = 0; i < N; i++) { const c = (Math.floor(y[i] * G) % G) * G + Math.floor(x[i] * G) % G; next[i] = head[c]; head[c] = i; }
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) {
      const cx = Math.floor(x[i] * G) % G, cy = Math.floor(y[i] * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j <= i) continue; const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy);
        if (d === 0 || d >= RL) continue; const f = force(d, kind[i], kind[j]) * SCALE, ux = dx / d * f, uy = dy / d * f;
        fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
      }
    }
    let s = 0; for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  const par = Int32Array.from({ length: N }, (_, i) => i), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < LINK) par[find(i)] = find(j);
  const groups = new Map(); for (let i = 0; i < N; i++) { const g = find(i); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(i); }
  const bodies = [...groups.values()].filter((g) => g.length >= 10 && g.some((i) => kind[i] === 0));
  const cv = (v) => { if (v.length < 2) return 0; const m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) / m; };
  const centre = (g) => { const ang = (v) => 2 * Math.PI * v; return [Math.atan2(g.reduce((s, i) => s + Math.sin(ang(x[i])), 0), g.reduce((s, i) => s + Math.cos(ang(x[i])), 0)) / (2 * Math.PI), Math.atan2(g.reduce((s, i) => s + Math.sin(ang(y[i])), 0), g.reduce((s, i) => s + Math.cos(ang(y[i])), 0)) / (2 * Math.PI)]; };
  const cs = bodies.map(centre), nn = cs.map((c, k) => cs.length > 1 ? Math.min(...cs.filter((_, m) => m !== k).map((o) => Math.hypot(wrap(o[0] - c[0]), wrap(o[1] - c[1])))) : 0);
  let layered = 0; bodies.forEach((g, b) => { const c = cs[b], md = [0, 1, 2].map((k) => { const m = g.filter((i) => kind[i] === k); return m.length ? m.reduce((s, i) => s + Math.hypot(wrap(x[i] - c[0]), wrap(y[i] - c[1])), 0) / m.length : NaN; }); if (md[0] < md[1] && md[1] < md[2]) layered++; });
  const sizes = bodies.map((g) => g.length);
  const res = { s: S, seed, steps, settled, bodies: bodies.length, sizeCV: cv(sizes), meanSize: sizes.length ? sizes.reduce((a, b) => a + b, 0) / sizes.length : 0, spacing: nn.length ? nn.reduce((a, b) => a + b, 0) / nn.length : 0, spacingCV: cv(nn), layered: bodies.length ? layered / bodies.length : 0 };
  fs.writeFileSync(path.join(POS_DIR, `o${O}-seed${seed}.json`), JSON.stringify(Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i]])));
  say(`o ${String(O).padEnd(4)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · bodies ${String(bodies.length).padStart(2)} · mean size ${res.meanSize.toFixed(0)} (variation ${res.sizeCV.toFixed(2)}) · spacing ${res.spacing.toFixed(3)} (variation ${res.spacingCV.toFixed(2)}) · layered ${res.layered.toFixed(2)}`);
  return res;
}
const t0 = Date.now(), results = [];
say(`C339 · two-term relationships · outer–outer short ${O}, long −0.5 · ${N} particles (core 200, middle 300, outer 400)`);
for (const sd of SEEDS) results.push(runOne(sd));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-o${O}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-o${O}.txt`), out.join('\n') + '\n');

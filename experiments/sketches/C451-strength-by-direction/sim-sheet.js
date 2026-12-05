// C451 · Strength by direction: C450 sim (discs and bands) (C449 sim (band half-height from gene.bandHalf) (C448 sim (C447 sim (C446 sim (disc shape) built on C436's sim (via C444); cells placed as a disc or a bar, kinds (and so grain) by region. node sim.js <arm> 1
// From C436 · Tension: particle world plus fibers formed at once in the packed start (density and stiffness by kind pair); classes that pull together, push apart, or form a chain.
// No load: watch. See hypothesis.md. node sim.js <contract|expand|coupled|coupled-soft|chain|chain-fibers> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, K = gene.kinds, rng = makeRandom(44400101 + seed * 1000), lrng = makeRandom(44400601 + seed * 1000);
let kind = null, t = 0; const frames = [], speed = [];
const init = (x, y, k) => {
  // a packed hexagonal disc so fibers form between true neighbours at once; kinds placed at random
  const pts = []; const s = 0.037; for (let r = -15; r <= 15; r++) for (let c = -45; c <= 45; c++) { const px = (c + (r % 2) * 0.5) * s, py = r * s * 0.866; pts.push([px, py]); }
  const P = gene.shape === 'bar' ? pts.filter((p) => Math.abs(p[1]) < (gene.bandHalf || 0.12)).sort((a, b) => Math.abs(a[0]) - Math.abs(b[0])).slice(0, N) : pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  const xs = P.map((p) => p[0]), lo = Math.min(...xs), hi = Math.max(...xs), frac = (v) => (v - lo) / (hi - lo + 1e-9);
  for (let i = 0; i < N; i++) { x[i] = P[i][0]; y[i] = P[i][1]; const f = frac(P[i][0]);
    k[i] = gene.regions === 'halves' ? (f < 0.5 ? 0 : 1) : gene.regions === 'thirds' ? (f > 1 / 3 && f < 2 / 3 ? 1 : 0) : (Math.floor(f * 6) % 2); }
  kind = Uint8Array.from(k); };
let prev = null;
const external = (x, y, fx, fy, u, fibers) => {
  if (t % 5 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)]), fibers ? [...fibers.keys()] : []]);
  if (t % 100 === 0) { if (prev) { let m = 0; for (let i = 0; i < N; i++) m += Math.hypot(x[i] - prev[0][i], y[i] - prev[1][i]); speed.push(+(m / N).toFixed(4)); } prev = [Float64Array.from(x), Float64Array.from(y)]; }
  t++;
};
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const X = out.x, Y = out.y, spread = [...Array(K).keys()].map((k) => { let mx = 0, my = 0, n = 0; for (let i = 0; i < N; i++) if (kind[i] === k) { mx += X[i]; my += Y[i]; n++; } mx /= n; my /= n; let s = 0; for (let i = 0; i < N; i++) if (kind[i] === k) s += Math.hypot(X[i] - mx, Y[i] - my); return +(s / n).toFixed(3); });
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 0.06) { nb[i].push(j); nb[j].push(i); }
let mix = 0, cnt = 0; for (let i = 0; i < N; i++) if (nb[i].length) { mix += nb[i].filter((j) => kind[j] !== kind[i]).length / nb[i].length; cnt++; }
const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 10) pieces++; }
const knots = (() => { const seen = new Uint8Array(N), out = []; for (let i = 0; i < N; i++) { if (seen[i]) continue; const q = [i], m = []; seen[i] = 1; while (q.length) { const a = q.pop(); m.push(a); for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (m.length >= 10) out.push([m.reduce((s, j) => s + X[j], 0) / m.length, m.length]); } return out.sort((a, b) => a[0] - b[0]); })();
const gaps = knots.slice(1).map((k, i) => +(k[0] - knots[i][0]).toFixed(3));
const res = { knots: knots.map((k) => [+k[0].toFixed(3), k[1]]), gaps, arm: ARM, seed, kinds: K, kind: Array.from(kind), fibers: out.bonds ? out.bonds.size : 0, spread, mixing: +(mix / cnt).toFixed(3), pieces, speedLate: speed.slice(-5) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · knots ${knots.length} (sizes ${knots.map((k) => k[1]).join(' ')}) · gaps between knots ${gaps.join(' ')} · fibers ${res.fibers} · spread by class ${spread.join(' / ')} · mixing ${res.mixing} · pieces ${pieces} · movement per 100 steps, last 500: ${res.speedLate.join(' ')}`);

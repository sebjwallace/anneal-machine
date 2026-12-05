// C436 · Tension: particle world plus fibers formed at once in the packed start (density and stiffness by kind pair); classes that pull together, push apart, or form a chain.
// No load: watch. See hypothesis.md. node sim.js <contract|expand|coupled|coupled-soft|chain|chain-fibers> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, K = gene.kinds, rng = makeRandom(43600001 + seed * 1000), lrng = makeRandom(43600501 + seed * 1000);
let kind = null, t = 0; const frames = [], speed = [];
const init = (x, y, k) => { kind = Uint8Array.from(k); const perm = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(lrng.next() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  // a packed hexagonal disc so fibers form between true neighbours at once; kinds placed at random
  const pts = []; const s = 0.037; for (let r = -15; r <= 15; r++) for (let c = -15; c <= 15; c++) { const px = (c + (r % 2) * 0.5) * s, py = r * s * 0.866; pts.push([px, py]); }
  pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); for (let i = 0; i < N; i++) { x[perm[i]] = pts[i][0]; y[perm[i]] = pts[i][1]; } };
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
const res = { arm: ARM, seed, kinds: K, kind: Array.from(kind), fibers: out.bonds ? out.bonds.size : 0, spread, mixing: +(mix / cnt).toFixed(3), pieces, speedLate: speed.slice(-5) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · fibers ${res.fibers} · spread by class ${spread.join(' / ')} · mixing ${res.mixing} · pieces ${pieces} · movement per 100 steps, last 500: ${res.speedLate.join(' ')}`);

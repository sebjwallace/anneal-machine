// C438 · Stronger push and three clumps: built on C437's sim (layout 'three': blue left third, grey middle, orange right). node sim.js <ring-0.25|ring-0.5|ring-1|ring-2|three-0.25|three-1> <seed>
// From C437 · Stretching a membrane: built on C436's sim; kinds laid out as clumps (side by side, or a core inside a ring). node sim.js <side|ring|ring-sparse|ring-still> <seed>
// From C436 · Tension: particle world plus fibers formed at once in the packed start (density and stiffness by kind pair); classes that pull together, push apart, or form a chain.
// No load: watch. See hypothesis.md. node sim.js <contract|expand|coupled|coupled-soft|chain|chain-fibers> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, K = gene.kinds, rng = makeRandom(43800001 + seed * 1000), lrng = makeRandom(43800501 + seed * 1000);
let kind = null, t = 0; const frames = [], speed = []; // kind is set from the layout in init (init fills the engine's own kind array)
const init = (x, y, k) => { kind = k;
  // a packed hexagonal disc so fibers form between true neighbours at once; kinds placed by layout
  const pts = []; const s = 0.037; for (let r = -15; r <= 15; r++) for (let c = -15; c <= 15; c++) { const px = (c + (r % 2) * 0.5) * s, py = r * s * 0.866; pts.push([px, py]); }
  pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); const P = pts.slice(0, N);
  if (gene.layout === 'three') { const o = [...P].sort((a, b) => a[0] - b[0]); o.forEach((p, i) => { const g = i < N / 3 ? 1 : i < 2 * N / 3 ? 2 : 0; x[i] = p[0] + (g === 1 ? -0.004 : g === 0 ? 0.004 : 0); y[i] = p[1]; k[i] = g; }); }
  else if (gene.layout === 'ring') P.forEach((p, i) => { x[i] = p[0]; y[i] = p[1]; k[i] = i < 160 ? 1 : 0; }); // inner 160 blue, outer orange
  else { const o = [...P].sort((a, b) => a[0] - b[0]); o.forEach((p, i) => { x[i] = p[0] + (i < N / 2 ? -0.004 : 0.004); y[i] = p[1]; k[i] = i < N / 2 ? 1 : 0; }); } // left half blue, right half orange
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
let st = 0, sn = 0; if (out.bonds) for (const [key, rest] of out.bonds) { const i = Math.floor(key / N), j = key - i * N; if (kind[i] === 0 && kind[j] === 0) { st += Math.hypot(X[j] - X[i], Y[j] - Y[i]) / rest; sn++; } }
const opieces = (() => { const seen = new Uint8Array(N); let c = 0; for (let i = 0; i < N; i++) { if (kind[i] !== 0 || seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (kind[b] === 0 && !seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 5) c++; } return c; })();
const res = { orangeStretch: +(st / Math.max(1, sn)).toFixed(3), orangePieces: opieces, arm: ARM, seed, kinds: K, kind: Array.from(kind), fibers: out.bonds ? out.bonds.size : 0, spread, mixing: +(mix / cnt).toFixed(3), pieces, speedLate: speed.slice(-5) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · orange fibers stretched to ${res.orangeStretch} of their length · orange pieces ${opieces} · fibers ${res.fibers} · spread by class ${spread.join(' / ')} · mixing ${res.mixing} · pieces ${pieces} · movement per 100 steps, last 500: ${res.speedLate.join(' ')}`);

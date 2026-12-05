// C430 · Bending: a 260-cell strip under C429's bond genes; settle, push the end sixths up and inwards (fold into a U), release. Frames include bonds.
// See hypothesis.md. node sim.js <liquid|elastic|plastic|soft> <seed> [p2] → out/<gene>-s<seed>.json, out/frames-<gene>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 400, PART2 = process.argv[4] === 'p2', BEND = PART2 ? 2500 : 1500, RELEASE = PART2 ? 2000 : 1500, UP = PART2 ? 0.03 : 0.01, IN = PART2 ? 0.015 : 0.006, LEN = PART2 ? 1.6 : 1.3, HGT = PART2 ? 0.12 : 0.18, EVERY = PART2 ? 5 : 10, TAG = PART2 ? `${process.argv[2]}-p2` : process.argv[2];
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, rng = makeRandom(43000001 + seed * 1000), lrng = makeRandom(43000501 + seed * 1000);
const init = (x, y) => { for (let i = 0; i < N; i++) { x[i] = (lrng.next() - 0.5) * LEN; y[i] = (lrng.next() - 0.5) * HGT; } };
let t = 0, end = null, D0 = null, D1 = null, P0 = null; const frames = [];
const ends = (x) => { let l = 0, r = 0, nl = 0, nr = 0; for (let i = 0; i < N; i++) if (end[i] < 0) { l += x[i]; nl++; } else if (end[i] > 0) { r += x[i]; nr++; } return r / nr - l / nl; };
const touching = (x, y) => { const P = new Set(); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < 0.049) P.add(i * N + j); return P; };
const external = (x, y, fx, fy, u, bonds) => {
  if (t === SETTLE) { const xs = [...x].sort((a, b) => a - b), lo = xs[Math.floor(N / 6)], hi = xs[Math.floor(5 * N / 6)]; end = Int8Array.from(x, (v) => (v < lo ? -1 : v > hi ? 1 : 0)); D0 = ends(x); P0 = touching(x, y); }
  if (t >= SETTLE && t < SETTLE + BEND) for (let i = 0; i < N; i++) if (end[i]) { fy[i] -= UP; fx[i] -= end[i] * IN; }
  if (t === SETTLE + BEND) D1 = ends(x);
  if (t % EVERY === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), end ? end[i] : 0]), bonds ? [...bonds.keys()] : []]);
  t++;
};
gene.steps = SETTLE + BEND + RELEASE;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const P2 = touching(out.x, out.y); let kept = 0; for (const k of P0) if (P2.has(k)) kept++;
const nb = Array.from({ length: N }, () => []); for (const k of P2) { const i = Math.floor(k / N), j = k - i * N; nb[i].push(j); nb[j].push(i); } const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 10) pieces++; }
const res = { gene: ARM, seed, endsBent: +(D1 / D0).toFixed(3), endsReleased: +(ends(out.x) / D0).toFixed(3), neighboursKept: +(kept / P0.size).toFixed(3), pieces, bonds: out.bonds ? out.bonds.size : 0, formed: out.formed || 0, broken: out.broken || 0 };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${TAG}-s${seed}.json`), JSON.stringify(frames));
console.log(`${TAG} s${seed} · ends apart (start 1): bent ${res.endsBent}, released ${res.endsReleased} · neighbours kept ${res.neighboursKept} · pieces ${res.pieces} · bonds ${res.bonds} (formed ${res.formed}, broken ${res.broken})`);

// C435 · Fibers: the particle world (two kinds, identical type-blind cohesion, expressed by the engine) plus fibers with density by kind pair; settle, pull apart, release.
// See hypothesis.md. node sim.js <arm> <seed> → out/<arm>-s<seed>.json, out/frames-<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 600, PULLFOR = 800, RELEASE = 1500, PULL = 0.03;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, rng = makeRandom(43500001 + seed * 1000), lrng = makeRandom(43500501 + seed * 1000);
const init = (x, y) => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * lrng.next(), q = 0.42 * Math.sqrt(lrng.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } };
let t = 0, side = null, A0, A1, P1; const frames = [];
const aspect = (x, y) => { const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N; let sx = 0, sy = 0; for (let i = 0; i < N; i++) { sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return Math.sqrt(sx / sy); };
let kind = null;
const pieces = (x, y) => { const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < 0.049) { nb[i].push(j); nb[j].push(i); }
  const seen = new Uint8Array(N), out = []; for (let i = 0; i < N; i++) { if (seen[i]) continue; const q = [i], c = [0, 0]; seen[i] = 1; while (q.length) { const a = q.pop(); c[kind[a]]++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (c[0] + c[1] >= 10) out.push(c); } return out.sort((a, b) => b[0] + b[1] - a[0] - a[1]); };
const external = (x, y, fx, fy, u, fibers) => {
  if (t === SETTLE) { A0 = aspect(x, y); const xs = [...x].sort((a, b) => a - b), lo = xs[Math.floor(N / 4)], hi = xs[Math.floor(3 * N / 4)]; side = Int8Array.from(x, (v) => (v < lo ? -1 : v > hi ? 1 : 0)); }
  if (t >= SETTLE && t < SETTLE + PULLFOR) for (let i = 0; i < N; i++) fx[i] += side[i] * PULL;
  if (t === SETTLE + PULLFOR) { A1 = aspect(x, y); P1 = pieces(x, y); }
  if (t % 5 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), side ? side[i] : 0]), fibers ? [...fibers.keys()] : []]);
  t++;
};
gene.steps = SETTLE + PULLFOR + RELEASE;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init: (x, y, k) => { kind = k; init(x, y); } });
const A2 = aspect(out.x, out.y), P2 = pieces(out.x, out.y), fmt = (P) => P.map((c) => `${c[0]}o/${c[1]}b`).join(' ');
const res = { arm: ARM, seed, A0: +A0.toFixed(3), A1: +A1.toFixed(3), A2: +A2.toFixed(3), kept: +((A2 - A0) / (A1 - A0)).toFixed(3), piecesPulled: P1, piecesEnd: P2, fibers: out.bonds.size, kind: Array.from(kind) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · fibers ${res.fibers} · aspect ${res.A0} → pulled ${res.A1} → released ${res.A2} · kept ${res.kept} · pieces when pulled: ${P1.length} [${fmt(P1)}] · at end: ${P2.length} [${fmt(P2)}]`);

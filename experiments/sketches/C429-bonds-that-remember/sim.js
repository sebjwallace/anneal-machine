// C429 · Bonds that remember: one-kind engine tissue with or without the engine's bonds section (C429); settle, pull the left and right quarters apart, release.
// See hypothesis.md. node sim.js <liquid|elastic|plastic|soft> <seed> [pull] → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), PULL = Number(process.argv[4] || 0.03), SETTLE = 600, PULLFOR = 800, RELEASE = 2000;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, TOUCH = 0.049, rng = makeRandom(42900001 + seed * 1000), lrng = makeRandom(42900501 + seed * 1000);
const init = (x, y) => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * lrng.next(), q = 0.6 * Math.sqrt(lrng.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } };
const aspect = (x, y) => { const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N; let sx = 0, sy = 0; for (let i = 0; i < N; i++) { sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return Math.sqrt(sx / sy); };
const touching = (x, y) => { const P = new Set(); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < TOUCH) P.add(i * N + j); return P; };
const pieces = (x, y) => { const nb = Array.from({ length: N }, () => []); for (const k of touching(x, y)) { const i = Math.floor(k / N), j = k - i * N; nb[i].push(j); nb[j].push(i); } const seen = new Uint8Array(N); let c = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 20) c++; } return c; };
let t = 0, side = null, A0, A1, P0; const frames = [];
const external = (x, y, fx, fy) => {
  if (t === SETTLE) { A0 = aspect(x, y); P0 = touching(x, y); const xs = [...x].sort((a, b) => a - b), lo = xs[Math.floor(N / 4)], hi = xs[Math.floor(3 * N / 4)]; side = Int8Array.from(x, (v) => (v < lo ? -1 : v > hi ? 1 : 0)); }
  if (t >= SETTLE && t < SETTLE + PULLFOR) for (let i = 0; i < N; i++) fx[i] += side[i] * PULL;
  if (t === SETTLE + PULLFOR) A1 = aspect(x, y);
  if (t % 20 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), side ? side[i] : 0])]);
  t++;
};
gene.steps = SETTLE + PULLFOR + RELEASE;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const A2 = aspect(out.x, out.y), P2 = touching(out.x, out.y); let kept = 0; for (const k of P0) if (P2.has(k)) kept++;
const res = { arm: ARM, seed, pull: PULL, A0: +A0.toFixed(3), A1: +A1.toFixed(3), A2: +A2.toFixed(3), stretch: +(A1 - A0).toFixed(3), kept: +((A2 - A0) / (A1 - A0)).toFixed(3), neighboursKept: +(kept / P0.size).toFixed(3), bonds: out.bonds ? out.bonds.size : 0, formed: out.formed || 0, broken: out.broken || 0, pieces: pieces(out.x, out.y), pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · pull ${PULL} · aspect ${res.A0} → pulled ${res.A1} → released ${res.A2} · stretch ${res.stretch} · kept ${res.kept} · neighbours kept ${res.neighboursKept} · bonds ${res.bonds} (formed ${res.formed}, broken ${res.broken}) · pieces ${res.pieces}`);

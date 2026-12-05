// C431 · Curling from inside: a 260-cell strip with never-breaking bonds (C430's elastic gene); cells on one side (or all) contract, shortening their bonds' rest lengths,
// steadily or when a pulse passes. The hook rewrites rest lengths in the engine's bond map. See hypothesis.md. node sim.js <steady|pulsed-one|pulsed-both> <seed> [curl|swell]
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), GENE = process.argv[4] || 'curl', TAG = GENE === 'curl' ? ARM : `${ARM}-${GENE}`, SETTLE = 400, RUN = 3000;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${GENE}.json`))), C = gene.contract;
const N = gene.count, rng = makeRandom(43100001 + seed * 1000), lrng = makeRandom(43100501 + seed * 1000);
const init = (x, y) => { for (let i = 0; i < N; i++) { x[i] = (lrng.next() - 0.5) * 1.6; y[i] = (lrng.next() - 0.5) * 0.12; } };
let t = 0, can = null, pacers = [], st = new Uint8Array(N), nb = []; const act = new Float64Array(N), base = new Map(), frames = [], curve = [];
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
// curvature: order cells along the strip by nearest-neighbour walk is fragile; instead track the mean direction of the two end groups (left and right tenths by index chosen at settle)
let L = null, R = null, Lm = null, Rm = null;
const dir = (x, y, A, B) => { let ax = 0, ay = 0, bx = 0, by = 0; for (const i of A) { ax += x[i]; ay += y[i]; } for (const i of B) { bx += x[i]; by += y[i]; } return Math.atan2(by / B.length - ay / A.length, bx / B.length - ax / A.length); };
const external = (x, y, fx, fy, u, bonds) => {
  if (t % 5 === 0) rebuild(x, y);
  for (const [k, r] of bonds) if (!base.has(k)) base.set(k, r); // a bond's own rest length, remembered when first seen
  const k = t - SETTLE;
  if (k === 0) { const ys = [...y].sort((a, b) => a - b), my = ys[Math.floor(N / 2)], xs = [...x].sort((a, b) => a - b);
    can = Uint8Array.from(y, (v) => (ARM === 'pulsed-both' ? 1 : (C.side === 'top' ? v < my : v > my) ? 1 : 0)); // top of the picture = smaller y
    pacers = [...Array(N).keys()].filter((i) => x[i] < xs[8]);
    const q = (lo, hi) => [...Array(N).keys()].filter((i) => x[i] >= xs[Math.floor(lo * N)] && x[i] < xs[Math.min(N - 1, Math.floor(hi * N))]);
    L = q(0, 0.1); Lm = q(0.1, 0.2); R = q(0.9, 1); Rm = q(0.8, 0.9); }
  if (k >= 0) {
    if (ARM === 'steady') { const a = Math.min(1, k / C.rampFor); for (let i = 0; i < N; i++) act[i] = can[i] ? a : 0; }
    else { const next = new Uint8Array(N);
      for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < C.rest + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
      if (k % C.pulsePeriod === 0) for (const i of pacers) if (next[i] === 0) next[i] = 1;
      for (let i = 0; i < N; i++) act[i] = next[i] === 1 && can[i] ? 1 : Math.max(0, act[i] - 1 / C.holdFor);
      st = next; }
    for (const [key] of bonds) { const i = Math.floor(key / N), j = key - i * N; bonds.set(key, base.get(key) * (1 - C.amount * (act[i] + act[j]) / 2)); }
    if (k % 50 === 0) { let d = dir(x, y, Rm, R) - dir(x, y, L, Lm); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; curve.push(+(d * 180 / Math.PI).toFixed(1)); } }
  if (t % 5 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), Math.round(act[i] * 9), can ? can[i] : 0, st[i] === 1 ? 1 : 0]), [...bonds.keys()]]);
  t++;
};
gene.steps = SETTLE + RUN;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
rebuild(out.x, out.y); const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (n >= 10) pieces++; }
const res = { arm: ARM, seed, pieces, bonds: out.bonds.size, turnDegrees: curve };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${TAG}-s${seed}.json`), JSON.stringify(frames));
console.log(`${TAG} s${seed} · pieces ${pieces} · bonds ${res.bonds} · turn between the ends (degrees, every 50 steps): ${curve.join(' ')}`);

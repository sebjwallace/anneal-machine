// C418 · Birth and death: one-kind tissue (a catalogue gene) expressed by the engine; through the per-step hook, waves run on living cells, cells divide (with room, after
// 4 waves) and die (after a lifespan in waves); unborn and dead cells are parked far away. See hypothesis.md. node sim.js <none|life12|life6|random> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SIDE = 8, CX = 2, CY = 2, N0 = 300, SETTLE = 200;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/birth-and-death.json')));
gene.signal.deathAfterWaves = { none: null, life12: 12, life6: 6, random: null }[ARM];
const N = gene.count, sg = gene.signal, RS = gene.personal.radius, rng = makeRandom(41800001 + seed * 1000), lrng = makeRandom(41800501 + seed * 1000 + ['none', 'life12', 'life6', 'random'].indexOf(ARM) * 10);
const parkX = (i) => 4.5 + (i % 41) * 0.08, parkY = (i) => 0.2 + Math.floor(i / 41) * 0.08; // park spots, beyond any force's reach of each other
const alive = new Uint8Array(N), wavesSinceDiv = new Uint16Array(N), wavesSinceBirth = new Uint16Array(N); let st = new Uint8Array(N), nb = [], t = 0;
const init = (x, y) => { for (let i = 0; i < N; i++) { if (i < N0) { const a = 2 * Math.PI * lrng.next(), q = 0.33 * Math.sqrt(lrng.next()); x[i] = CX + q * Math.cos(a); y[i] = CY + q * Math.sin(a); alive[i] = 1; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) if (alive[i]) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { if (!alive[i]) continue; const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const track = [], frames = []; let livingPeak = N0;
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  for (let i = 0; i < N; i++) if (!alive[i]) { x[i] = parkX(i); y[i] = parkY(i); fx[i] = 0; fy[i] = 0; } // parked cells held in place
  if (t >= SETTLE) {
    const next = new Uint8Array(N), passed = [];
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[0] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    if (lrng.next() < 1 / sg.startEvery) { const L = [...Array(N).keys()].filter((i) => alive[i] && next[i] === 0); if (L.length) next[L[Math.floor(lrng.next() * L.length)]] = 1; }
    for (let i = 0; i < N; i++) if (next[i] === 1) passed.push(i);
    const free = []; for (let i = N - 1; i >= 0; i--) if (!alive[i]) free.push(i);
    for (const i of passed) { wavesSinceDiv[i]++; wavesSinceBirth[i]++;
      const dies = sg.deathAfterWaves ? wavesSinceBirth[i] >= sg.deathAfterWaves : ARM === 'random' ? lrng.next() < 1 / 12 : false;
      if (dies) { alive[i] = 0; next[i] = 0; continue; }
      if (wavesSinceDiv[i] >= sg.birthAfterWaves && nb[i].filter((j) => alive[j]).length < sg.room && free.length) { wavesSinceDiv[i] = 0; const j = free.pop(), a = 2 * Math.PI * lrng.next();
        x[j] = x[i] + 0.5 * RS * Math.cos(a); y[j] = y[i] + 0.5 * RS * Math.sin(a); alive[j] = 1; wavesSinceDiv[j] = 0; wavesSinceBirth[j] = 0; next[j] = 2; } }
    st = next;
    const k = t - SETTLE, living = alive.reduce((a, b) => a + b, 0); livingPeak = Math.max(livingPeak, living);
    if (k % 250 === 0) track.push([k, living]);
    if (k % 10 === 0) frames.push([k, [...Array(N).keys()].filter((i) => alive[i]).map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, wavesSinceBirth[i]])]);
  }
  t++;
};
gene.steps = SETTLE + 5000;
const out = express(gene, { kind: 'box', side: SIDE }, rng, { external, noSettle: true, init });
// readings on living cells
const L = [...Array(N).keys()].filter((i) => alive[i]), n = L.length;
let ring = null, pieces = 0, rmax = 0;
if (n >= 10) { const mx = L.reduce((a, i) => a + out.x[i], 0) / n, my = L.reduce((a, i) => a + out.y[i], 0) / n, r = L.map((i) => Math.hypot(out.x[i] - mx, out.y[i] - my)).sort((a, b) => a - b); rmax = r[Math.floor(0.98 * n)];
  const inner = r.filter((v) => v < rmax / 2).length; ring = +(1 - (inner / (Math.PI * (rmax / 2) ** 2)) / (n / (Math.PI * rmax * rmax))).toFixed(3);
  rebuild(out.x, out.y); const seen = new Uint8Array(N); for (const i of L) { if (seen[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (c >= 5) pieces++; } }
const res = { arm: ARM, seed, living: n, livingPeak, ringIndex: ring, pieces, radius: +rmax.toFixed(3), track, pos: L.map((i) => [+out.x[i].toFixed(4), +out.y[i].toFixed(4), wavesSinceBirth[i]]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · living ${n} (peak ${livingPeak}) · ring index ${ring} · pieces ${pieces} · radius ${res.radius} · track ${track.map((q) => q[1]).join(' ')}`);

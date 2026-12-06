// C469 · Letting go: one class (type 0, sticky) with C463's charge. A cell lets go (becomes type 1: attracts nothing, keeps personal space, and leaves the
// charge network: no firing, no relaying, not counted as a neighbour) when the arm's condition is met:
//   collision: driven to fire from opposite sides (Part 2: at firing, the landed kicks of the last `window` steps cancel: |sum| < cancel × count, count ≥ 2) `collisions` times
//   heartbeat: fired on its own `ownFirings` times
//   random:    a random sticky cell, at an even rate, as many in all as RANDOM_TOTAL (from the collision arm's run of the same shape and seed)
//   none:      nothing lets go
// node sim.js <collision|heartbeat|random|none> <strip|disc> <seed>   (env RANDOM_TOTAL for the random arm)
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SHAPE = process.argv[3], SEED = Number(process.argv[4] || 1), NAME = `${ARM}-${SHAPE}`;
if (!['collision', 'heartbeat', 'random', 'none'].includes(ARM) || !['strip', 'disc'].includes(SHAPE)) throw new Error('usage: sim.js <collision|heartbeat|random|none> <strip|disc> <seed>');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/sticky-and-loose.json'))), C = gene.charge, LG = gene.letGo;
const N = SHAPE === 'strip' ? 360 : 300, SETTLE = 300, RUN = 20000, KICK = 0.3; gene.count = N; gene.steps = SETTLE + RUN;
const RANDOM_TOTAL = Number(process.env.RANDOM_TOTAL || 0); if (ARM === 'random' && !RANDOM_TOTAL) throw new Error('random arm needs RANDOM_TOTAL');
const rng = makeRandom(46900001 + SEED * 1000);
const v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), collisions = new Uint8Array(N), own = new Uint8Array(N), wentAt = new Int32Array(N).fill(-1);
const hist = Array.from({ length: N }, () => []); // recent kicks: [step, unit x, unit y] pointing from the firing cell to this cell
let kind = null, nb = [], t = 0, collisionEvents = 0; const frames = [], track = [], collisionMap = [];
const init = (x, y, k) => { const s = 0.037; let pts = [];
  if (SHAPE === 'strip') { for (let r = 0; r < 6; r++) for (let c = 0; c < 60; c++) pts.push([(c + (r % 2) * 0.5 - 29.5) * s, (r - 2.5) * s * 0.866]); }
  else { for (let r = -15; r <= 15; r++) for (let c = -15; c <= 15; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N); }
  for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; k[i] = 0; }
  kind = k; };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (kind[i]) continue; for (let j = i + 1; j < N; j++) if (!kind[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } } };
const letGo = (i, k) => { kind[i] = 1; wentAt[i] = k; v[i] = 0; for (const j of nb[i]) nb[j] = nb[j].filter((q) => q !== i); nb[i] = []; };
const pieces = () => { const seen = new Uint8Array(N), out = []; for (let i = 0; i < N; i++) { if (seen[i] || kind[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } out.push(c); } return out.sort((a, b) => b - a); };
const external = (x, y) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [], gone = [];
    for (let i = 0; i < N; i++) { if (kind[i]) continue; kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gain - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; if (kicked[i] > 5) { own[i]++; if (ARM === 'heartbeat' && own[i] >= LG.ownFirings) gone.push(i); } }
    // Part 2: the test is made when a cell fires, on the kicks that landed (cell not resting) in the last `window` steps: the kicks that drove it
    for (const i of fire) { const h = hist[i].filter((q) => k - q[0] < LG.window); hist[i] = []; if (h.length < 2) continue; let sx = 0, sy = 0; for (const q of h) { sx += q[1]; sy += q[2]; }
      if (Math.hypot(sx, sy) < LG.cancel * h.length) { collisionEvents++; collisions[i]++; collisionMap.push([k, Math.round(x[i] * 1e4), Math.round(y[i] * 1e4)]); if (ARM === 'collision' && collisions[i] >= LG.collisions) gone.push(i); } }
    for (const i of fire) for (const j of nb[i]) { if (rest[j] === 0) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy) || 1; hist[j].push([k, dx / d, dy / d]); v[j] += KICK; kicked[j] = 0; } }
    if (ARM === 'random') { const due = Math.floor(RANDOM_TOTAL * (k + 1) / RUN) - Math.floor(RANDOM_TOTAL * k / RUN); for (let q = 0; q < due; q++) { const L = []; for (let i = 0; i < N; i++) if (!kind[i]) L.push(i); if (L.length) gone.push(L[Math.floor(rng.next() * L.length)]); } }
    for (const i of new Set(gone)) if (!kind[i]) letGo(i, k);
    if (k % 500 === 499) { const P = pieces(); let pace = 0; for (let i = 0; i < N; i++) if (!kind[i] && kicked[i] > 5 && rest[i] > 0) pace++; track.push({ step: k + 1, letGo: [...kind].filter((q) => q).length, collisionEvents, pieces: P.filter((c) => c >= 10).length, pieceSizes: P.filter((c) => c >= 10) }); }
    if (k % 20 === 0) frames.push([k, Array.from(x, (vx, i) => [Math.round(vx * 1e4), Math.round(y[i] * 1e4), kind[i], kind[i] ? 0 : Math.round(Math.min(1, v[i]) * 100), !kind[i] && kicked[i] > 5 && rest[i] === C.rest ? 1 : 0, collisions[i]])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(46900501 + SEED * 1000), { external, noSettle: true, init });
const res = { arm: ARM, shape: SHAPE, seed: SEED, track, wentAt: Array.from(wentAt), collisions: Array.from(collisions), collisionMap };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${NAME}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${NAME}-s${SEED}.json`), JSON.stringify(frames));
const T = track[track.length - 1];
console.log(`${NAME} s${SEED} · let go ${T.letGo} · collision events ${collisionEvents} · pieces (10+ cells) ${T.pieces}: ${T.pieceSizes.join(' ')}`);
for (const q of track.filter((_, i) => i % 8 === 7)) console.log(`   to step ${q.step}: let go ${q.letGo}, collision events ${q.collisionEvents}, pieces ${q.pieces}: ${q.pieceSizes.join(' ')}`);

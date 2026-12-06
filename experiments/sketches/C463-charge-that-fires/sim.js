// C463 · Charge that fires: each cell holds a charge that rises on its own, drains through each touching cell, and fires at a threshold (reset, rest, kick to neighbours).
// Firing can act on the body: an extra equal-and-opposite pull or push between a firing cell and its touching cells for a few steps. node sim.js <shape: disc|strip> <effect: none|pull|push> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const SHAPE = process.argv[2], EFFECT = process.argv[3], SEED = Number(process.argv[4] || 1), ARM = `${SHAPE}-${EFFECT}`;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/tissue-${SHAPE}.json`))), C = gene.charge, N = gene.count;
const SETTLE = 300, RUN = 8000, ACT_FOR = 15, F0 = Number(process.env.EFFECT_FORCE || 0.05), FORCE = EFFECT === 'pull' ? F0 : EFFECT === 'push' ? -F0 : 0; // Part 2: EFFECT_FORCE=0.2
gene.steps = SETTLE + RUN;
const jr = makeRandom(46300001 + SEED * 1000);
const v = new Float64Array(N), rest = new Uint16Array(N), act = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), selfCount = new Uint32Array(N), fireCount = new Uint32Array(N);
let nb = [], t = 0; const frames = [], track = []; let winFire = 0, winSelf = new Set(), nbAtSelf = [];
const init = (x, y, k) => { const s = 0.037; let pts = [];
  if (SHAPE === 'strip') { for (let r = 0; r < 6; r++) for (let c = 0; c < 44; c++) pts.push([(c + (r % 2) * 0.5 - 21.5) * s, (r - 2.5) * s * 0.866]); }
  else { for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N); }
  for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (jr.next() - 0.5) * 0.004; y[i] = pts[i][1] + (jr.next() - 0.5) * 0.004; k[i] = 0; } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
let snapA = null;
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gain - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; act[i] = ACT_FOR; fireCount[i]++; winFire++; if (kicked[i] > 5) { selfCount[i]++; winSelf.add(i); nbAtSelf.push(nb[i].length); } }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { v[j] += C.kick; kicked[j] = 0; }
    if (FORCE) for (let i = 0; i < N; i++) if (act[i] > 0) { for (const j of nb[i]) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { const f = FORCE / d; fx[i] += f * dx; fy[i] += f * dy; fx[j] -= f * dx; fy[j] -= f * dy; } } }
    for (let i = 0; i < N; i++) if (act[i] > 0) act[i]--; // the firing window counts down whether or not firing acts on the body (Part 1's none arms never counted down: their video flash was wrong; their dynamics were not affected)
    if (k === 1000) snapA = [Float64Array.from(x), Float64Array.from(y)];
    if (k % 500 === 499) { track.push({ step: k + 1, firings: winFire, selfFirers: winSelf.size, neighboursOfSelfFirers: nbAtSelf.length ? +(nbAtSelf.reduce((a, b) => a + b, 0) / nbAtSelf.length).toFixed(2) : null, pieces: pieces(x, y), shape: shape(x, y) }); winFire = 0; winSelf = new Set(); nbAtSelf = []; }
    if (k % 10 === 0) frames.push([k, Array.from(x, (vx, i) => [Math.round(vx * 1e4), Math.round(y[i] * 1e4), Math.round(Math.min(v[i], 1.5) * 100), act[i] > ACT_FOR - 3 ? 1 : 0])]);
  }
  t++;
};
const pieces = (x, y) => { const seen = new Uint8Array(N); let n = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (c >= 10) n++; } return n; };
const shape = (x, y) => { let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } mx /= N; my /= N; let sxx = 0, syy = 0, n6 = 0; for (let i = 0; i < N; i++) { sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; n6 += nb[i].length; } return { wOverH: +Math.sqrt(sxx / syy).toFixed(2), size: +Math.sqrt((sxx + syy) / N).toFixed(3), neighbours: +(n6 / N).toFixed(2) }; };
const out = express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(46300501 + SEED * 1000), { external, noSettle: true, init: (x, y, k) => init(x, y, k) });
// neighbour turnover from step 1,000 of the charge run to the end
let n0 = 0, lost = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(snapA[0][j] - snapA[0][i], snapA[1][j] - snapA[1][i]) < 0.05) { n0++; if (Math.hypot(out.x[j] - out.x[i], out.y[j] - out.y[i]) > 0.065) lost++; }
const res = { arm: ARM, seed: SEED, track, turnover: +(lost / n0).toFixed(3), selfCount: Array.from(selfCount), fireCount: Array.from(fireCount), selfFirersEver: [...selfCount].filter((c) => c > 0).length };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
const T = (i) => track[i]; console.log(`${ARM} s${SEED} · cells that ever fired on their own ${res.selfFirersEver} · neighbour turnover ${res.turnover}`);
for (const i of [0, 3, 7, 11, 15]) if (track[i]) console.log(`   to step ${T(i).step}: firings ${T(i).firings}, on their own ${T(i).selfFirers} cells (neighbours ${T(i).neighboursOfSelfFirers}), pieces ${T(i).pieces}, shape ${JSON.stringify(T(i).shape)}`);

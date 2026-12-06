// C476 · Domains of rhythm: a broad tissue (disc of 600, one class, C462 cohesion) with C463's charge; gain GAIN (±gainSpread per cell, fixed), kick KICK (env).
// Each firing carries a source: a cell firing on its own starts its own (its index); a cell fired by kicks takes the source of the last cell that kicked it.
// A cell's domain in a window = the source it fired for most often. node sim.js <seed>   (env GAIN, KICK)
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const LEAK_FLAT = Number(process.env.LEAK_FLAT || 0), SEED = Number(process.argv[2] || 1), GAIN = Number(process.env.GAIN || 0.013), KICK = Number(process.env.KICK || 0.12), NAME = `g${GAIN}-k${KICK}${LEAK_FLAT ? '-flat' : ''}${process.env.SPREAD ? '-spread' + process.env.SPREAD : ''}-s${SEED}`;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/one-class.json'))), C = gene.charge, D = gene.domains;
const N = 600, SETTLE = 300, RUN = Number(process.env.RUN || 20000); gene.count = N; gene.steps = SETTLE + RUN;
const rng = makeRandom(47600001 + SEED * 1000);
const SPREAD = Number(process.env.SPREAD || D.gainSpread), gain = Float64Array.from({ length: N }, () => GAIN * (1 + SPREAD * (2 * rng.next() - 1)));
const v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), lastKicker = new Int32Array(N).fill(-1), src = new Int32Array(N).fill(-1);
let nb = [], t = 0, counts = Array.from({ length: N }, () => new Map()), prevDomain = null; const frames = [], track = [];
const init = (x, y, k) => { const s = 0.037; let pts = []; for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; k[i] = 0; } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
const external = (x, y) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    // Part 2: env LEAK_FLAT replaces the drain through touching cells with a flat leak, the same for every cell
    const fire = []; let ownN = 0; const ownSet = new Set();
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += gain[i] - (LEAK_FLAT ? LEAK_FLAT : C.lossPerNeighbour * nb[i].length) * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; if (kicked[i] > 5 || lastKicker[i] < 0) { src[i] = i; ownN++; } else src[i] = src[lastKicker[i]]; const m = counts[i]; m.set(src[i], (m.get(src[i]) || 0) + 1); }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { v[j] += KICK; kicked[j] = 0; lastKicker[j] = i; }
    if (k % D.window === D.window - 1) {
      const dom = new Int32Array(N).fill(-1); for (let i = 0; i < N; i++) { let best = -1, bc = 0; for (const [s, c] of counts[i]) if (c > bc) { bc = c; best = s; } dom[i] = best; }
      const sizes = new Map(); for (let i = 0; i < N; i++) sizes.set(dom[i], (sizes.get(dom[i]) || 0) + 1);
      const big = [...sizes.entries()].filter(([s, c]) => s >= 0 && c >= D.minDomain).sort((a, b) => b[1] - a[1]);
      let seam = 0; for (let i = 0; i < N; i++) if (nb[i].some((j) => dom[j] !== dom[i])) seam++;
      let same = null; if (prevDomain) { same = 0; for (let i = 0; i < N; i++) if (dom[i] === prevDomain[i]) same++; same = +(same / N).toFixed(2); }
      let inner = 0; for (const [s] of big) if (Math.hypot(x[s], y[s]) < 0.8 * Math.max(...Array.from(x, (q, i) => Math.hypot(q, y[i])))) inner++;
      track.push({ step: k + 1, domains: big.length, sizes: big.map((q) => q[1]), sourcesInside: inner, unfired: sizes.get(-1) || 0, seamCells: seam, sameAsBefore: same });
      frames.push([k, Array.from(x, (q, i) => [Math.round(q * 1e4), Math.round(y[i] * 1e4), dom[i]])]);
      prevDomain = dom; counts = Array.from({ length: N }, () => new Map());
    }
    if (k % 20 === 0) frames.push([k, Array.from(x, (q, i) => [Math.round(q * 1e4), Math.round(y[i] * 1e4), src[i], Math.round(Math.min(1, v[i]) * 100), rest[i] === C.rest ? (kicked[i] > 5 ? 2 : 1) : 0])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(47600501 + SEED * 1000), { external, noSettle: true, init });
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${NAME}.json`), JSON.stringify({ gain: GAIN, kick: KICK, seed: SEED, track })); fs.writeFileSync(path.join(__dirname, 'out', `frames-${NAME}.json`), JSON.stringify(frames));
console.log(`gain ${GAIN} kick ${KICK} s${SEED}`); for (const T of track) console.log(`   to step ${T.step}: domains ${T.domains} (sizes ${T.sizes.join(' ')}), sources inside ${T.sourcesInside}, unfired ${T.unfired}, seam cells ${T.seamCells}, same as before ${T.sameAsBefore}`);

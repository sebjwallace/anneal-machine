// C477 · Outlined units: C476 Part 2's tissue (disc of 600, flat leak, every cell can beat) where cells that are among the last their wave reaches (Part 2; Part 1 used C469's opposite-sides test)
// become border cells (type 1) by a slow average; the arm sets type 1's pull (pairs [0-0, 0-1, 1-1], C462's triangle 0.035 to 0.07). Domains tracked as C476.
// node sim.js <mark|loosen|let-go|tighten> <seed>   (env SPREAD, default 0.02)
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/two-types.json'))), C = gene.charge, D = gene.domains, BD = gene.border, A = gene.arms[ARM];
if (!A) throw new Error('arm: ' + Object.keys(gene.arms).join(' | '));
const SPREAD = Number(process.env.SPREAD || 0.02), GAIN = 0.013, LEAK = 0.012, KICK = 0.12, NAME = `${ARM}-spread${SPREAD}-s${SEED}`;
const N = 600, SETTLE = 300, RUN = 20000; gene.count = N; gene.steps = SETTLE + RUN; gene.kinds = 2;
gene.pairs = [[0, 0, A[0]], [0, 1, A[1]], [1, 1, A[2]]].map(([a, b, s]) => ({ of: [a, b], terms: s > 0 ? [{ shape: 'tri', a: s, lo: 0.035, hi: 0.07 }] : [] }));
const rng = makeRandom(47700001 + SEED * 1000);
const gain = Float64Array.from({ length: N }, () => GAIN * (1 + SPREAD * (2 * rng.next() - 1)));
const v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), lastKicker = new Int32Array(N).fill(-1), src = new Int32Array(N).fill(-1), share = new Float64Array(N);
const hist = Array.from({ length: N }, () => []);
let kind = null, nb = [], t = 0, counts = Array.from({ length: N }, () => new Map()); const frames = [], track = [];
const init = (x, y, k) => { const s = 0.037; let pts = []; for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; k[i] = 0; } kind = k; };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
const pieces = () => { const seen = new Uint8Array(N), out = []; for (let i = 0; i < N; i++) { if (seen[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } out.push(c); } return out.sort((a, b) => b - a); };
const external = (x, y) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += gain[i] - LEAK * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; src[i] = kicked[i] > 5 || lastKicker[i] < 0 ? i : src[lastKicker[i]]; const m = counts[i]; m.set(src[i], (m.get(src[i]) || 0) + 1); }
    for (const i of fire) {
      // Part 2: a border firing = when the cell fires, at least BD.restingShare of its touching cells have already fired, this step or earlier (are resting): it is among the last its wave reaches
      // (checked after every cell firing this step has been set resting, so the order of the list doesn't matter)
      hist[i] = []; let opp = 0; if (nb[i].length) { let r = 0; for (const j of nb[i]) if (rest[j] > 0) r++; if (r / nb[i].length >= BD.restingShare) opp = 1; }
      share[i] += (opp - share[i]) * 40 / BD.memory; // a firing every ~40 to 80 steps: memory in steps / 40 firings
      if (kind[i] === 0 && share[i] > BD.up) kind[i] = 1; else if (kind[i] === 1 && share[i] < BD.down) kind[i] = 0;
    }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy) || 1; hist[j].push([k, dx / d, dy / d]); v[j] += KICK; kicked[j] = 0; lastKicker[j] = i; }
    if (k % D.window === D.window - 1) {
      const dom = new Int32Array(N).fill(-1); for (let i = 0; i < N; i++) { let best = -1, bc = 0; for (const [s, c] of counts[i]) if (c > bc) { bc = c; best = s; } dom[i] = best; }
      const sizes = new Map(); for (let i = 0; i < N; i++) sizes.set(dom[i], (sizes.get(dom[i]) || 0) + 1);
      let seam = 0, t1 = 0, t1OnSeam = 0; const onSeam = (i) => nb[i].some((j) => dom[j] !== dom[i]); for (let i = 0; i < N; i++) { const s = onSeam(i); if (s) seam++; if (kind[i]) { t1++; if (s || nb[i].some((j) => onSeam(j))) t1OnSeam++; } }
      const P = pieces();
      track.push({ step: k + 1, domains: [...sizes.values()].filter((c) => c >= D.minDomain).length, seamCells: seam, type1: t1, type1NearSeam: t1 ? +(t1OnSeam / t1).toFixed(2) : null, pieces: P.filter((c) => c >= 10).length, pieceSizes: P.filter((c) => c >= 10) });
      counts = Array.from({ length: N }, () => new Map());
    }
    if (k % 40 === 0) frames.push([k, Array.from(x, (q, i) => [Math.round(q * 1e4), Math.round(y[i] * 1e4), kind[i], src[i], Math.round(Math.min(1, v[i]) * 100)])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(47700501 + SEED * 1000), { external, noSettle: true, init });
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${NAME}.json`), JSON.stringify({ arm: ARM, spread: SPREAD, seed: SEED, track, share: Array.from(share, (q) => +q.toFixed(3)), finalDomain: Array.from(src) })); fs.writeFileSync(path.join(__dirname, 'out', `frames-${NAME}.json`), JSON.stringify(frames));
console.log(NAME); for (const T of track.filter((_, q) => q % 2 === 1)) console.log(`   to step ${T.step}: domains ${T.domains}, type 1 ${T.type1} (near a seam ${T.type1NearSeam}), seam cells ${T.seamCells}, pieces ${T.pieces}: ${T.pieceSizes.slice(0, 14).join(' ')}${T.pieceSizes.length > 14 ? ' …' : ''}`);

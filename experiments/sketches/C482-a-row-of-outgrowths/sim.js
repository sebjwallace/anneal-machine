// C482 · A row of outgrowths? C481 on C375's 800-cell tissue, cap 1,400, with optional module forces (arm suffix -mod: C374's role program, x0.25, hard-edged triangles
// from one C375 spacing to its reaches, added to the cohesion). Was: C481 · Growth at each module's heartbeat. C375's 400-cell module tissue in the expression engine (kinds 0 core, 1 middle, 2 rim; all pairs cohesive);
// C480's charge per role and conduction; each own beat grows one cell at the end of its module's wave (a cell with room). See hypothesis.md.
// node sim.js <c0.25|c0.4|c1|random> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
if (!['c0.25', 'c0.25-mod', 'c1-mod', 'random-mod'].includes(ARM)) throw new Error('arm');
const MOD = ARM.endsWith('-mod'), BASE = ARM.replace('-mod', ''), RC = BASE === 'random' ? 0.25 : Number(BASE.slice(1));
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/module-growth.json'))), C = gene.charge, GR = gene.growth;
GR.cap = 1400; const T = JSON.parse(fs.readFileSync(path.join(__dirname, `tissue/s${SEED}.json`))), N0 = T.cells.length, N = GR.cap;
const SETTLE = 500, RUN = Number(process.env.RUN || 40000); gene.counts = [N, 0, 0]; gene.steps = SETTLE + RUN; // kinds are set by init
const rng = makeRandom(48200001 + SEED * 1000 + ['c0.25', 'c0.25-mod', 'c1-mod', 'random-mod'].indexOf(ARM) * 100);
const PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08, allowed = (x, y) => y < PARK_Y - 0.05;
// scale C375's snapshot so the median nearest-neighbour distance is 0.037
const P = T.cells; let cx0 = 0, cy0 = 0; for (const c of P) { cx0 += c[0]; cy0 += c[1]; } cx0 /= N0; cy0 /= N0;
const nn = P.map((p, i) => Math.min(...P.map((q, j) => (j === i ? 9 : Math.hypot(p[0] - q[0], p[1] - q[1]))))).sort((a, b) => a - b), FAC = 0.037 / nn[N0 >> 1];
if (MOD) { const SP = T.sp * FAC, Mx = [[1, 0.5, -0.5], [0.5, 0.6, 0.3], [-0.5, 0.3, 0.6]], RE = [[2.5, 2.5, 3], [2.5, 2.5, 2.5], [3, 2.5, 2.5]];
  for (let a = 0; a < 3; a++) for (let b = a; b < 3; b++) gene.pairs.push({ of: [a, b], terms: [{ shape: 'tri', a: Number(process.env.MODSCALE || 0.05) * Mx[a][b], lo: SP, hi: RE[a][b] * SP }] }); }
// modules as C375: core clusters (core within 1.5 sp, 3 or more); each cell's start module = nearest cluster centre
const core = [...Array(N0).keys()].filter((i) => P[i][2] === 0), lab = new Map(); let nc = 0;
for (const i of core) { if (lab.has(i)) continue; const q = [i]; lab.set(i, nc); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]) < 1.5 * T.sp) { lab.set(b, nc); q.push(b); } } nc++; }
const cl = Array.from({ length: nc }, (_, k) => core.filter((i) => lab.get(i) === k)).filter((m) => m.length >= 3), M = cl.length;
const cen = cl.map((m) => [m.reduce((t, i) => t + P[i][0], 0) / m.length, m.reduce((t, i) => t + P[i][1], 0) / m.length]);
const home = new Int32Array(N).fill(-1); for (let i = 0; i < N0; i++) { let b = -1, bd = Infinity; cen.forEach((c, k) => { const d = Math.hypot(c[0] - P[i][0], c[1] - P[i][1]); if (d < bd) { bd = d; b = k; } }); home[i] = b; }
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), lastKicker = new Int32Array(N).fill(-1), srcMod = new Int32Array(N).fill(-1), gain = new Float64Array(N), cond = new Float64Array(N), born = new Int32Array(N).fill(-1);
let kind = null, nbS = [], nbC = [], t = 0; const waveOrder = Array.from({ length: M }, () => []), births = new Uint32Array(M), birthLog = [], track = [], frames = []; let skips = 0, ownBeats = 0, ownPerMod = new Uint32Array(M);
const setCell = (i, k) => { kind[i] = k; gain[i] = gene.charge.gain[k] * (1 + C.gainSpread[k] * (2 * rng.next() - 1)); cond[i] = k === 2 ? RC : 1; };
const init = (x, y, k) => { kind = k; for (let i = 0; i < N; i++) { if (i < N0) { x[i] = (P[i][0] - cx0) * FAC; y[i] = (P[i][1] - cy0) * FAC; alive[i] = 1; born[i] = 0; setCell(i, P[i][2]); v[i] = rng.next() * 0.9; } else { x[i] = parkX(i); y[i] = parkY(i); k[i] = 0; } } };
const rebuild = (x, y) => { nbS = Array.from({ length: N }, () => []); nbC = Array.from({ length: N }, () => []); const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i);
  for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) { const i = L[a], j = L[b], d = Math.hypot(x[j] - x[i], y[j] - y[i]); if (d < C.reach) { nbS[i].push(j); nbS[j].push(i); if (d < C.contact) { nbC[i].push(j); nbC[j].push(i); } } } };
const hasRoom = (i) => nbC[i].length < GR.room;
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const divide = (i, x, y, k) => { let j = -1; for (let q = N0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return false;
  let ax = 0, ay = 0; for (const q of nbC[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; } let a = Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k; setCell(j, kind[i]); home[j] = home[i]; srcMod[j] = srcMod[i]; v[j] = 0; rest[j] = C.rest; kicked[j] = 0;
  nbC[j] = [i]; nbC[i].push(j); nbS[j] = [i]; nbS[i].push(j); return j; };
const measures = (x, y) => { const L = living(), n = L.length; let mx = 0, my = 0; for (const i of L) { mx += x[i]; my += y[i]; } mx /= n; my /= n;
  let sxx = 0, syy = 0, sxy = 0, s2 = 0, rmax = 0; for (const i of L) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; s2 += dx * dx + dy * dy; rmax = Math.max(rmax, Math.hypot(dx, dy)); }
  const tr = (sxx + syy) / n, det = (sxx * syy - sxy * sxy) / (n * n), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
  // outgrowth peaks: births by direction from the start centre (0, 0), 24 sectors; a peak = a run of sectors above twice the mean (circular)
  const sec = new Array(24).fill(0); for (const i of L) if (born[i] > 0) sec[Math.floor(((Math.atan2(y[i], x[i]) + Math.PI) / (2 * Math.PI)) * 24) % 24]++;
  const mean = sec.reduce((a, b) => a + b, 0) / 24, hi = sec.map((s) => s > 2 * mean && s > 0); let peaks = 0; for (let s = 0; s < 24; s++) if (hi[s] && !hi[(s + 23) % 24]) peaks++; if (hi.every((h) => h)) peaks = 1;
  return { cells: n, size: +Math.sqrt(s2 / n).toFixed(3), reachOverSize: +(rmax / Math.sqrt(s2 / n)).toFixed(2), elongation: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), peaks, sectors: sec }; };
let meanNb = null, rec600 = null;
const external = (x, y, fx, fy) => {
  for (let i = 0; i < N; i++) if (!alive[i]) { fx[i] = 0; fy[i] = 0; }
  if (t < SETTLE && t > 0) for (let i = 0; i < N; i++) if (alive[i] && nbC[i].length < 3) { const r = Math.hypot(x[i], y[i]); if (r > 1e-6) { fx[i] -= 0.03 * x[i] / r; fy[i] -= 0.03 * y[i] / r; } } // Part 2: gentle pull to the centre while settling only, on loose cells (fewer than 3 in contact): the halo joins the body
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k === 0) { const L = living(); meanNb = +(L.reduce((s, i) => s + nbS[i].length, 0) / L.length).toFixed(1); }
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += gain[i] - C.leak * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    const own = [];
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; const started = kicked[i] > 5 || lastKicker[i] < 0; srcMod[i] = started ? home[i] : srcMod[lastKicker[i]]; if (started) own.push(i); if (srcMod[i] >= 0) waveOrder[srcMod[i]].push(i); }
    for (const i of fire) for (const j of nbS[i]) if (rest[j] === 0 && alive[j]) { const q = C.kick * cond[i] * cond[j]; if (q <= 0) continue; v[j] += q; kicked[j] = 0; lastKicker[j] = i; }
    for (const i of own) {
      const m = home[i]; ownBeats++; if (m >= 0) ownPerMod[m]++; if (living().length >= N) { waveOrder[m] = []; continue; }
      let d = -1;
      if (BASE === 'random') { const R = living().filter(hasRoom); if (R.length) d = R[Math.floor(rng.next() * R.length)]; }
      else { const W = waveOrder[m]; for (let q = W.length - 1; q >= 0; q--) if (srcMod[W[q]] === m && hasRoom(W[q])) { d = W[q]; break; } }
      if (d >= 0) { const j = divide(d, x, y, k); if (j !== false) { births[home[d]]++; birthLog.push([k, d, j, home[d]]); } } else skips++;
      waveOrder[m] = [i]; // a new wave of module m starts here
    }
    const n = living().length;
    if (!rec600 && n >= 600) rec600 = { step: k, ...measures(x, y) };
    if (k % 1000 === 999) track.push({ step: k + 1, births: birthLog.length, skips, ...measures(x, y) });
    if (k % 50 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), kind[i], srcMod[i], rest[i] > C.rest - 4 ? 1 : 0, born[i] > 0 ? 1 : 0])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 8 }, makeRandom(48200501 + SEED * 1000), { external, noSettle: true, init, allowed });
const fin = track[track.length - 1];
let intactN = 0, intactD = 0; for (let i = 0; i < N0; i++) if (kind[i] === 0 && home[i] >= 0) { intactD++; if (nbC[i].some((j) => j < N0 && kind[j] === 0 && home[j] === home[i])) intactN++; } const intact = +(intactN / Math.max(1, intactD)).toFixed(2);
const res = { arm: ARM, rim: RC, seed: SEED, modules: M, meanNeighbours: meanNb, ownBeats, ownPerModule: Array.from(ownPerMod), births: Array.from(births), skips, intact, pacing: Array.from(ownPerMod).filter((q) => q > 100).length, growingModules: Array.from(births).filter((b) => b >= 0.1 * birthLog.length).length, at600: rec600, track, birthLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED}: modules ${M}, pacing ${res.pacing}, intact ${intact}, own beats per module ${res.ownPerModule.join(' ')}, mean neighbours ${meanNb}, own beats ${ownBeats}, births ${birthLog.length} (skips ${skips}), births per module ${res.births.join(' ')}, modules with 10%+ ${res.growingModules}; at 600 cells (step ${rec600 && rec600.step}): peaks ${rec600 && rec600.peaks}, elongation ${rec600 && rec600.elongation}; end (step ${fin.step}, ${fin.cells} cells): peaks ${fin.peaks}, elongation ${fin.elongation}, reach/size ${fin.reachOverSize}`);

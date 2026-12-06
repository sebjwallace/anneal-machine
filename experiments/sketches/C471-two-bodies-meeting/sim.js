// C471 · Two bodies meeting: two bodies of 150 (kinds 0 = A, 1 = B), side by side (Part 2: blocks 10 x 15, face to face; Part 1: discs, in part1/); C463's charge with each body's own gain (A 0.01, B by arm).
// Waves within a body kick 0.3; across bodies (a cell kicking a touching cell of the other body) kick by the arm's kickAcross.
// Grip across: each cell's grip is a running average (over ~gripMemory firings that had a touching cell of the other body) of being in step (one of those cells
// fired within inStepWithin steps of it, before or after). Touching cells of the two bodies pull each other with gripPull scaled by the mean of their grips
// (added in the hook; arm 'fixed': always full pull). See hypothesis.md. node sim.js <same|close|far|far-fixed|far-strong> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/two-bodies.json'))), C = gene.charge, M = gene.meeting, A = gene.arms[ARM];
if (!A) throw new Error('arm: ' + Object.keys(gene.arms).join(' | '));
const NB = 150, N = 2 * NB, SETTLE = 300, RUN = 20000, SCALE = 0.1; gene.counts = [NB, NB]; gene.steps = SETTLE + RUN;
const GAIN = [C.gain, A.gainB], KICK = [M.kickWithin, A.kickAcross]; // KICK[same body ? 0 : 1]
const rng = makeRandom(47100001 + SEED * 1000);
const v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), lastFire = new Int32Array(N).fill(-1e6), grip = new Float64Array(N), pending = [];
let kind = null, nb = [], near = [], t = 0, startGap = null; const frames = [], track = []; let win = { fires: [0, 0], own: [0, 0] };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const init = (x, y, k) => { const s = 0.037, pts = []; for (let r = 0; r < 15; r++) for (let c = 0; c < 10; c++) pts.push([(c + (r % 2) * 0.5 - 4.75) * s, (r - 7) * s * 0.866]); // Part 2: a block, 10 wide and 15 tall
  const off = 5 * s + 0.02; // placed apart; slid together at the end of settling (see below)
  for (let i = 0; i < N; i++) { const b = i < NB ? 0 : 1, p = pts[i % NB]; x[i] = p[0] + (b ? off : -off) + (rng.next() - 0.5) * 0.004; y[i] = p[1] + (rng.next() - 0.5) * 0.004; k[i] = b; }
  kind = k; };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); near = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(x[j] - x[i], y[j] - y[i]); if (d < C.touch) { nb[i].push(j); nb[j].push(i); } if (kind[i] !== kind[j] && d < M.gripPull.hi) near.push([i, j]); } };
const measures = (x, y) => { let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } mx /= N; my /= N; let sxx = 0, syy = 0, sxy = 0; for (let i = 0; i < N; i++) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
  const tr = (sxx + syy) / N, det = (sxx * syy - sxy * sxy) / (N * N), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
  let contacts = 0, mixed = 0; for (let i = 0; i < N; i++) { let o = 0; for (const j of nb[i]) if (kind[j] !== kind[i]) { o++; if (j > i) contacts++; } if (o && o >= nb[i].length / 2) mixed++; }
  let ca = [0, 0, 0], cb = [0, 0, 0]; for (let i = 0; i < N; i++) { const q = kind[i] ? cb : ca; q[0] += x[i]; q[1] += y[i]; q[2]++; } const sep = Math.hypot(ca[0] / ca[2] - cb[0] / cb[2], ca[1] / ca[2] - cb[1] / cb[2]);
  let g = 0, gn = 0; for (let i = 0; i < N; i++) if (nb[i].some((j) => kind[j] !== kind[i])) { g += grip[i]; gn++; }
  return { contacts, elongation: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), separation: +sep.toFixed(3), mixed, borderGrip: gn ? +(g / gn).toFixed(2) : 0 }; };
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  // grip across: pull between touching cells of the two bodies, scaled by their grips
  for (const [i, j] of near) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (!d) continue; const s = A.grip === 'fixed' ? 1 : 0.5 * (grip[i] + grip[j]); const F = s * tri(d, M.gripPull.lo, M.gripPull.hi, M.gripPull.a) * SCALE; fx[i] += dx / d * F; fy[i] += dy / d * F; fx[j] -= dx / d * F; fy[j] -= dy / d * F; }
  const k = t - SETTLE;
  if (k === -1) { // end of settling (each body contracts as it settles): slide the bodies together along x until their nearest cells are 0.04 apart
    let gap = Infinity; for (let i = 0; i < NB; i++) for (let j = NB; j < N; j++) gap = Math.min(gap, Math.hypot(x[j] - x[i], y[j] - y[i]));
    const shift = (gap - 0.04) / 2; for (let i = 0; i < N; i++) x[i] += i < NB ? shift : -shift; startGap = gap; rebuild(x, y); }
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += GAIN[kind[i]] - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; lastFire[i] = k; win.fires[kind[i]]++; if (kicked[i] > 5) win.own[kind[i]]++; if (nb[i].some((j) => kind[j] !== kind[i])) pending.push([i, k]); }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { v[j] += KICK[kind[i] === kind[j] ? 0 : 1]; kicked[j] = 0; }
    // in step? decided inStepWithin steps after a border firing, looking both ways
    while (pending.length && k - pending[0][1] >= M.inStepWithin) { const [i, k0] = pending.shift(); const other = nb[i].filter((j) => kind[j] !== kind[i]); if (!other.length) continue; const inStep = other.some((j) => Math.abs(lastFire[j] - k0) <= M.inStepWithin) ? 1 : 0; grip[i] += (inStep - grip[i]) / M.gripMemory; }
    if (k % 500 === 499) { track.push({ step: k + 1, ratePerCell: win.fires.map((f) => +(f / NB / 0.5).toFixed(2)), heartbeats: win.own, ...measures(x, y) }); win = { fires: [0, 0], own: [0, 0] }; }
    if (k % 20 === 0) frames.push([k, Array.from(x, (vx, i) => [Math.round(vx * 1e4), Math.round(y[i] * 1e4), kind[i], Math.round(Math.min(1, v[i]) * 100), kicked[i] > 5 && rest[i] === C.rest ? 1 : 0, Math.round(grip[i] * 100)])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(47100501 + SEED * 1000), { external, noSettle: true, init });
const res = { arm: ARM, seed: SEED, startGap, track }; fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED} · gap closed at the start ${startGap.toFixed(3)} → 0.04`);
for (const T of track.filter((_, q) => q % 4 === 3)) console.log(`   to step ${T.step}: firings per cell per 1,000 steps A ${T.ratePerCell[0]} B ${T.ratePerCell[1]}, heartbeats A ${T.heartbeats[0]} B ${T.heartbeats[1]}, contacts ${T.contacts}, border grip ${T.borderGrip}, elongation ${T.elongation}, separation ${T.separation}, mixed ${T.mixed}`);

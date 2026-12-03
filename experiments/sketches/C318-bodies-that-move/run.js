// C318 · Bodies that move (backlog B-69). See hypothesis.md (written before this ran). C317's model with cohesion (S's diagonal fixed at c),
// range r (comfort over a (2r+1)² square, scaled by 8 / count) and 50% empty. One range per process: R=1 node run.js  (or R=2).
// Frames are written to FRAMES_DIR (default /tmp/c318-frames).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const W = 96, N = W * W, K = 3, EMPTY = 0.5, SWEEPS = 3000, LATE = 2000, LAG = 100, FRAME_EVERY = 20, B = 4, CW = W / B;
const LAMBDAS = process.env.LAMBDAS ? process.env.LAMBDAS.split(',').map(Number) : [0, 0.5, 1, 2], SEEDS = [1, 2, 3, 4], COHESION = [1, 2];
const TAG = process.env.TAG || ''; // Part 2: LAMBDAS=3,4 TAG=-ext
const T = 0.2, R = Number(process.env.R || 1);
const FRAMES_DIR = process.env.FRAMES_DIR || '/tmp/c318-frames';
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const at = (x, y) => ((y + W) % W) * W + ((x + W) % W);

// neighbour tables (wrapped): NC within range R for comfort, 8 for the sorting reading, 4 for moves
const NC = (2 * R + 1) ** 2 - 1, SCALE = 8 / NC;
const NR = new Int32Array(N * NC), N8 = new Int32Array(N * 8), N4 = new Int32Array(N * 4);
for (let c = 0; c < N; c++) {
  const x = c % W, y = Math.floor(c / W); let i = 0, j8 = 0;
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if (dx || dy) NR[c * NC + i++] = at(x + dx, y + dy);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) N8[c * 8 + j8++] = at(x + dx, y + dy);
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy], j) => { N4[c * 4 + j] = at(x + dx, y + dy); });
}

// preferences: the mutual part S and the lopsided part A, drawn per seed (the same for every λ of a seed)
function drawPreferences(seed) {
  const r = makeRandom(31700001 + seed * 1000), u = () => 2 * r.next() - 1;
  const S = [], A = [];
  for (let a = 0; a < K; a++) { S.push(new Array(K).fill(0)); A.push(new Array(K).fill(0)); }
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = u(); S[a][b] = v; S[b][a] = v; }
  for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const v = u(); A[a][b] = v; A[b][a] = -v; }
  return { S, A };
}
// M indexed by kind 0..3 (0 = empty, no feelings either way), flat 4 × 4
function makeM(S, A, lambda, coh) { // cohesion: the diagonal of S set to coh; comfort scaled by 8 / NC
  const M = new Float64Array(16);
  for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) M[(a + 1) * 4 + (b + 1)] = SCALE * ((a === b ? coh : S[a][b]) + lambda * A[a][b]);
  return M;
}

function comfort(g, M, kind, site, subSite, subKind) {
  let s = 0; const row = kind * 4, base = site * NC;
  for (let i = 0; i < NC; i++) { const n = NR[base + i]; s += M[row + (n === subSite ? subKind : g[n])]; }
  return s;
}
const accept = (d, r) => r.next() < 1 / (1 + Math.exp(-d / T));

function coarse(g) { // each kind's count per 4 × 4 block: K × 24 × 24
  const f = new Float64Array(K * CW * CW);
  for (let c = 0; c < N; c++) { const k = g[c]; if (k) { const x = c % W, y = Math.floor(c / W); f[(k - 1) * CW * CW + Math.floor(y / B) * CW + Math.floor(x / B)]++; } }
  return f;
}
function corrShift(f0, f1, sx, sy) { // Pearson correlation between f0 and f1 shifted by (sx, sy) blocks, wrapped
  const n = f0.length; let s0 = 0, s1 = 0, s00 = 0, s11 = 0, s01 = 0;
  for (let k = 0; k < K; k++) for (let y = 0; y < CW; y++) for (let x = 0; x < CW; x++) {
    const a = f0[k * CW * CW + y * CW + x], b = f1[k * CW * CW + ((y + sy + CW) % CW) * CW + ((x + sx + CW) % CW)];
    s0 += a; s1 += b; s00 += a * a; s11 += b * b; s01 += a * b;
  }
  const cov = s01 / n - (s0 / n) * (s1 / n), v0 = s00 / n - (s0 / n) ** 2, v1 = s11 / n - (s1 / n) ** 2;
  return v0 > 0 && v1 > 0 ? cov / Math.sqrt(v0 * v1) : 0;
}
function drift(f0, f1) {
  const c0 = corrShift(f0, f1, 0, 0); let best = c0, bx = 0, by = 0;
  for (let sy = -CW / 2; sy < CW / 2; sy++) for (let sx = -CW / 2; sx < CW / 2; sx++) { const c = corrShift(f0, f1, sx, sy); if (c > best + 1e-12) { best = c; bx = sx; by = sy; } }
  return { c0, best, bx, by };
}
function sorting(g) { // same-kind share of occupied–occupied contacts (8-neighbourhood, each pair once)
  let same = 0, all = 0;
  for (let c = 0; c < N; c++) { const k = g[c]; if (!k) continue; for (let i = 0; i < 8; i++) { const n = N8[c * 8 + i]; if (n < c || !g[n]) continue; all++; if (g[n] === k) same++; } }
  return same / all;
}

function runOne(seed, lambda, coh) {
  const { S, A } = drawPreferences(seed), M = makeM(S, A, lambda, coh);
  const r = makeRandom(31750001 + seed * 1000); // the same start and move stream for every λ of a seed
  const g = new Uint8Array(N);
  for (let c = 0; c < N; c++) g[c] = r.next() < EMPTY ? 0 : 1 + r.below(K);
  const rate = [], snaps = [], frames = [];
  for (let sw = 0; sw <= SWEEPS; sw++) {
    if (sw % FRAME_EVERY === 0) frames.push(Uint8Array.from(g));
    if (sw >= LATE && (sw - LATE) % LAG === 0) snaps.push({ sw, f: coarse(g), sort: sorting(g) });
    if (sw === SWEEPS) break;
    let moves = 0;
    for (let step = 0; step < N; step++) {
      const p = r.below(N), a = g[p]; if (!a) continue;
      const q = N4[p * 4 + r.below(4)], b = g[q];
      if (!b) {
        const d = comfort(g, M, a, q, p, 0) - comfort(g, M, a, p, -1, 0);
        if (accept(d, r)) { g[q] = a; g[p] = 0; moves++; }
      } else {
        const da = comfort(g, M, a, q, p, b) - comfort(g, M, a, p, -1, 0);
        const db = comfort(g, M, b, p, q, a) - comfort(g, M, b, q, -1, 0);
        if (accept(da, r) && accept(db, r)) { g[q] = a; g[p] = b; moves++; }
      }
    }
    rate.push(moves / (N * (1 - EMPTY)));
  }
  const pairs = [];
  for (let i = 0; i + 1 < snaps.length; i++) pairs.push(drift(snaps[i].f, snaps[i + 1].f));
  const mean = (x) => x.reduce((s, v) => s + v, 0) / x.length;
  const travelPairs = pairs.filter((d) => (d.bx || d.by) && d.best - d.c0 >= 0.1);
  const speed = mean(pairs.map((d) => Math.hypot(d.bx, d.by) * B / LAG));
  // post hoc (flagged in the hypothesis): does the lopsided part go round in a cycle? a12, a23, a31 the same sign
  const cyc = Math.sign(A[0][1]) === Math.sign(A[1][2]) && Math.sign(A[1][2]) === Math.sign(A[2][0]);
  return {
    seed, lambda, coh, R, T, S, A, cycle: cyc,
    earlyRate: mean(rate.slice(0, 100)), lateRate: mean(rate.slice(LATE)),
    sorting: mean(snaps.map((s) => s.sort)), persistence: mean(pairs.map((d) => d.c0)),
    travelPairs: travelPairs.length, pairs: pairs.length, speed,
    shifts: pairs.map((d) => [d.bx, d.by, +(d.best - d.c0).toFixed(3)]),
    rateCurve: rate.filter((_, i) => i % 50 === 0), frames,
  };
}

const t0 = Date.now(), results = [];
fs.mkdirSync(FRAMES_DIR, { recursive: true });
say(`C318 · range ${R} · T ${T} · sheet ${W}×${W} wrapped · ${K} kinds + ${EMPTY * 100}% empty · ${SWEEPS} sweeps · late window ${LATE}–${SWEEPS}, lag ${LAG}`);
say('coh seed  λ    early→late moves  sorting  persistence  travelling pairs  speed  cycle');
for (const coh of COHESION) for (const seed of SEEDS) for (const lambda of LAMBDAS) {
  const res = runOne(seed, lambda, coh);
  fs.writeFileSync(path.join(FRAMES_DIR, `r${R}-c${coh}-s${seed}-l${lambda}.bin`), Buffer.concat(res.frames.map((f) => Buffer.from(f))));
  delete res.frames; results.push(res);
  say(`${coh}   ${String(seed).padEnd(5)} ${String(lambda).padEnd(4)} ${res.earlyRate.toFixed(3)} → ${res.lateRate.toFixed(4)}    ${res.sorting.toFixed(3)}    ${res.persistence.toFixed(3)}        ${res.travelPairs}/${res.pairs}             ${res.speed.toFixed(3)}  ${res.cycle ? 'yes' : 'no'}`);
}
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-r${R}${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-r${R}${TAG}.txt`), out.join('\n') + '\n');

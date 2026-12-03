// C320 · Forces on wiring (backlog B-71). See hypothesis.md (written before this ran).
// Cells fixed on a wrapped 48 × 48 sheet, four types; each cell moves its own 6 connections by its own comfort: typed pull over a distance profile,
// wire cost, crowding at targets, cooperation (returned connections, shared targets). ARMS=a,b node run.js (default all) → out-<arms>.txt; wiring to WIRING_DIR.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const W = 48, N = W * W, K = 4, k = 6, R = 6, CAP = 6, KAPPA = 0.5, T = 0.1, SWEEPS = 200, E = N * k;
const ARMS = {
  length: { table: null, ell: 1.0, c: 0 },
  coop: { table: null, ell: 0.2, c: 0.5 },
  table: { table: 'mutual', ell: 0.2, c: 0 },
  'table-coop0.25': { table: 'mutual', ell: 0.2, c: 0.25 },
  'table-coop0.5': { table: 'mutual', ell: 0.2, c: 0.5 },
  'table-coop1': { table: 'mutual', ell: 0.2, c: 1 },
  'lopsided-coop0.5': { table: 'lopsided', ell: 0.2, c: 0.5 },
};
const SEEDS = [1, 2, 3];
const pick = process.env.ARMS ? process.env.ARMS.split(',') : Object.keys(ARMS);
const WIRING_DIR = process.env.WIRING_DIR || '/tmp/c320-wiring';
fs.mkdirSync(WIRING_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };

const wd = (a) => { a = ((a % W) + W) % W; return a > W / 2 ? a - W : a; };
function dist(i, j) { return Math.hypot(wd((j % W) - (i % W)), wd(Math.floor(j / W) - Math.floor(i / W))); }
const tri = (d) => (d < 0.2 || d > 1 ? 0 : 1 - Math.abs(d - 0.6) / 0.4);

function drawTable(seed, kind) {
  const r = makeRandom(32000001 + seed * 1000), P = [];
  for (let a = 0; a < K; a++) { P.push([]); for (let b = 0; b < K; b++) P[a].push(2 * r.next() - 1); }
  if (kind === 'mutual') for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) P[b][a] = P[a][b];
  return P;
}

function runOne(armName, seed) {
  const arm = ARMS[armName], P = arm.table ? drawTable(seed, arm.table) : null;
  const r = makeRandom(32050001 + seed * 1000); // same types and start for every arm of a seed
  const type = new Uint8Array(N); for (let c = 0; c < N; c++) type[c] = r.below(K);
  const outs = new Int32Array(E), indeg = new Int32Array(N);
  const has = (i, j) => { for (let s = 0; s < k; s++) if (outs[i * k + s] === j) return true; return false; };
  function candidate(i, rr) {
    for (let tries = 0; tries < 1000; tries++) { // bounded
      const dx = rr.below(2 * R + 1) - R, dy = rr.below(2 * R + 1) - R;
      if ((dx || dy) && dx * dx + dy * dy <= R * R) {
        const j = (((Math.floor(i / W) + dy) % W + W) % W) * W + (((i % W) + dx) % W + W) % W;
        if (!has(i, j)) return j;
      }
    }
    return -1;
  }
  for (let i = 0; i < N; i++) for (let s = 0; s < k; s++) { outs[i * k + s] = -1; const j = candidate(i, r); outs[i * k + s] = j; indeg[j]++; }

  // comfort of cell i if its targets were tg (array of k), with in-degrees adjusted by +1 at plus (or -1 = none)
  function comfort(i, tg, plus) {
    let s = 0; const ti = type[i];
    for (let a = 0; a < k; a++) {
      const j = tg[a], rr = dist(i, j);
      if (P) s += P[ti][type[j]] * tri(rr / R);
      s -= arm.ell * rr / R;
      const inj = indeg[j] + (j === plus ? 1 : 0); if (inj > CAP) s -= KAPPA * (inj - CAP);
      if (arm.c) {
        let coop = 0;
        for (let b = 0; b < k; b++) { const m = outs[j * k + b]; if (m === i) coop++; else for (let q = 0; q < k; q++) if (tg[q] === m) { coop++; break; } }
        s += arm.c * coop;
      }
    }
    return s;
  }
  const accRate = []; let snap150 = null; const tg = new Int32Array(k), tg2 = new Int32Array(k);
  for (let sw = 1; sw <= SWEEPS; sw++) {
    let acc = 0;
    for (let p = 0; p < E; p++) {
      const e = r.below(E), i = Math.floor(e / k), slot = e % k, j0 = outs[e], j1 = candidate(i, r);
      if (j1 < 0) continue;
      for (let a = 0; a < k; a++) { tg[a] = outs[i * k + a]; tg2[a] = tg[a]; } tg2[slot] = j1;
      const before = comfort(i, tg, -1); indeg[j0]--; const after = comfort(i, tg2, j1); indeg[j0]++;
      const d = after - before;
      if (r.next() < 1 / (1 + Math.exp(-d / T))) { outs[e] = j1; indeg[j0]--; indeg[j1]++; acc++; }
    }
    accRate.push(acc / E);
    if (sw === 150) snap150 = Int32Array.from(outs);
  }
  const key = (a, b) => a * N + b, set150 = new Set(); for (let e = 0; e < E; e++) set150.add(key(Math.floor(e / k), snap150[e]));
  let kept = 0, recip = 0, lenSum = 0; for (let e = 0; e < E; e++) { const i = Math.floor(e / k), j = outs[e]; if (set150.has(key(i, j))) kept++; if (has(j, i)) recip++; lenSum += dist(i, j); }
  const realised = Array.from({ length: K }, () => new Array(K).fill(0));
  for (let e = 0; e < E; e++) realised[type[Math.floor(e / k)]][type[outs[e]]]++;
  for (let a = 0; a < K; a++) { const t = realised[a].reduce((x, y) => x + y, 0); for (let b = 0; b < K; b++) realised[a][b] = +(realised[a][b] / t).toFixed(3); }
  const late = accRate.slice(150).reduce((a, b) => a + b, 0) / 50;
  const res = { arm: armName, seed, P, late, early: accRate.slice(0, 10).reduce((a, b) => a + b, 0) / 10, persistence: kept / E, reciprocity: recip / E, meanLength: lenSum / E, realised,
    accCurve: accRate.filter((_, i) => i % 10 === 0) };
  fs.writeFileSync(path.join(WIRING_DIR, `${armName}-s${seed}.json`), JSON.stringify({ W, k, type: Array.from(type), outs: Array.from(outs) }));
  say(`${armName.padEnd(18)} s${seed}  accepted/conn/sweep early ${res.early.toFixed(3)} late ${late.toFixed(4)}  persistence ${res.persistence.toFixed(3)}  reciprocity ${res.reciprocity.toFixed(3)}  mean length ${res.meanLength.toFixed(2)}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C320 · ${W}×${W} wrapped · ${K} types · ${k} connections each within radius ${R} · room ${CAP} · T ${T} · ${SWEEPS} sweeps`);
for (const a of pick) for (const s of SEEDS) results.push(runOne(a, s));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const tag = process.env.TAG || 'all';
fs.writeFileSync(path.join(__dirname, `results-${tag}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${tag}.txt`), out.join('\n') + '\n');

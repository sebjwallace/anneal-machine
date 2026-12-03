// C399 · Whole modules: segment identity (ID env: count | clock2), push only between segments (−0.3), core–border 0.3 inside a segment; readings: whole modules, wrapping. From C398:
// C398 · Segments bud off: C397's run with core–border adhesion CROSS (env, default 0.05) and EXTRA steps after growth (env, default 1500); readings: pieces, isolated cores. From C397:
// C397 · Segments into modules: C396's run plus roles from the frozen half (first half core, second border) setting adhesion. See hypothesis.md. From C396:
// C396 · A clock lays down segments: clock and wavefront on a strand grown from a moving tail.
// node run.js <T> <K> <seed> <on|off> [--frames] → out/T<T>-K<K>-<on|off>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [T, K, seed] = process.argv.slice(2, 5).map(Number), ROLES = process.argv[5] === 'on', FRAMES = process.argv.includes('--frames');
const rng = makeRandom(39600001 + seed * 1000 + T + Math.round(K * 100) * 7);
const V = 0.02, WIDTH = 6, GROW = 5000, STEPS = GROW + Number(process.env.EXTRA || 1500), DT = 0.2, REP = 1, ADH = 0.2, NB = 1.6;
const SIG_SPREAD = 0.5, SIG_DECAY = 0.02, SIG_ROUNDS = 2, FREEZE = 0.05, NOISE = 0.1;
const W0 = 2 * Math.PI / T;
// cells: tail cells first (kinematic), then daughters
const x = [], y = [], ph = [], om = [], sig = [], frozen = [], tail = [], born = [], frontDist = [], role = [], ps = [], om2 = [], seg = [];
const add = (px, py, p, isTail, t, p2 = 0) => { ps.push(p2); x.push(px); y.push(py); ph.push(p); om.push(W0 * (1 + NOISE * (2 * rng.next() - 1))); sig.push(isTail ? 1 : 0); frozen.push(false); role.push(-1); seg.push(-1); om2.push(W0 / 2 * (1 + NOISE * (2 * rng.next() - 1))); tail.push(isTail); born.push(t); };
for (let k = 0; k < WIDTH; k++) add(0, k, 0.1 * (rng.next() - 0.5), true, 0);
// adhesion by role once both cells are frozen (roles on): core-core 0.4, border-border 0.2, core-border 0.05; otherwise ADH
const ID = process.env.ID || 'count', PUSH = Number(process.env.PUSH ?? -0.3), ADH_SEG = [[0.4, 0.3], [0.3, 0.2]], CROSS = 'n/a', adh = (i, j) => (role[i] >= 0 && role[j] >= 0 ? (seg[i] !== seg[j] ? PUSH : ADH_SEG[role[i]][role[j]]) : ADH);
const lastSpawn = new Array(WIDTH).fill(0), frames = [];
let tailX = 0;
const neighbours = () => { // grid of cell size NB; returns lists of (j) within NB
  const N = x.length, g = new Map(), key = (a, b) => a * 100003 + b;
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / NB), Math.floor(y[i] / NB) + 1000); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  const nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / NB), gy = Math.floor(y[i] / NB) + 1000;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i) { const d = Math.hypot(x[j] - x[i], y[j] - y[i]); if (d < NB) { nb[i].push([j, d]); nb[j].push([i, d]); } } } }
  return nb;
};
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  // tail moves and leaves daughters (growth stops at GROW)
  if (t < GROW) { tailX += V; for (let k = 0; k < WIDTH; k++) { x[k] = tailX; if (tailX - lastSpawn[k] >= 1) { lastSpawn[k] = tailX; add(tailX - 0.7, y[k] + 0.1 * (rng.next() - 0.5), ph[k], false, t, ps[k]); } } }
  const N = x.length, nb = neighbours();
  // mechanics (daughters only): repulsion below 1, adhesion 1 to NB; overdamped
  const fx = new Float64Array(N), fy = new Float64Array(N);
  for (let i = WIDTH; i < N; i++) for (const [j, d] of nb[i]) { if (j < WIDTH || d === 0) continue; const f = d < 1 ? -REP * (1 - d) : adh(i, j) * (1 - Math.abs(2 * (d - 1) / (NB - 1) - 1)); fx[i] += f * (x[j] - x[i]) / d; fy[i] += f * (y[j] - y[i]) / d; }
  for (let i = WIDTH; i < N; i++) { x[i] += DT * fx[i]; y[i] += DT * fy[i]; }
  // front signal: tail cells are sources; others relax to the neighbours' mean and decay
  for (let r = 0; r < SIG_ROUNDS; r++) { const s = sig.slice(); for (let i = WIDTH; i < N; i++) { if (!nb[i].length) continue; const m = nb[i].reduce((q, [j]) => q + s[j], 0) / nb[i].length; sig[i] = s[i] + SIG_SPREAD * (m - s[i]) - SIG_DECAY * s[i]; } }
  // clock: own rate plus pull towards unfrozen neighbours (tail cells couple only to tail cells); frozen cells stop
  const p = ph.slice(), q2 = ps.slice();
  for (let i = 0; i < N; i++) { if (frozen[i]) continue; let c = 0, n = 0; for (const [j] of nb[i]) { if (frozen[j] || (tail[i] && !tail[j])) continue; c += Math.sin(p[j] - p[i]); n++; } ph[i] = p[i] + om[i] + (n ? K * c / n : 0);
    let c2 = 0; for (const [j] of nb[i]) { if (frozen[j] || (tail[i] && !tail[j])) continue; c2 += Math.sin(q2[j] - q2[i]); } ps[i] = q2[i] + om2[i] + (n ? K * c2 / n : 0); }
  // freezing: a daughter at least 50 steps old whose signal has fallen below FREEZE
  for (let i = WIDTH; i < N; i++) if (!frozen[i] && t - born[i] > 50 && sig[i] < FREEZE) { frozen[i] = true; role[i] = ((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) < Math.PI ? 0 : 1; seg[i] = ID === 'count' ? ((Math.floor(ph[i] / (2 * Math.PI)) % 2) + 2) % 2 : (((ps[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) < Math.PI ? 0 : 1); if (t < GROW) frontDist.push(tailX - x[i]); }
  if (FRAMES && t % 10 === 0) frames.push({ t, c: x.map((v, i) => [+v.toFixed(2), +y[i].toFixed(2), +(((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)).toFixed(2), frozen[i] ? 1 : 0, tail[i] ? 1 : 0]) });
}
// readings on frozen cells
const N = x.length, nb = neighbours(), F = [...Array(N).keys()].filter((i) => frozen[i]), half = (i) => ((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) < Math.PI ? 0 : 1;
const ys = F.map((i) => y[i]).sort((a, b) => a - b), yLo = ys[Math.floor(0.02 * ys.length)], yHi = ys[Math.floor(0.98 * ys.length)];
const lab = new Map(), stripes = [];
for (const i of F) { if (lab.has(i)) continue; const h = half(i), m = [i], q = [i]; lab.set(i, stripes.length); while (q.length) { const a = q.pop(); for (const [b] of nb[a]) if (frozen[b] && !lab.has(b) && half(b) === h) { lab.set(b, stripes.length); q.push(b); m.push(b); } }
  const mx = m.reduce((s, j) => s + x[j], 0) / m.length; stripes.push({ h, n: m.length, mx, yspan: Math.max(...m.map((j) => y[j])) - Math.min(...m.map((j) => y[j])), xmin: Math.min(...m.map((j) => x[j])), xmax: Math.max(...m.map((j) => x[j])) }); }
// stripes beyond the first 10 cells of the strand (start transient), at least 3 cells
const S = stripes.filter((s) => s.n >= 3 && s.mx > 10).sort((a, b) => a.mx - b.mx);
const med = (a) => { const b = [...a].sort((p, q) => p - q); return b.length ? b[Math.floor(b.length / 2)] : null; };
const gaps = []; for (const h of [0, 1]) { const ss = S.filter((s) => s.h === h); for (let k = 1; k < ss.length; k++) gaps.push(ss[k].mx - ss[k - 1].mx); }
const full = S.filter((s) => s.yspan >= 0.75 * (yHi - yLo)).length / Math.max(1, S.length), ns = S.map((s) => s.n), mn = ns.reduce((a, b) => a + b, 0) / Math.max(1, ns.length), cv = Math.sqrt(ns.reduce((a, b) => a + (b - mn) ** 2, 0) / Math.max(1, ns.length)) / mn;
// C397 readings in the window 20 to 85 cells along: core modules, sorting, strand pieces
const inW = (i) => x[i] >= 20 && x[i] <= 85, FW = F.filter(inW), seen = new Set(); let coreModules = 0;
for (const i of FW) { if (role[i] !== 0 || seen.has(i)) continue; const q = [i]; seen.add(i); let n = 1; while (q.length) { const a = q.pop(); for (const [b] of nb[a]) if (role[b] === 0 && inW(b) && !seen.has(b)) { seen.add(b); q.push(b); n++; } } if (n >= 3) coreModules++; }
let sorting = 0; for (const i of FW) { const c = FW.filter((j) => j !== i).map((j) => [Math.hypot(x[j] - x[i], y[j] - y[i]), j]).sort((a, b) => a[0] - b[0]).slice(0, 6); sorting += c.filter(([, j]) => role[j] === role[i]).length / 6; } sorting /= FW.length;
const seenP = new Set(); let piecesC397 = 0; for (let i = WIDTH; i < N; i++) { if (seenP.has(i)) continue; piecesC397++; const q = [i]; seenP.add(i); while (q.length) { const a = q.pop(); for (const [b, d] of nb[a]) if (b >= WIDTH && d < 1.3 && !seenP.has(b)) { seenP.add(b); q.push(b); } } }
// C398: pieces (at least 5 cells) and isolated cores (core patches of at least 3 cells, whole strand, alone in their piece)
const pieceOf = new Int32Array(N).fill(-1), pieceSize = []; for (let i = WIDTH; i < N; i++) { if (pieceOf[i] >= 0) continue; const id = pieceSize.length, q = [i]; pieceOf[i] = id; let n = 1; while (q.length) { const a = q.pop(); for (const [b, d] of nb[a]) if (b >= WIDTH && d < 1.3 && pieceOf[b] < 0) { pieceOf[b] = id; q.push(b); n++; } } pieceSize.push(n); }
const coreOf = new Int32Array(N).fill(-1), cores = []; for (let i = WIDTH; i < N; i++) { if (role[i] !== 0 || coreOf[i] >= 0) continue; const id = cores.length, q = [i], m = [i]; coreOf[i] = id; while (q.length) { const a = q.pop(); for (const [b] of nb[a]) if (role[b] === 0 && coreOf[b] < 0) { coreOf[b] = id; q.push(b); m.push(b); } } cores.push(m); }
const bigCores = cores.filter((m) => m.length >= 3), perPiece = new Map(); bigCores.forEach((m) => { const p = pieceOf[m[0]]; perPiece.set(p, (perPiece.get(p) || 0) + 1); });
const isolated = bigCores.filter((m) => perPiece.get(pieceOf[m[0]]) === 1), coreX = (m) => m.reduce((s, j) => s + x[j], 0) / m.length;
// C399: whole modules (a piece with exactly one core patch and at least 3 border cells) and wrapping (core centre to border centre over piece radius)
const pieceCells = new Map(); for (let i = WIDTH; i < N; i++) { if (!pieceCells.has(pieceOf[i])) pieceCells.set(pieceOf[i], []); pieceCells.get(pieceOf[i]).push(i); }
const ctr = (m) => [m.reduce((a, j) => a + x[j], 0) / m.length, m.reduce((a, j) => a + y[j], 0) / m.length]; let inWhole = 0; const offsets = [];
for (const [p, m] of pieceCells) { const nc = perPiece.get(p) || 0, bord = m.filter((j) => role[j] === 1); if (nc !== 1 || bord.length < 3) continue; inWhole++;
  const core = m.filter((j) => role[j] === 0), c = ctr(m), R = Math.max(...m.map((j) => Math.hypot(x[j] - c[0], y[j] - c[1]))), a = ctr(core), b = ctr(bord); offsets.push(Math.hypot(a[0] - b[0], a[1] - b[1]) / R); }
offsets.sort((u, v) => u - v);
const res = { id: ID, wholeShare: +(inWhole / Math.max(1, bigCores.length)).toFixed(3), wholeModules: inWhole, wrapOffset: offsets.length ? +offsets[Math.floor(offsets.length / 2)].toFixed(2) : null, cross: CROSS, pieces: pieceSize.filter((n) => n >= 5).length, coresTotal: bigCores.length, isolatedShare: +(isolated.length / Math.max(1, bigCores.length)).toFixed(3), isolatedX: isolated.map((m) => +coreX(m).toFixed(1)).sort((a, b) => a - b), coresX: bigCores.map((m) => +coreX(m).toFixed(1)).sort((a, b) => a - b), roles: ROLES, coreModules, expectedModules: +(65 / (V * T)).toFixed(1), sorting: +sorting.toFixed(3), T, K, seed, expected: +(V * T).toFixed(2), wavelength: med(gaps) === null ? null : +med(gaps).toFixed(2), stripes: S.length, fragments: stripes.filter((s) => s.n < 3).length, fullWidth: +full.toFixed(3), sizeCV: +cv.toFixed(3), cells: N, frozen: F.length, strandWidth: +(yHi - yLo).toFixed(2), frontDist: med(frontDist) === null ? null : +med(frontDist).toFixed(1),
  final: x.map((v, i) => [+v.toFixed(2), +y[i].toFixed(2), +(((ph[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)).toFixed(3), frozen[i] ? 1 : 0, tail[i] ? 1 : 0, role[i], seg[i], Math.floor(ph[i] / (2 * Math.PI)), born[i]]), stripeList: S };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `T${T}-${ID}-s${seed}.json`), JSON.stringify(res));
if (FRAMES) fs.writeFileSync(path.join(__dirname, 'out', `frames-T${T}-${ID}-s${seed}.json`), JSON.stringify(frames));
console.log(`T ${T} ${ID} s${seed} · whole modules ${inWhole} of ${bigCores.length} cores (${res.wholeShare}) · wrap offset ${res.wrapOffset} · core modules ${coreModules} (ticks ${res.expectedModules}) · sorting ${res.sorting} · pieces ${res.pieces} · isolated cores ${isolated.length} of ${bigCores.length} (${res.isolatedShare}) at ${res.isolatedX.join(',')} · expected ${res.expected} · wavelength ${res.wavelength} · stripes ${S.length} (fragments ${res.fragments}) · full width ${res.fullWidth} · size CV ${res.sizeCV} · cells ${N} (frozen ${F.length}) · strand width ${res.strandWidth} · front ${res.frontDist} cells behind the tail`);

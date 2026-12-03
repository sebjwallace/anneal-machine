// C395 · Build connectomes: NET = P | Q | <PQ|QP>-k<n> (rings P and Q plus n of the bridge's 20 connections, evenly spread). From C394:
// C394 · Build connectomes for ring A, ring B or both (NET a | b | ab). From C393:
// C393 · Build the ring connectome (C391's build.js reading C393's ring fibres). Part 2: each fibre ends in an arbor: links from its source cell to the ARBOR nearest
// cells of its target unit (wall cells first) around its end point, weight 1 each (summed where fibres share a link). node build.js <tissue> [ring|control] → connectome[-control]/s<seed>.json
// C391 header: Build a dense connectome on the frozen composite tissue: C387's wiring rules (unlike-first for centre and wall, then nearest) with BUDGET links within REACH sp per cell,
// plus C384's one-prototype fibres ending on the target's wall (weight = fibres on a pair, delay = length / 3 sp). node build.js <tissue> [budget 20] [reach 5] → connectome/s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const seed = Number(process.argv[2] || 1), NET = process.argv[3] || 'ring', BUDGET = 20, REACH = 5, ARBOR = 6;
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const role = cells.map((p) => (p[2] === 0 ? (p[3] === 1 ? 'centre' : 'wall') : p[2] === 1 ? 'ring' : 'other'));
const unit = new Array(N).fill(-1); let U = 0;
for (const [reg, subs] of [[1, [0, 1, 2, 3]], [0, [1]]]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { m.forEach((j) => { unit[j] = U; }); U++; } } }
const centreUnit = unit.slice();
for (let i = 0; i < N; i++) if (role[i] === 'wall') { let b = -1, bd = 3 * sp; for (let j = 0; j < N; j++) if (role[j] === 'centre' && unit[j] >= 0) { const d = dist(cells[i], cells[j]); if (d < bd) { bd = d; b = unit[j]; } } unit[i] = b; }
const keys = new Set(), add = (i, j) => keys.add(i < j ? i + '-' + j : j + '-' + i), R = REACH * sp, unlikeShare = 0.5;
for (let i = 0; i < N; i++) {
  const c = []; for (let j = 0; j < N; j++) if (j !== i) { const d = dist(cells[i], cells[j]); if (d < R) c.push([d, j]); } c.sort((a, b) => a[0] - b[0]);
  let pick = []; if (role[i] === 'centre' || role[i] === 'wall') { const other = role[i] === 'centre' ? 'wall' : 'centre'; pick = c.filter(([, j]) => role[j] === other).slice(0, Math.round(BUDGET * unlikeShare)).map(([, j]) => j); }
  for (const [, j] of c) { if (pick.length >= BUDGET) break; if (!pick.includes(j)) pick.push(j); }
  pick.forEach((j) => add(i, j));
}
const edges = [...keys].map((k) => { const [a, b] = k.split('-').map(Number); return { a, b, kind: 'local', weight: 1, delay: 1, trail: null }; });
const FR = JSON.parse(fs.readFileSync(path.join(__dirname, `fibres/s${seed}-rings.json`))), RING = { P: [29, 24, 27], Q: [25, 30, 26, 28] };
const [bridge, kArg] = NET.includes('-k') ? NET.split('-k') : [null, '0'], K = Number(kArg);
const ringConns = FR.conns.filter((t) => (bridge ? [...RING.P, ...RING.Q] : RING[NET]).includes(t.from));
let bridgeConns = [];
if (bridge && K > 0) { const FB = JSON.parse(fs.readFileSync(path.join(__dirname, `fibres/s${seed}-${bridge}.json`))).conns; bridgeConns = [...Array(K).keys()].map((i) => FB[Math.floor((i + 0.5) * FB.length / K)]); }
const F = { conns: [...ringConns, ...bridgeConns] };
const nearest = (p, ok) => { let b = -1, bd = Infinity; for (let i = 0; i < N; i++) if (ok(i)) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return [b, bd]; };
const pathLen = (tr) => tr.slice(1).reduce((s, q, i) => s + dist(q, tr[i]), 0), groups = new Map();
for (const t of F.conns) { if (t.target < 0) continue; const [a] = nearest(t.trail[0], (i) => role[i] === 'centre' && centreUnit[i] === t.from), end = t.trail[t.trail.length - 1];
  let [b, bd] = nearest(end, (i) => role[i] === 'wall' && unit[i] === t.target); if (b < 0 || bd > 3 * sp) [b] = nearest(end, (i) => role[i] === 'centre' && centreUnit[i] === t.target);
  if (a < 0 || b < 0) continue; const k = a + '>' + b; if (!groups.has(k)) groups.set(k, []); groups.get(k).push({ a, b, trail: t.trail, from: t.from, to: t.target }); }
const arbor = new Map();
for (const [, g] of groups) for (const f of g) { // each fibre: arbor of ARBOR target cells nearest its end, wall cells first
  const end = f.trail[f.trail.length - 1], cand = [...Array(N).keys()].filter((i) => (role[i] === 'wall' && unit[i] === f.to) || (role[i] === 'centre' && centreUnit[i] === f.to)).sort((p, q) => (role[p] === 'wall' ? 0 : 1) - (role[q] === 'wall' ? 0 : 1) || dist(cells[p], end) - dist(cells[q], end));
  const near = cand.sort((p, q) => dist(cells[p], end) - dist(cells[q], end)).slice(0, ARBOR), L = pathLen(f.trail), delay = Math.max(1, Math.ceil(L / (3 * sp)));
  for (const b of near) { const k = f.a + '>' + b; if (!arbor.has(k)) arbor.set(k, { a: f.a, b, kind: 'fibre', weight: 0, delays: [], trail: [[cells[f.a][0], cells[f.a][1]], ...f.trail, [cells[b][0], cells[b][1]]], fromUnit: f.from, toUnit: f.to }); const e = arbor.get(k); e.weight++; e.delays.push(delay); } }
for (const e of arbor.values()) { e.delays.sort((p, q) => p - q); e.delay = e.delays[Math.floor(e.delays.length / 2)]; delete e.delays; edges.push(e); }
const OUTDIR = 'connectome-' + NET;
fs.mkdirSync(path.join(__dirname, OUTDIR), { recursive: true });
fs.writeFileSync(path.join(__dirname, OUTDIR, `s${seed}.json`), JSON.stringify({ source: `composite tissue s${seed}, budget ${BUDGET}, reach ${REACH} sp, C384 fibres`, sp, cells: cells.map((p, i) => ({ x: p[0], y: p[1], region: p[2], role: role[i], unit: unit[i] })), edges }));
const deg = new Array(N).fill(0); edges.filter((e) => e.kind === 'local').forEach((e) => { deg[e.a]++; deg[e.b]++; });
console.log(`s${seed}: ${edges.filter((e) => e.kind === 'local').length} local links (mean degree ${(deg.reduce((a, b) => a + b, 0) / N).toFixed(1)}) · ${edges.filter((e) => e.kind === 'fibre').length} fibre links`);

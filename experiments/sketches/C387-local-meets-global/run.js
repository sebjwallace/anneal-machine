// C387 · Local meets global: C386's unlike-first local wiring plus C384's routed fibres (one-prototype arm), each fibre ending on the target's wall or centre.
// node run.js <tissue 1|2> <wall|centre> → out/s<seed>-<ending>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, ENDING] = process.argv.slice(2), seed = Number(seedArg || 1);
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
const rng = makeRandom(38700001 + seed * 1000);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const role = cells.map((p) => (p[2] === 0 ? (p[3] === 1 ? 'centre' : 'wall') : p[2] === 1 ? 'ring' : 'other'));
// units as C385 and C386 (identical numbering to C381 to C384)
const unit = new Array(N).fill(-1); let U = 0;
for (const [reg, subs] of [[1, [0, 1, 2, 3]], [0, [1]]]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { m.forEach((j) => { unit[j] = U; }); U++; } } }
const centreUnit = unit.slice(); // unit of centre and ring cells only (before walls are given units)
for (let i = 0; i < N; i++) if (role[i] === 'wall') { let b = -1, bd = 3 * sp; for (let j = 0; j < N; j++) if (role[j] === 'centre' && unit[j] >= 0) { const d = dist(cells[i], cells[j]); if (d < bd) { bd = d; b = unit[j]; } } unit[i] = b; }
// local wiring: C386 unlike-first at reach 3 sp
const edges = new Set(), add = (i, j) => edges.add(i < j ? i + '-' + j : j + '-' + i), R = 3 * sp;
for (let i = 0; i < N; i++) {
  const c = []; for (let j = 0; j < N; j++) if (j !== i) { const d = dist(cells[i], cells[j]); if (d < R) c.push([d, j]); } c.sort((a, b) => a[0] - b[0]);
  let pick = []; if (role[i] === 'centre' || role[i] === 'wall') { const other = role[i] === 'centre' ? 'wall' : 'centre'; pick = c.filter(([, j]) => role[j] === other).slice(0, 3).map(([, j]) => j); }
  for (const [, j] of c) { if (pick.length >= 6) break; if (!pick.includes(j)) pick.push(j); }
  pick.forEach((j) => add(i, j));
}
const localKeys = new Set(edges);
// fibres from C384's one-prototype arm
const F = JSON.parse(fs.readFileSync(path.join(__dirname, `../C384-prototypes-with-matching/out/s${seed}-scouts.json`)));
const nearest = (p, ok) => { let b = -1, bd = Infinity; for (let i = 0; i < N; i++) if (ok(i)) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return [b, bd]; };
const fibres = [];
for (const t of F.conns) { if (t.target < 0) continue;
  const [a] = nearest(t.trail[0], (i) => role[i] === 'centre' && centreUnit[i] === t.from), end = t.trail[t.trail.length - 1];
  let [b, bd] = ENDING === 'wall' ? nearest(end, (i) => role[i] === 'wall' && unit[i] === t.target) : [-1, Infinity];
  if (b < 0 || bd > 3 * sp) [b] = nearest(end, (i) => role[i] === 'centre' && centreUnit[i] === t.target);
  if (a >= 0 && b >= 0) { add(a, b); fibres.push({ from: t.from, to: t.target, a, b, trail: t.trail }); } }
const E = [...edges].map((k) => k.split('-').map(Number)), adj = Array.from({ length: N }, () => []), adjLocal = Array.from({ length: N }, () => []);
for (const [a, b] of E) { adj[a].push(b); adj[b].push(a); if (localKeys.has(a < b ? a + '-' + b : b + '-' + a)) { adjLocal[a].push(b); adjLocal[b].push(a); } }
function bfs(A, srcs) { const d = new Int32Array(N).fill(-1), q = [...srcs]; srcs.forEach((s) => { d[s] = 0; }); let h = 0; while (h < q.length) { const x = q[h++]; for (const y of A[x]) if (d[y] < 0) { d[y] = d[x] + 1; q.push(y); } } return d; }
const fibreSet = new Set(fibres.map((f) => (f.a < f.b ? f.a + '-' + f.b : f.b + '-' + f.a)));
const pairs = [...new Set(fibres.map((f) => f.from + '>' + f.to))].map((k) => k.split('>').map(Number));
const hops = [], hopsLocal = [];
for (const [u, v] of pairs) { const src = [...Array(N).keys()].filter((i) => role[i] === 'centre' && centreUnit[i] === u), dst = [...Array(N).keys()].filter((i) => role[i] === 'centre' && centreUnit[i] === v);
  const d = bfs(adj, src), dl = bfs(adjLocal, src); hops.push(Math.min(...dst.map((i) => (d[i] < 0 ? 1e9 : d[i])))); hopsLocal.push(Math.min(...dst.map((i) => (dl[i] < 0 ? 1e9 : dl[i])))); }
const med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };
// clustering and mean path length (as C386)
const nbset = adj.map((l) => new Set(l)); let cc = 0, ccn = 0; for (let i = 0; i < N; i++) { const nb = adj[i]; if (nb.length < 2) continue; let t = 0; for (let x = 0; x < nb.length; x++) for (let y = x + 1; y < nb.length; y++) if (nbset[nb[x]].has(nb[y])) t++; cc += t / (nb.length * (nb.length - 1) / 2); ccn++; }
let tot = 0, cnt = 0; for (let s = 0; s < 300; s++) { const src = Math.floor(rng.next() * N), d = bfs(adj, [src]); for (let i = 0; i < N; i++) if (i !== src && d[i] >= 0) { tot += d[i]; cnt++; } }
const res = { seed, ending: ENDING, fibres: fibres.length, fibreEdges: fibreSet.size, pairs: pairs.length, medHops: med(hops), medHopsLocal: med(hopsLocal), hops, hopsLocal, clustering: +(cc / ccn).toFixed(3), pathLength: +(tot / cnt).toFixed(2), E, localCount: localKeys.size, fibresOut: fibres, role, unit, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${ENDING}.json`), JSON.stringify(res));
console.log(`s${seed} ${ENDING} · fibres ${fibres.length} (${fibreSet.size} distinct edges) · unit pairs ${pairs.length} · centre-to-centre hops median ${res.medHops} (local only ${res.medHopsLocal}) · all ${hops.join(',')} vs ${hopsLocal.join(',')} · clustering ${res.clustering} · mean path ${res.pathLength}`);

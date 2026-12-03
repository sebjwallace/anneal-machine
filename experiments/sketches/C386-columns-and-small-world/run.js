// C386 · Columns and a small world. Local wiring on the frozen composite tissue (touch, or unlike-first for centre and wall cells), with or without C384's long-range bundles;
// readings: centre-wall edges, inside share, clustering, mean path length, small-world index. node run.js <tissue 1|2> <touch|unlike> <local|bundles> → out/s<seed>-<rule>-<global>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, RULE, GLOBAL] = process.argv.slice(2), seed = Number(seedArg || 1), RK = 3;
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
const rng = makeRandom(38600001 + seed * 1000);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const role = cells.map((p) => (p[2] === 0 ? (p[3] === 1 ? 'centre' : 'wall') : p[2] === 1 ? 'ring' : 'other'));
// units as C385
const unit = new Array(N).fill(-1); let U = 0;
for (const [reg, subs] of [[1, [0, 1, 2, 3]], [0, [1]]]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { m.forEach((j) => { unit[j] = U; }); U++; } } }
for (let i = 0; i < N; i++) if (role[i] === 'wall') { let b = -1, bd = 3 * sp; for (let j = 0; j < N; j++) if (role[j] === 'centre' && unit[j] >= 0) { const d = dist(cells[i], cells[j]); if (d < bd) { bd = d; b = unit[j]; } } unit[i] = b; }
// local wiring
const edges = new Set(), add = (i, j) => edges.add(i < j ? i + '-' + j : j + '-' + i), R = RK * sp;
for (let i = 0; i < N; i++) {
  const c = []; for (let j = 0; j < N; j++) if (j !== i) { const d = dist(cells[i], cells[j]); if (d < R) c.push([d, j]); } c.sort((a, b) => a[0] - b[0]);
  let pick = [];
  if (RULE === 'unlike' && (role[i] === 'centre' || role[i] === 'wall')) { const other = role[i] === 'centre' ? 'wall' : 'centre'; pick = c.filter(([, j]) => role[j] === other).slice(0, 3).map(([, j]) => j); }
  for (const [, j] of c) { if (pick.length >= 6) break; if (!pick.includes(j)) pick.push(j); }
  pick.forEach((j) => add(i, j));
}
const localEdges = edges.size;
// long-range bundles from C384's control connections (unit numbering identical: same unit procedure on the same tissue)
let longEdges = 0;
if (GLOBAL === 'bundles') {
  const C = JSON.parse(fs.readFileSync(path.join(__dirname, `../C384-prototypes-with-matching/out/s${seed}-control.json`)));
  const nearestCell = (p, filter) => { let b = -1, bd = Infinity; for (let i = 0; i < N; i++) if (!filter || filter(i)) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return b; };
  for (const t of C.conns) { if (t.target < 0) continue; const a = nearestCell(t.trail[0], (i) => role[i] === 'centre'), b = nearestCell(t.trail[t.trail.length - 1]); if (a >= 0 && b >= 0 && a !== b) { const before = edges.size; add(a, b); if (edges.size > before) longEdges++; } }
}
const E = [...edges].map((k) => k.split('-').map(Number)), adj = Array.from({ length: N }, () => []); for (const [a, b] of E) { adj[a].push(b); adj[b].push(a); }
// readings: red units
const redUnitEdges = E.filter(([a, b]) => (role[a] === 'centre' || role[a] === 'wall') && (role[b] === 'centre' || role[b] === 'wall') && unit[a] >= 0 && unit[b] >= 0);
const centreWall = redUnitEdges.filter(([a, b]) => role[a] !== role[b] && unit[a] === unit[b]).length, inside = redUnitEdges.filter(([a, b]) => unit[a] === unit[b]).length / Math.max(1, redUnitEdges.length);
// clustering, largest component, path length
const nbset = adj.map((l) => new Set(l)); let cc = 0, ccn = 0;
for (let i = 0; i < N; i++) { const nb = adj[i]; if (nb.length < 2) continue; let t = 0; for (let x = 0; x < nb.length; x++) for (let y = x + 1; y < nb.length; y++) if (nbset[nb[x]].has(nb[y])) t++; cc += t / (nb.length * (nb.length - 1) / 2); ccn++; }
const comp = new Array(N).fill(-1); let best = -1, bestSize = 0, ncomp = 0;
for (let i = 0; i < N; i++) { if (comp[i] >= 0) continue; const q = [i]; comp[i] = ncomp; let n = 1; while (q.length) { const a = q.pop(); for (const b of adj[a]) if (comp[b] < 0) { comp[b] = ncomp; q.push(b); n++; } } if (n > bestSize) { bestSize = n; best = ncomp; } ncomp++; }
const members = [...Array(N).keys()].filter((i) => comp[i] === best); let tot = 0, cnt = 0;
for (let s = 0; s < 300; s++) { const src = members[Math.floor(rng.next() * members.length)], d = new Int32Array(N).fill(-1); d[src] = 0; const q = [src]; let h = 0;
  while (h < q.length) { const a = q[h++]; for (const b of adj[a]) if (d[b] < 0) { d[b] = d[a] + 1; q.push(b); } } for (const m of members) if (m !== src) { tot += d[m]; cnt++; } }
const C = cc / Math.max(1, ccn), L = tot / cnt, n = bestSize, k = 2 * E.length / N, Cr = k / n, Lr = Math.log(n) / Math.log(k), sigma = (C / Cr) / (L / Lr);
const res = { seed, rule: RULE, global: GLOBAL, localEdges, longEdges, centreWall, inside: +inside.toFixed(3), clustering: +C.toFixed(3), pathLength: +L.toFixed(2), component: n, meanDegree: +k.toFixed(2), sigma: +sigma.toFixed(2), E, role, unit, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${RULE}-${GLOBAL}.json`), JSON.stringify(res));
console.log(`s${seed} ${RULE} ${GLOBAL} · local edges ${localEdges} · long ${longEdges} · centre-wall ${centreWall} · inside ${res.inside} · clustering ${res.clustering} · path ${res.pathLength} hops (component ${n}) · σ ${res.sigma}`);

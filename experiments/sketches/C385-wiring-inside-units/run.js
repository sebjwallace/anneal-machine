// C385 · Wiring inside units. On the frozen composite tissue every cell connects (undirected) to its 6 nearest eligible cells within reach r: by touch only, or by a role table.
// node run.js <tissue 1|2> <touch|table> <reach in sp> → out/s<seed>-<rule>-r<reach>.json
'use strict';
const fs = require('fs'), path = require('path');
const [seedArg, RULE, rArg] = process.argv.slice(2), seed = Number(seedArg || 1), RK = Number(rArg || 1.5);
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const T2 = 2 * Math.PI;
// roles
const role = cells.map((p) => (p[2] === 0 ? (p[3] === 1 ? 'centre' : 'wall') : p[2] === 1 ? 'ring' : 'other'));
// units as C381: centre clusters and ring clusters (same sub-kind, linked within 1.1 sp, at least 6 cells); walls to the unit of the nearest centre cell within 3 sp
const unit = new Array(N).fill(-1); let U = 0;
for (const [reg, subs] of [[1, [0, 1, 2, 3]], [0, [1]]]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { m.forEach((j) => { unit[j] = U; }); U++; } } }
for (let i = 0; i < N; i++) if (role[i] === 'wall') { let b = -1, bd = 3 * sp; for (let j = 0; j < N; j++) if (role[j] === 'centre' && unit[j] >= 0) { const d = dist(cells[i], cells[j]); if (d < bd) { bd = d; b = unit[j]; } } unit[i] = b; }
// eligibility
const eligible = (i, j) => { if (RULE === 'touch') return true; const a = role[i], b = role[j];
  if (a === 'other' || b === 'other') return false;
  if (a === 'ring' || b === 'ring') return a === 'ring' && b === 'ring' && cells[i][3] === cells[j][3];
  return true; }; // centre-centre, centre-wall, wall-wall
// each cell picks its 6 nearest eligible cells within reach; edges undirected (union)
const edges = new Set(), R = RK * sp;
for (let i = 0; i < N; i++) { const c = []; for (let j = 0; j < N; j++) if (j !== i) { const d = dist(cells[i], cells[j]); if (d < R && eligible(i, j)) c.push([d, j]); } c.sort((a, b) => a[0] - b[0]); for (const [, j] of c.slice(0, 6)) edges.add(i < j ? i + '-' + j : j + '-' + i); }
const E = [...edges].map((k) => k.split('-').map(Number));
// readings
const adj = Array.from({ length: N }, () => new Set()); for (const [a, b] of E) { adj[a].add(b); adj[b].add(a); }
const inUnits = E.filter(([a, b]) => unit[a] >= 0 && unit[b] >= 0), inside = inUnits.filter(([a, b]) => unit[a] === unit[b]).length / Math.max(1, inUnits.length);
let cc = 0, ccn = 0; for (let i = 0; i < N; i++) { const nb = [...adj[i]]; if (nb.length < 2) continue; let t = 0; for (let x = 0; x < nb.length; x++) for (let y = x + 1; y < nb.length; y++) if (adj[nb[x]].has(nb[y])) t++; cc += t / (nb.length * (nb.length - 1) / 2); ccn++; }
// modularity over cells in units, with units as communities
const m2 = inUnits.length * 2, deg = new Map(); for (const [a, b] of inUnits) { deg.set(a, (deg.get(a) || 0) + 1); deg.set(b, (deg.get(b) || 0) + 1); }
let Q = 0; const degByUnit = new Map(); for (const [i, k] of deg) degByUnit.set(unit[i], (degByUnit.get(unit[i]) || 0) + k);
const insideCount = inUnits.filter(([a, b]) => unit[a] === unit[b]).length; Q = insideCount / (m2 / 2) - [...degByUnit.values()].reduce((s, k) => s + (k / m2) ** 2, 0);
const kindOf = ([a, b]) => { if (unit[a] >= 0 && unit[b] >= 0 && unit[a] !== unit[b]) return 'cross-unit'; if (unit[a] < 0 || unit[b] < 0) return 'outside units'; const r = [role[a], role[b]].sort().join('-'); return r; };
const kinds = {}; for (const e of E) { const k = kindOf(e); kinds[k] = (kinds[k] || 0) + 1; }
const crossWallWall = E.filter((e) => kindOf(e) === 'cross-unit' && role[e[0]] === 'wall' && role[e[1]] === 'wall').length / Math.max(1, kinds['cross-unit'] || 0);
const res = { seed, rule: RULE, reach: RK, sp, units: U, edges: E.length, insideShare: +inside.toFixed(3), modularity: +Q.toFixed(3), clustering: +(cc / Math.max(1, ccn)).toFixed(3), kinds, crossWallWall: +crossWallWall.toFixed(3), E, role, unit, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${RULE}-r${RK}.json`), JSON.stringify(res));
console.log(`s${seed} ${RULE} r${RK} · units ${U} · edges ${E.length} · inside ${res.insideShare} · modularity ${res.modularity} · clustering ${res.clustering} · cross-unit wall-wall ${res.crossWallWall} · ${JSON.stringify(kinds)}`);

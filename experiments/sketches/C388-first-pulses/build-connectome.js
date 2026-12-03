// C388 · Build a connectome from grown wiring (C387, wall endings): a table of cells and connections, generated, never edited by hand.
// cells: { x, y, region, role, unit }; edges: { a, b, kind: 'local' | 'fibre', weight, delay, trail } (undirected; a fibre's weight = how many grown fibres join that pair of cells;
// delay = steps to cross: local links 1; fibres ceil(length / (3 sp)), signals moving 3 spacings per step, about one local link per step). node build-connectome.js <tissue> → connectome/s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const seed = Number(process.argv[2] || 1);
const R = JSON.parse(fs.readFileSync(path.join(__dirname, `../C387-local-meets-global/out/s${seed}-wall.json`)));
const wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
let sp = 0; const N = R.cells.length; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(R.cells[i], R.cells[j])); sp += m; } sp /= N;
const cells = R.cells.map((p, i) => ({ x: p[0], y: p[1], region: p[2], role: R.role[i], unit: R.unit[i] }));
const edges = R.E.slice(0, R.localCount).map(([a, b]) => ({ a, b, kind: 'local', weight: 1, delay: 1, trail: null }));
const pathLen = (tr) => tr.slice(1).reduce((s, q, i) => s + dist(q, tr[i]), 0);
const groups = new Map(); for (const f of R.fibresOut) { const k = f.a < f.b ? f.a + '-' + f.b : f.b + '-' + f.a; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f); }
for (const [, fs_] of groups) { fs_.sort((p, q) => pathLen(p.trail) - pathLen(q.trail)); const f = fs_[Math.floor(fs_.length / 2)], L = pathLen(f.trail) + dist(f.trail[f.trail.length - 1], R.cells[f.b]);
  edges.push({ a: f.a, b: f.b, kind: 'fibre', weight: fs_.length, delay: Math.max(1, Math.ceil(L / (3 * sp))), trail: [[R.cells[f.a][0], R.cells[f.a][1]], ...f.trail, [R.cells[f.b][0], R.cells[f.b][1]]], fromUnit: f.from, toUnit: f.to }); }
fs.mkdirSync(path.join(__dirname, 'connectome'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'connectome', `s${seed}.json`), JSON.stringify({ source: `C387 s${seed} wall endings`, sp, cells, edges }));
const fib = edges.filter((e) => e.kind === 'fibre');
console.log(`s${seed}: ${cells.length} cells · ${edges.length - fib.length} local · ${fib.length} fibre edges (weights ${fib.map((e) => e.weight).join(',')}; delays ${fib.map((e) => e.delay).join(',')})`);

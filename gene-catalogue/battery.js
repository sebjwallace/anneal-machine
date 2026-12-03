// Gene catalogue · test battery. node battery.js <gene> → catalogue/<gene>/entry.json and runs.json (states for thumbnails).
// Tests: three starts in the standard world (wrapped unit box) and one start in a disc of the same area with a smooth soft wall (same density, different boundary).
// Metrics (provisional; see README): settling, type (object or material), repeatability across starts, composability (disc against box), and a descriptor of the phenotype.
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('./engine.js');
const { makeRandom } = require('./lab/random.js');
const name = process.argv[2], g = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes', name + '.json')));
const BOX = { kind: 'box', side: 1 }, DISC = { kind: 'disc', radius: Math.sqrt(1 / Math.PI) };
const seedOf = (k) => 70000001 + [...name].reduce((p, c) => p + c.charCodeAt(0), 0) * 97 + k * 1000;

const { describe, similarity } = require('./metrics.js');
const t0 = Date.now(), runs = [], descs = [], RESCORE = process.argv[3] === '--rescore';
const dir = path.join(__dirname, 'catalogue', name);
if (RESCORE) { // recompute readings from saved states (no new runs); settling kept from the previous entry
  const old = JSON.parse(fs.readFileSync(path.join(dir, 'entry.json'))), saved = JSON.parse(fs.readFileSync(path.join(dir, 'runs.json')));
  for (const r of saved) { const N0 = r.p.length, wrapped = r.world === 'box', side = r.side || 1, wrap = wrapped ? (d) => d - side * Math.round(d / side) : (d) => d;
    const w = { N: N0, x: Float64Array.from(r.p, (q) => q[0]), y: Float64Array.from(r.p, (q) => q[1]), kind: Uint8Array.from(r.p, (q) => q[2]), th: Float64Array.from(r.p, (q) => q[3]), u: Float64Array.from(r.p, (q) => q[4]), wrap, wrapped, side, R: r.R, settled: false, steps: null };
    runs.push({ world: r.world, start: r.start, w }); }
  runs.forEach((r, k) => { const st = k < 3 ? old.settleSteps[k] : old.discSettled; r.w.settled = st !== null; r.w.steps = st; });
} else {
  for (const k of [1, 2, 3]) { const w = express(g, BOX, makeRandom(seedOf(k))); runs.push({ world: 'box', start: k, w }); }
  { const w = express(g, DISC, makeRandom(seedOf(9))); runs.push({ world: 'disc', start: 9, w }); }
}
for (const r of runs) descs.push(describe(r.w, g));
const N = runs[0].w.N, box = descs.slice(0, 3), disc = descs[3];
let rep = 0; for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) rep += similarity(box[a], box[b], N); rep /= 3;
const comp = box.reduce((t, d) => t + similarity(d, disc, N), 0) / 3;
const objects = box.filter((d) => d.largestShare >= 0.6).length, type = objects >= 2 ? 'object' : 'material';
const settleSteps = runs.slice(0, 3).map((r) => (r.w.settled ? r.w.steps : null));
const entry = { gene: name, from: g.from, type, repeatability: +rep.toFixed(2), composability: +comp.toFixed(2), settled: settleSteps.filter((q) => q !== null).length + ' of 3', settleSteps, discSettled: runs[3].w.settled ? runs[3].w.steps : null,
  descriptors: { box, disc }, seconds: RESCORE ? JSON.parse(fs.readFileSync(path.join(dir, 'entry.json'))).seconds : Math.round((Date.now() - t0) / 1000), tested: new Date().toISOString().slice(0, 10), battery: 'v0 (3 starts in a wrapped unit box; 1 in a disc of equal area with a smooth soft wall)' };
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.json'), JSON.stringify(entry, null, 1));
if (!RESCORE) fs.writeFileSync(path.join(dir, 'runs.json'), JSON.stringify(runs.map((r) => ({ world: r.world, start: r.start, side: r.w.side, R: r.w.R, p: Array.from({ length: r.w.N }, (_, i) => [+r.w.x[i].toFixed(4), +r.w.y[i].toFixed(4), r.w.kind[i], +r.w.th[i].toFixed(3), +r.w.u[i].toFixed(3)]) }))));
console.log(`${name.padEnd(16)} ${type.padEnd(8)} repeatability ${entry.repeatability} · composability ${entry.composability} · settled ${entry.settled} (${settleSteps.join(', ')}) · disc ${entry.discSettled} · ${entry.seconds} s`);

// Gene catalogue · a small search (not exhaustive). Generates candidate genes from two families and runs a quick battery on each: two starts in the box and one in the disc, 200 particles, cap 2,000 steps.
// node search.js <from> <to> → search/results-<from>-<to>.json and search/genes/cand-XX.json; states to search/runs/cand-XX.json.
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('./engine.js'), { describe, similarity, structure } = require('./metrics.js'), { makeRandom } = require('./lab/random.js');
const [from, to] = process.argv.slice(2).map(Number), D = path.join(__dirname, 'search');
for (const sub of ['genes', 'runs']) fs.mkdirSync(path.join(D, sub), { recursive: true });
const P = { strength: 5, radius: 0.035 };
function candidate(k) {
  const r = makeRandom(80000001 + k * 1000), K = 3 + Math.floor(r.next() * 3);
  if (k % 2 === 0) { // smooth ladder family (body plans): reaches from 0.3 down to 0.04, table −1 to 1 plus 0.3
    const reach = Array.from({ length: K }, (_, i) => 0.3 * Math.pow(0.04 / 0.3, i / (K - 1))), table = [];
    for (let a = 0; a < K; a++) table.push(new Array(K).fill(0)); for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * r.next() - 1 + 0.3)); table[a][b] = table[b][a] = +v.toFixed(3); }
    return { name: `cand-${String(k).padStart(2, '0')}`, from: 'search: smooth ladder family', kinds: K, count: 200, steps: 2000, personal: P, exp: { reach: reach.map((q) => +q.toFixed(4)), table } };
  }
  // hard-edged family with orientation: own-kind pull with a random facing (one- or two-lobed) or alignment; cross-kind weak pull or push beyond contact, sometimes oriented
  const pairs = [];
  for (let a = 0; a < K; a++) { const t = { shape: 'tri', a: +(0.5 + r.next() * 0.5).toFixed(3), lo: 0.035, hi: +(0.07 + r.next() * 0.06).toFixed(3) }, o = r.next();
    if (o < 0.4) { const ang = Math.round(r.next() * 4) * 45; t.face = [ang, ang]; t.lobes = r.next() < 0.5 ? 1 : 2; } else if (o < 0.7) { t.align = Math.round(r.next() * 2) * 90; t.alobes = r.next() < 0.5 ? 1 : 2; }
    pairs.push({ of: [a, a], terms: [t] }); }
  for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const t = { shape: 'tri', a: +((r.next() < 0.6 ? 1 : -1) * (0.03 + r.next() * 0.3)).toFixed(3), lo: 0.07, hi: +(0.14 + r.next() * 0.1).toFixed(3) };
    if (r.next() < 0.3) { const ang = Math.round(r.next() * 4) * 45; t.face = [ang, ang]; t.lobes = r.next() < 0.5 ? 1 : 2; } pairs.push({ of: [a, b], terms: [t] }); }
  return { name: `cand-${String(k).padStart(2, '0')}`, from: 'search: hard-edged oriented family', kinds: K, count: 200, steps: 2000, personal: P, pairs };
}
const out = [];
for (let k = from; k < to; k++) {
  const g = candidate(k), t0 = Date.now(); fs.writeFileSync(path.join(D, 'genes', g.name + '.json'), JSON.stringify(g, null, 1));
  const runs = [express(g, { kind: 'box', side: 1 }, makeRandom(81000001 + k * 1000)), express(g, { kind: 'box', side: 1 }, makeRandom(81000501 + k * 1000)), express(g, { kind: 'disc', radius: Math.sqrt(1 / Math.PI) }, makeRandom(81000901 + k * 1000))];
  const ds = runs.map((w) => describe(w, g)), N = runs[0].N, st = ds.slice(0, 2).map((d) => structure(d, g));
  const res = { name: g.name, family: g.from, kinds: g.kinds, type: ds.slice(0, 2).filter((d) => d.largestShare >= 0.6).length >= 1 ? 'object' : 'material', repeatability: +similarity(ds[0], ds[1], N).toFixed(2),
    composability: +((similarity(ds[0], ds[2], N) + similarity(ds[1], ds[2], N)) / 2).toFixed(2), settled: runs.filter((w) => w.settled).length, settleSteps: runs.map((w) => (w.settled ? w.steps : null)),
    structure: +((st[0].score + st[1].score) / 2).toFixed(2), structureKind: st[0].kind, parts: st[0].parts, seconds: Math.round((Date.now() - t0) / 1000) };
  res.overall = +(res.structure * res.repeatability * res.composability * (0.5 + 0.5 * res.settled / 3)).toFixed(3);
  fs.writeFileSync(path.join(D, 'runs', g.name + '.json'), JSON.stringify(runs.map((w, i) => ({ world: i < 2 ? 'box' : 'disc', start: i + 1, side: w.side, R: w.R, p: Array.from({ length: w.N }, (_, j) => [+w.x[j].toFixed(4), +w.y[j].toFixed(4), w.kind[j], +w.th[j].toFixed(3), +w.u[j].toFixed(3)]) }))));
  out.push(res); console.log(`${g.name} ${res.type.padEnd(8)} structure ${res.structure} (${res.structureKind}) · repeat ${res.repeatability} · compose ${res.composability} · settled ${res.settled}/3 · overall ${res.overall} · ${res.seconds} s`);
}
fs.writeFileSync(path.join(D, `results-${from}-${to}.json`), JSON.stringify(out, null, 1));

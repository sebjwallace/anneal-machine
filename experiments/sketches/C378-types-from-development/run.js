// C378 · Types from development (C377's wiring; unit types from position (a signal from one side, on the cell graph) or from neighbours (lateral inhibition between units)). See hypothesis.md.
// node run.js <tissue 1|2> <position2|position3|neighbours> → out/s<seed>-<mode>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, mode] = process.argv.slice(2), seed = Number(seedArg || 1), LK = 6, K = mode === 'position3' ? 3 : 2, scheme = K === 3 ? 'cycle' : 'pairs';
const T = JSON.parse(fs.readFileSync(path.join(__dirname, `../C375-modules-carry-their-size/out/N1600-w1-s${seed}.json`))), sp = T.sp, L = LK * sp;
const rng = makeRandom(37800001 + seed * 1000 + ['position2', 'position3', 'neighbours'].indexOf(mode) * 100);
const wrap = (d) => d - Math.round(d), cells = T.cells, N = cells.length;
// units: core clusters of at least 3 cells
const core = [...Array(N).keys()].filter((i) => cells[i][2] === 0), lab = new Map(); const clusters = [];
const dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
for (const i of core) { if (lab.has(i)) continue; const q = [i], m = [i]; lab.set(i, clusters.length); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && dist(cells[a], cells[b]) < 1.5 * sp) { lab.set(b, clusters.length); q.push(b); m.push(b); } } clusters.push(m); }
const units = clusters.filter((m) => m.length >= 3).map((m) => { const T2 = 2 * Math.PI; return { cells: m.map((i) => cells[i]), c: [Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][0]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][0]), 0)) / T2, Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][1]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][1]), 0)) / T2] }; });
const U = units.length;
// types from development
const T2c = 2 * Math.PI, gcx = Math.atan2(cells.reduce((t, p) => t + Math.sin(T2c * p[0]), 0), cells.reduce((t, p) => t + Math.cos(T2c * p[0]), 0)) / T2c;
const relx = cells.map((p) => wrap(p[0] - gcx)), xmin = Math.min(...relx), xmax = Math.max(...relx);
const type = new Array(U); let level = null, istate = null;
if (mode !== 'neighbours') { // a signal made at the left 10% of the tissue, spreading on the cell graph and fading
  const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(cells[i], cells[j]) < 1.6 * sp) { nb[i].push(j); nb[j].push(i); }
  const src = relx.map((v) => v < xmin + 0.1 * (xmax - xmin)); let m = cells.map((_, i) => (src[i] ? 1 : 0));
  for (let k = 0; k < 3000; k++) { const nm = m.map((v, i) => (src[i] ? 1 : v + 0.5 * ((nb[i].length ? nb[i].reduce((t, j) => t + m[j], 0) / nb[i].length : v) - v) - 0.002 * v)); m = nm; } // bounded
  level = units.map((u) => { const ids = clusters.filter((c) => c.length >= 3)[units.indexOf(u)]; return ids.reduce((t, i) => t + m[i], 0) / ids.length; });
  const th = K === 2 ? [Math.exp(-1.5)] : [Math.exp(-1), Math.exp(-2)];
  for (let u = 0; u < U; u++) type[u] = th.filter((t) => level[u] < t).length; // 0 nearest the source (A), then B, then C
} else { // lateral inhibition between neighbouring units
  const nd = units.map((u, i) => Math.min(...units.filter((_, j) => j !== i).map((v) => dist(u.c, v.c)))), mnd = nd.reduce((a, b) => a + b, 0) / U;
  const nbu = units.map((u, i) => units.map((v, j) => j).filter((j) => j !== i && dist(u.c, units[j].c) < 1.5 * mnd));
  istate = units.map(() => 0.1 + (rng.next() - 0.5) * 0.002);
  for (let k = 0; k < 2000; k++) { const I = istate.map((_, i) => (nbu[i].length ? nbu[i].reduce((t, j) => t + istate[j], 0) / nbu[i].length : 0)); istate = istate.map((v, i) => v + 0.05 * (1 / (1 + Math.pow(10 * I[i], 4)) - v)); } // bounded
  for (let u = 0; u < U; u++) type[u] = istate[u] > 0.5 ? 0 : 1;
}
const seeks = (t) => (t + 1) % K;
// gradient of a unit's field at p: sum over its core cells of exp(-d/L), pointing towards each cell
function grad(u, p) { let gx = 0, gy = 0; for (const q of units[u].cells) { const dx = wrap(q[0] - p[0]), dy = wrap(q[1] - p[1]), d = Math.hypot(dx, dy) || 1e-9, f = Math.exp(-d / L) / L; gx += f * dx / d; gy += f * dy / d; } return [gx, gy]; }
const inTissue = (p) => cells.some((q) => dist(p, q) < 2 * sp);
const STEP = 0.5 * sp, MAXSTEPS = 600, tips = [];
for (let u = 0; u < U; u++) { const a0 = 2 * Math.PI * rng.next();
  for (let k = 0; k < 3; k++) { let h = a0 + k * 2 * Math.PI / 3, p = [...units[u].c]; const trail = [[...p]]; let target = -1, steps = 0;
    for (; steps < MAXSTEPS; steps++) { // iteration limit
      let gx = 0, gy = 0; for (let v = 0; v < U; v++) { if (v !== u && type[v] !== seeks(type[u])) continue; const g = grad(v, p); if (v === u) { gx -= g[0]; gy -= g[1]; } else { gx += g[0]; gy += g[1]; } }
      const gm = Math.hypot(gx, gy); if (gm > 0) { const want = Math.atan2(gy, gx); let dh = want - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += 0.3 * dh; }
      h += (rng.next() - 0.5) * (20 * Math.PI / 180);
      let np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)], tries = 0;
      while (!inTissue(np) && tries < 12) { h += Math.PI / 6; np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)]; tries++; }
      p = [((np[0] % 1) + 1) % 1, ((np[1] % 1) + 1) % 1]; trail.push([+p[0].toFixed(5), +p[1].toFixed(5)]);
      for (let v = 0; v < U && target < 0; v++) if (v !== u && units[v].cells.some((q) => dist(p, q) < sp)) target = v;
      if (target >= 0) break;
    }
    tips.push({ from: u, target, steps: steps + 1, trail });
  } }
// readings
const near3 = (u) => units.map((v, i) => [dist(units[u].c, v.c), i]).filter((p) => p[1] !== u).sort((a, b) => a[0] - b[0]).slice(0, 3).map((p) => p[1]);
const chance = units.reduce((t, _, u) => t + near3(u).filter((v) => type[v] === seeks(type[u])).length / 3, 0) / U;
const conn = tips.filter((t) => t.target >= 0), share = conn.length / tips.length;
const rank = conn.map((t) => { const ds = units.map((v, i) => [dist(units[t.from].c, v.c), i]).filter((p) => p[1] !== t.from).sort((a, b) => a[0] - b[0]); return ds.findIndex((p) => p[1] === t.target) + 1; });
const rankHist = [1, 2, 3, 4].map((r) => rank.filter((v) => (r < 4 ? v === r : v >= 4)).length);
const pathLen = (tr) => tr.slice(1).reduce((s, p, i) => s + dist(p, tr[i]), 0);
const tort = conn.map((t) => pathLen(t.trail) / Math.max(1e-9, dist(t.trail[0], t.trail[t.trail.length - 1]))).sort((a, b) => a - b), medTort = tort.length ? tort[Math.floor(tort.length / 2)] : null;
const pairs = new Set(conn.map((t) => [Math.min(t.from, t.target), Math.max(t.from, t.target)].join('-'))), directed = new Set(conn.map((t) => t.from + '>' + t.target));
const both = [...pairs].filter((k) => { const [a, b] = k.split('-'); return directed.has(a + '>' + b) && directed.has(b + '>' + a); }).length;
const touched = new Set(conn.flatMap((t) => [t.from, t.target])).size;
// crossings: segments of different connected threads that intersect (unwrapped locally)
const segs = conn.map((t) => t.trail.slice(1).map((p, i) => [t.trail[i], p]));
function crossSeg(a, b) { const [p, q] = a, [r, s] = b; const o = (A, B, C) => Math.sign(wrap(B[0] - A[0]) * wrap(C[1] - A[1]) - wrap(B[1] - A[1]) * wrap(C[0] - A[0])); return o(p, q, r) !== o(p, q, s) && o(r, s, p) !== o(r, s, q) && dist(p, r) < 4 * STEP; }
let crossings = 0, nearPairs = 0;
for (let a = 0; a < segs.length; a++) for (let b = a + 1; b < segs.length; b++) { if (conn[a].from === conn[b].from) continue; let near = false, cr = false;
  for (const s1 of segs[a]) { for (const s2 of segs[b]) { if (dist(s1[0], s2[0]) < 3 * sp) near = true; if (crossSeg(s1, s2)) { cr = true; break; } } if (cr) break; }
  if (near) nearPairs++; if (cr) crossings++; }
const spec = conn.filter((t) => type[t.target] === seeks(type[t.from])).length / Math.max(1, conn.length);
const inCount = {}; for (const t of conn) inCount[t.target] = (inCount[t.target] || 0) + 1; const ind = Object.values(inCount).sort((a, b) => b - a), top2 = ind.length > 1 ? (ind[0] + ind[1]) / conn.length : 1;
const ux = units.map((u) => wrap(u.c[0] - gcx)), nnUnit = units.map((u, i) => units.map((v, j) => [dist(u.c, v.c), j]).filter((p) => p[1] !== i).sort((a, b) => a[0] - b[0])[0][1]);
const unlikeNN = +(units.filter((_, i) => type[i] !== type[nnUnit[i]]).length / U).toFixed(3);
const bandOrder = K > 1 ? +(units.filter((_, i) => units.every((__, j) => type[i] >= type[j] || ux[i] < ux[j])).length / U).toFixed(3) : null; // share of units with no lower-type unit to their left... (order check)
const lengthOf = (t) => dist(units[t.from].c, units[t.target].c) / sp;
const med = (a) => { const b = [...a].sort((p, q) => p - q); return b.length ? +b[Math.floor(b.length / 2)].toFixed(1) : null; };
const lenAll = med(conn.map(lengthOf)), lenByKind = [0, 1, 2].slice(0, K).map((t) => med(conn.filter((c) => type[c.from] === t && type[c.target] === seeks(t)).map(lengthOf)));
const typeCounts = [0, 1, 2].slice(0, K).map((t) => type.filter((v) => v === t).length);
const res = { mode, level, istate, unlikeNN, bandOrder, lenAll, lenByKind, typeCounts, scheme: K === 3 ? 'cycle' : 'pairs', type, specificity: +spec.toFixed(3), chance: +chance.toFixed(3), top2: +top2.toFixed(3), seed, reach: LK, sp, units: U, tips: tips.length, connectShare: +share.toFixed(3), rankHist, medTort: medTort && +medTort.toFixed(2), pairs: pairs.size, bothWays: both, unitsTouched: touched, crossings, nearPairs,
  unitCentres: units.map((u) => u.c), tipsOut: tips, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${mode}.json`), JSON.stringify(res));
console.log(`s${seed} ${mode} · types ${typeCounts.join('/')} · unlike nearest ${unlikeNN} · median length ${lenAll} sp (by kind ${lenByKind.join('/')}) · specificity ${res.specificity} (chance ${res.chance}) · top two ${res.top2} · units ${U} · tips ${tips.length} · connected ${res.connectShare} · target rank 1/2/3/4+ ${rankHist.join('/')} · median tortuosity ${res.medTort} · pairs ${pairs.size} (both ways ${both}) · units touched ${touched}/${U} · crossings ${crossings} of ${nearPairs} nearby thread pairs`);

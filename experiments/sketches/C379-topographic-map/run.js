// C379 · A topographic map (C378's setting; sources in the left half, targets in the right half; a graded tag from a top-edge signal; tips weight targets by tag match). See hypothesis.md.
// node run.js <tissue 1|2> <matched|control> → out/s<seed>-<mode>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, mode] = process.argv.slice(2), seed = Number(seedArg || 1), LK = 6, K = 2, scheme = 'map', SIG = 0.5;
const T = JSON.parse(fs.readFileSync(path.join(__dirname, `../C375-modules-carry-their-size/out/N1600-w1-s${seed}.json`))), sp = T.sp, L = LK * sp;
const rng = makeRandom(37800001 + seed * 1000 + ['matched', 'control', 'inverted'].indexOf(mode) * 100 + 9);
const wrap = (d) => d - Math.round(d), cells = T.cells, N = cells.length;
// units: core clusters of at least 3 cells
const core = [...Array(N).keys()].filter((i) => cells[i][2] === 0), lab = new Map(); const clusters = [];
const dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
for (const i of core) { if (lab.has(i)) continue; const q = [i], m = [i]; lab.set(i, clusters.length); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && dist(cells[a], cells[b]) < 1.5 * sp) { lab.set(b, clusters.length); q.push(b); m.push(b); } } clusters.push(m); }
const units = clusters.filter((m) => m.length >= 3).map((m) => { const T2 = 2 * Math.PI; return { cells: m.map((i) => cells[i]), c: [Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][0]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][0]), 0)) / T2, Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][1]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][1]), 0)) / T2] }; });
const U = units.length;
// two sheets and a graded tag
const T2c = 2 * Math.PI, gcx = Math.atan2(cells.reduce((t, p) => t + Math.sin(T2c * p[0]), 0), cells.reduce((t, p) => t + Math.cos(T2c * p[0]), 0)) / T2c, gcy = Math.atan2(cells.reduce((t, p) => t + Math.sin(T2c * p[1]), 0), cells.reduce((t, p) => t + Math.cos(T2c * p[1]), 0)) / T2c;
const rely = cells.map((p) => wrap(p[1] - gcy)), ymin = Math.min(...rely), ymax = Math.max(...rely);
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(cells[i], cells[j]) < 1.6 * sp) { nb[i].push(j); nb[j].push(i); }
const src = rely.map((v) => v < ymin + 0.1 * (ymax - ymin)); let m = cells.map((_, i) => (src[i] ? 1 : 0));
for (let k = 0; k < 3000; k++) m = m.map((v, i) => (src[i] ? 1 : v + 0.5 * ((nb[i].length ? nb[i].reduce((t, j) => t + m[j], 0) / nb[i].length : v) - v) - 0.002 * v)); // bounded
const uidx = clusters.filter((c) => c.length >= 3), tag = uidx.map((ids) => -Math.log(Math.max(1e-12, ids.reduce((t, i) => t + m[i], 0) / ids.length)));
const side = units.map((u) => (wrap(u.c[0] - gcx) < 0 ? 0 : 1)); // 0 source (left), 1 target (right)
const type = side; const level = tag, istate = null;
const tmax = Math.max(...tag.filter((_, i) => side[i] === 1)), tmin = Math.min(...tag.filter((_, i) => side[i] === 1));
// Part 2 (added after seeing the control): 'inverted' seeks the mirror-image tag (tmax + tmin - tag), so top sources seek bottom targets; geometry alone cannot give that
const weightFor = (u, v) => (mode === 'control' ? 1 : mode === 'inverted' ? Math.exp(-((tag[u] - (tmax + tmin - tag[v])) ** 2) / (SIG * SIG)) : Math.exp(-((tag[u] - tag[v]) ** 2) / (SIG * SIG)));
const seeks = () => 1;
// gradient of a unit's field at p: sum over its core cells of exp(-d/L), pointing towards each cell
function grad(u, p) { let gx = 0, gy = 0; for (const q of units[u].cells) { const dx = wrap(q[0] - p[0]), dy = wrap(q[1] - p[1]), d = Math.hypot(dx, dy) || 1e-9, f = Math.exp(-d / L) / L; gx += f * dx / d; gy += f * dy / d; } return [gx, gy]; }
const inTissue = (p) => cells.some((q) => dist(p, q) < 2 * sp);
const STEP = 0.5 * sp, MAXSTEPS = 600, tips = [];
for (let u = 0; u < U; u++) { const a0 = 2 * Math.PI * rng.next(); if (side[u] !== 0) continue;
  for (let k = 0; k < 3; k++) { let h = a0 + k * 2 * Math.PI / 3, p = [...units[u].c]; const trail = [[...p]]; let target = -1, steps = 0;
    for (; steps < MAXSTEPS; steps++) { // iteration limit
      let gx = 0, gy = 0; for (let v = 0; v < U; v++) { if (v !== u && side[v] !== 1) continue; const g = grad(v, p); if (v === u) { gx -= g[0]; gy -= g[1]; } else { const wv = weightFor(u, v); gx += wv * g[0]; gy += wv * g[1]; } }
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
const onT = conn.filter((t) => side[t.target] === 1);
const rankOf = (a) => { const o = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]); const r = new Array(a.length); o.forEach((p, k) => { r[p[1]] = k; }); return r; };
const spear = (a, b) => { const ra = rankOf(a), rb = rankOf(b), n = a.length, ma = (n - 1) / 2; let num = 0, da = 0, db = 0; for (let i = 0; i < n; i++) { num += (ra[i] - ma) * (rb[i] - ma); da += (ra[i] - ma) ** 2; db += (rb[i] - ma) ** 2; } return num / Math.sqrt(da * db); };
const mapOrder = +spear(onT.map((t) => tag[t.from]), onT.map((t) => tag[t.target])).toFixed(3), tagErr = med(onT.map((t) => Math.abs(tag[t.from] - tag[t.target])));
const onTarget = +(onT.length / Math.max(1, conn.length)).toFixed(3);
const res = { mode, tag, side, mapOrder, tagErr, onTarget, unlikeNN, bandOrder, lenAll, lenByKind, typeCounts, scheme: K === 3 ? 'cycle' : 'pairs', type, specificity: +spec.toFixed(3), chance: +chance.toFixed(3), top2: +top2.toFixed(3), seed, reach: LK, sp, units: U, tips: tips.length, connectShare: +share.toFixed(3), rankHist, medTort: medTort && +medTort.toFixed(2), pairs: pairs.size, bothWays: both, unitsTouched: touched, crossings, nearPairs,
  unitCentres: units.map((u) => u.c), tipsOut: tips, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${mode}.json`), JSON.stringify(res));
console.log(`s${seed} ${mode} · map order ${mapOrder} · tag error ${tagErr} · on target ${onTarget} · sources/targets ${typeCounts.join('/')} · unlike nearest ${unlikeNN} · median length ${lenAll} sp (by kind ${lenByKind.join('/')}) · specificity ${res.specificity} (chance ${res.chance}) · top two ${res.top2} · units ${U} · tips ${tips.length} · connected ${res.connectShare} · target rank 1/2/3/4+ ${rankHist.join('/')} · median tortuosity ${res.medTort} · pairs ${pairs.size} (both ways ${both}) · units touched ${touched}/${U} · crossings ${crossings} of ${nearPairs} nearby thread pairs`);

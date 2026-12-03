// C380 · Highways through the rim, Part 2 steering (C377's pairs wiring; signals spread through rim tissue on the cell graph; tips kept to rim and to their own or sought units). See hypothesis.md.
// node run.js <tissue 1|2> <baseline|signal|highways> → out/s<seed>-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, ARM] = process.argv.slice(2), seed = Number(seedArg || 1), LK = 6, K = 2, scheme = 'pairs';
const T = JSON.parse(fs.readFileSync(path.join(__dirname, `../C375-modules-carry-their-size/out/N1600-w1-s${seed}.json`))), sp = T.sp, L = LK * sp;
const rng = makeRandom(37700001 + seed * 1000 + LK * 10 + K); // same types as C377 at reach 6 for the same tissue
const wrap = (d) => d - Math.round(d), cells = T.cells, N = cells.length;
// units: core clusters of at least 3 cells
const core = [...Array(N).keys()].filter((i) => cells[i][2] === 0), lab = new Map(); const clusters = [];
const dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
for (const i of core) { if (lab.has(i)) continue; const q = [i], m = [i]; lab.set(i, clusters.length); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && dist(cells[a], cells[b]) < 1.5 * sp) { lab.set(b, clusters.length); q.push(b); m.push(b); } } clusters.push(m); }
const units = clusters.filter((m) => m.length >= 3).map((m) => { const T2 = 2 * Math.PI; return { cells: m.map((i) => cells[i]), c: [Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][0]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][0]), 0)) / T2, Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * cells[i][1]), 0), m.reduce((t, i) => t + Math.cos(T2 * cells[i][1]), 0)) / T2] }; });
const U = units.length;
// types dealt in turn after a shuffle; a type-t unit's tips seek type (t + 1) % K (pairs: A seeks B, B seeks A; cycle: A seeks B, B seeks C, C seeks A)
const order = [...Array(U).keys()]; for (let i = U - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
const type = new Array(U); order.forEach((u, k) => { type[u] = k % K; }); const seeks = (t) => (t + 1) % K;
// cell graph, cell ownership (core cells by cluster, middle cells to the nearest unit core within 3 sp), and per-type signals through permissive cells
const unitClusters = clusters.filter((c) => c.length >= 3), owner = new Array(N).fill(-1);
unitClusters.forEach((ids, u) => ids.forEach((i) => { owner[i] = u; }));
for (let i = 0; i < N; i++) if (cells[i][2] === 1) { let b = -1, bd = 3 * sp; unitClusters.forEach((ids, u) => { for (const j of ids) { const d = dist(cells[i], cells[j]); if (d < bd) { bd = d; b = u; } } }); owner[i] = b; }
const nbc = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(cells[i], cells[j]) < 1.6 * sp) { nbc[i].push(j); nbc[j].push(i); }
const isRim = (i) => owner[i] < 0;
const field = [0, 1].map((t) => { const carries = cells.map((_, i) => isRim(i) || type[owner[i]] === t), src = cells.map((c, i) => c[2] === 0 && owner[i] >= 0 && type[owner[i]] === t); let f = cells.map((_, i) => (src[i] ? 1 : 0));
  for (let k = 0; k < 3000; k++) f = f.map((v, i) => (src[i] ? 1 : !carries[i] ? 0 : v + 0.5 * ((nbc[i].length ? nbc[i].reduce((q, j) => q + f[j], 0) / nbc[i].length : v) - v) - 0.002 * v)); // bounded
  return f; });
const nearCells = (p, r) => { const out = []; for (let i = 0; i < N; i++) if (dist(p, cells[i]) < r) out.push(i); return out; };
const nearestCell = (p) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return b; };

// gradient of a unit's field at p: sum over its core cells of exp(-d/L), pointing towards each cell
function grad(u, p) { let gx = 0, gy = 0; for (const q of units[u].cells) { const dx = wrap(q[0] - p[0]), dy = wrap(q[1] - p[1]), d = Math.hypot(dx, dy) || 1e-9, f = Math.exp(-d / L) / L; gx += f * dx / d; gy += f * dy / d; } return [gx, gy]; }
const inTissue = (p) => cells.some((q) => dist(p, q) < 2 * sp);
const STEP = 0.5 * sp, MAXSTEPS = 600, tips = [];
for (let u = 0; u < U; u++) { const a0 = 2 * Math.PI * rng.next();
  for (let k = 0; k < 3; k++) { let h = a0 + k * 2 * Math.PI / 3, p = [...units[u].c]; const trail = [[...p]]; let target = -1, steps = 0;
    for (; steps < MAXSTEPS; steps++) { // iteration limit
      let gx = 0, gy = 0;
      if (ARM === 'baseline') { for (let v = 0; v < U; v++) { if (v !== u && type[v] !== seeks(type[u])) continue; const g = grad(v, p); if (v === u) { gx -= g[0]; gy -= g[1]; } else { gx += g[0]; gy += g[1]; } } }
      else { // Part 2: steer by the direction of increase of ln(field) (scale-free: the field falls exponentially), unit length; push from home as a unit vector fading to 0 at 4 sp from home
        const F = field[seeks(type[u])], nc = nearCells(p, 2.5 * sp).filter((i) => F[i] > 0); if (nc.length > 1) { const lf = nc.map((i) => Math.log(F[i])), ml = lf.reduce((q, v) => q + v, 0) / lf.length; nc.forEach((i, k) => { const dx = wrap(cells[i][0] - p[0]), dy = wrap(cells[i][1] - p[1]), d = Math.hypot(dx, dy) || 1e-9; gx += (lf[k] - ml) * dx / d; gy += (lf[k] - ml) * dy / d; }); }
        const gm = Math.hypot(gx, gy); if (gm > 0) { gx /= gm; gy /= gm; }
        const hx = wrap(p[0] - units[u].c[0]), hy = wrap(p[1] - units[u].c[1]), hd = Math.hypot(hx, hy) || 1e-9, push = Math.max(0, 1 - hd / (4 * sp)); gx += push * hx / hd; gy += push * hy / hd; }
      const gm = Math.hypot(gx, gy); if (gm > 0) { const want = Math.atan2(gy, gx); let dh = want - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += 0.3 * dh; }
      h += (rng.next() - 0.5) * (20 * Math.PI / 180);
      let np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)], tries = 0;
      const open = (q) => { if (!inTissue(q)) return false; if (ARM !== 'highways') return true; const o = owner[nearestCell(q)]; return o < 0 || o === u || type[o] === seeks(type[u]); };
      while (!open(np) && tries < 12) { h += Math.PI / 6; np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)]; tries++; }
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
const T2c = 2 * Math.PI, gcx = Math.atan2(cells.reduce((t, q) => t + Math.sin(T2c * q[0]), 0), cells.reduce((t, q) => t + Math.cos(T2c * q[0]), 0)) / T2c, gcy = Math.atan2(cells.reduce((t, q) => t + Math.sin(T2c * q[1]), 0), cells.reduce((t, q) => t + Math.cos(T2c * q[1]), 0)) / T2c;
const Rt = Math.max(...cells.map((q) => dist(q, [gcx, gcy]))), allPts = tips.flatMap((t) => t.trail.slice(1));
const edgeShare = +(allPts.filter((q) => dist(q, [gcx, gcy]) > 0.85 * Rt).length / allPts.length).toFixed(3), rimShare = +(allPts.filter((q) => isRim(nearestCell(q))).length / allPts.length).toFixed(3);
const pathLens = conn.map((t) => pathLen(t.trail) / sp).sort((a, b) => a - b), medPath = pathLens.length ? +pathLens[Math.floor(pathLens.length / 2)].toFixed(1) : null;
const res = { arm: ARM, edgeShare, rimShare, medPath, owner, scheme: K === 3 ? 'cycle' : 'pairs', type, specificity: +spec.toFixed(3), chance: +chance.toFixed(3), top2: +top2.toFixed(3), seed, reach: LK, sp, units: U, tips: tips.length, connectShare: +share.toFixed(3), rankHist, medTort: medTort && +medTort.toFixed(2), pairs: pairs.size, bothWays: both, unitsTouched: touched, crossings, nearPairs,
  unitCentres: units.map((u) => u.c), tipsOut: tips, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${ARM}.json`), JSON.stringify(res));
console.log(`s${seed} ${ARM} · edge ${edgeShare} · rim ${rimShare} · median path ${medPath} sp · specificity ${res.specificity} (chance ${res.chance}) · top two ${res.top2} · units ${U} · tips ${tips.length} · connected ${res.connectShare} · target rank 1/2/3/4+ ${rankHist.join('/')} · median tortuosity ${res.medTort} · pairs ${pairs.size} (both ways ${both}) · units touched ${touched}/${U} · crossings ${crossings} of ${nearPairs} nearby thread pairs`);

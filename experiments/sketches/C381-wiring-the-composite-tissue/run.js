// C381 · Wiring the composite tissue. On the frozen "everything together" tissue: local wiring among the core's ring compartments, and long-range wiring
// from each inner-layer unit to the unit opposite it. Baseline (straight-line signals, any ground) against highways (closed units, signals through ground, inward tips). See hypothesis.md.
// node run.js <tissue 1|2> <baseline|highways> → out/s<seed>-<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg, ARM] = process.argv.slice(2), seed = Number(seedArg || 1);
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
const rng = makeRandom(38100001 + seed * 1000 + (ARM === 'highways' ? 100 : 0));
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const T2 = 2 * Math.PI, gc = [0, 1].map((k) => Math.atan2(cells.reduce((t, p) => t + Math.sin(T2 * p[k]), 0), cells.reduce((t, p) => t + Math.cos(T2 * p[k]), 0)) / T2);
const Rbody = Math.max(...cells.map((p) => dist(p, gc))), coreR = Math.max(...cells.filter((p) => p[2] === 1).map((p) => dist(p, gc)));
// units: same region and sub-kind, linked within 1.1 sp, at least 6 cells; core (region 1, any sub-kind) and inner layer centres (region 0, sub-kind 1)
const owner = new Array(N).fill(-1), units = [];
for (const [reg, subs, kind] of [[1, [0, 1, 2, 3], 'core'], [0, [1], 'layer']]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { const c = [0, 1].map((k) => Math.atan2(m.reduce((t, j) => t + Math.sin(T2 * cells[j][k]), 0), m.reduce((t, j) => t + Math.cos(T2 * cells[j][k]), 0)) / T2); m.forEach((j) => { owner[j] = units.length; }); units.push({ kind, ids: m, c, ang: Math.atan2(wrap(c[1] - gc[1]), wrap(c[0] - gc[0])) }); } } }
const U = units.length, core = units.map((u, i) => i).filter((i) => units[i].kind === 'core'), layer = units.map((u, i) => i).filter((i) => units[i].kind === 'layer');
const angErr = (a, b) => { let d = Math.abs(a - b) % T2; return d > Math.PI ? T2 - d : d; };
// what each source seeks: weights over units
const weights = (u) => units.map((v, j) => (j === u ? 0 : units[u].kind === 'core' ? (v.kind === 'core' ? 1 : 0) : (v.kind === 'layer' ? Math.exp(-(angErr(v.ang, units[u].ang + Math.PI) ** 2) / 0.25) : 0)));
const nbc = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(cells[i], cells[j]) < 1.6 * sp) { nbc[i].push(j); nbc[j].push(i); }
const inTissue = (p) => cells.some((q) => dist(p, q) < 2 * sp), nearestCell = (p) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return b; };
const L = 6 * sp, STEP = 0.5 * sp, MAXSTEPS = 600, tips = [];
for (let u = 0; u < U; u++) {
  const W = weights(u), open = (i) => owner[i] < 0 || owner[i] === u || W[owner[i]] > 0.05;
  let F = null;
  if (ARM === 'highways') { // per-source signal: target cells hold their weight; carried by ground and possible targets
    const src = cells.map((_, i) => (owner[i] >= 0 && owner[i] !== u ? W[owner[i]] : 0)), carries = cells.map((_, i) => open(i) && owner[i] !== u); F = src.slice();
    for (let k = 0; k < 3000; k++) F = F.map((v, i) => (src[i] > 0.05 ? src[i] : !carries[i] ? 0 : v + 0.5 * ((nbc[i].length ? nbc[i].reduce((q, j) => q + F[j], 0) / nbc[i].length : v) - v) - 0.002 * v)); // bounded
  }
  const inward = Math.atan2(wrap(gc[1] - units[u].c[1]), wrap(gc[0] - units[u].c[0])), a0 = 2 * Math.PI * rng.next();
  for (let k = 0; k < 3; k++) {
    let h = ARM === 'highways' ? inward + (k - 1) * 40 * Math.PI / 180 : a0 + k * 2 * Math.PI / 3, p = [...units[u].c]; const trail = [[...p]]; let target = -1, steps = 0;
    for (; steps < MAXSTEPS; steps++) { // iteration limit
      let gx = 0, gy = 0;
      if (ARM === 'baseline') { for (let v = 0; v < U; v++) { const wv = v === u ? -1 : W[v]; if (!wv) continue; for (const i of units[v].ids) { const q = cells[i], dx = wrap(q[0] - p[0]), dy = wrap(q[1] - p[1]), d = Math.hypot(dx, dy) || 1e-9, f = wv * Math.exp(-d / L) / L; gx += f * dx / d; gy += f * dy / d; } } }
      else { const nc = []; for (let i = 0; i < N; i++) if (F[i] > 0 && dist(p, cells[i]) < 2.5 * sp) nc.push(i);
        if (nc.length > 1) { const lf = nc.map((i) => Math.log(F[i])), ml = lf.reduce((q, v) => q + v, 0) / lf.length; nc.forEach((i, j) => { const dx = wrap(cells[i][0] - p[0]), dy = wrap(cells[i][1] - p[1]), d = Math.hypot(dx, dy) || 1e-9; gx += (lf[j] - ml) * dx / d; gy += (lf[j] - ml) * dy / d; }); }
        const gm = Math.hypot(gx, gy); if (gm > 0) { gx /= gm; gy /= gm; }
        const hx = wrap(p[0] - units[u].c[0]), hy = wrap(p[1] - units[u].c[1]), hd = Math.hypot(hx, hy) || 1e-9, push = Math.max(0, 1 - hd / (4 * sp)); gx += push * hx / hd; gy += push * hy / hd; }
      if (Math.hypot(gx, gy) > 0) { let dh = Math.atan2(gy, gx) - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += 0.3 * dh; }
      h += (rng.next() - 0.5) * (20 * Math.PI / 180);
      const ok = (q) => inTissue(q) && (ARM !== 'highways' || open(nearestCell(q)));
      let np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)], tries = 0;
      while (!ok(np) && tries < 12) { h += Math.PI / 6; np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)]; tries++; }
      p = [((np[0] % 1) + 1) % 1, ((np[1] % 1) + 1) % 1]; trail.push([+p[0].toFixed(5), +p[1].toFixed(5)]);
      for (let v = 0; v < U && target < 0; v++) if (v !== u && units[v].ids.some((i) => dist(p, cells[i]) < sp)) target = v;
      if (target >= 0) break;
    }
    tips.push({ from: u, kind: units[u].kind, target, trail });
  }
}
// readings
const pathLen = (tr) => tr.slice(1).reduce((s, q, i) => s + dist(q, tr[i]), 0) / sp, med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? +b[Math.floor(b.length / 2)].toFixed(1) : null; };
const loc = tips.filter((t) => t.kind === 'core'), lr = tips.filter((t) => t.kind === 'layer');
const rankOf = (t) => units.map((v, i) => [dist(units[t.from].c, v.c), i]).filter((q) => q[1] !== t.from && units[q[1]].kind === 'core').sort((a, b) => a[0] - b[0]).findIndex((q) => q[1] === t.target) + 1;
const locConn = loc.filter((t) => t.target >= 0), locNear = locConn.filter((t) => units[t.target].kind === 'core' && rankOf(t) >= 1 && rankOf(t) <= 3).length / Math.max(1, locConn.length);
const lrConn = lr.filter((t) => t.target >= 0), lrOnLayer = lrConn.filter((t) => units[t.target].kind === 'layer');
const lrErr = med(lrOnLayer.map((t) => angErr(units[t.target].ang, units[t.from].ang + Math.PI) * 180 / Math.PI));
const pts = lr.flatMap((t) => t.trail.slice(1)), edge = pts.filter((q) => dist(q, gc) > 0.85 * Rbody).length / Math.max(1, pts.length), cross = pts.filter((q) => dist(q, gc) < coreR).length / Math.max(1, pts.length);
const res = { seed, arm: ARM, sp, units: U, coreUnits: core.length, layerUnits: layer.length,
  local: { tips: loc.length, connected: +(locConn.length / Math.max(1, loc.length)).toFixed(3), nearest3: +locNear.toFixed(3) },
  long: { tips: lr.length, connected: +(lrConn.length / Math.max(1, lr.length)).toFixed(3), onLayer: +(lrOnLayer.length / Math.max(1, lr.length)).toFixed(3), medAngleErr: lrErr, edge: +edge.toFixed(3), coreCross: +cross.toFixed(3), medPath: med(lrConn.map((t) => pathLen(t.trail))) },
  owner, unitInfo: units.map((u) => ({ kind: u.kind, c: u.c })), tipsOut: tips, cells };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${ARM}.json`), JSON.stringify(res));
console.log(`s${seed} ${ARM} · units ${core.length} core + ${layer.length} layer · local: connected ${res.local.connected}, nearest-3 ${res.local.nearest3} · long-range: connected ${res.long.connected}, on a layer unit ${res.long.onLayer}, median angle error ${lrErr}°, edge ${res.long.edge}, through core ${res.long.coreCross}, median path ${res.long.medPath} sp`);

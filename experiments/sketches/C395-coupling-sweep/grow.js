// C395 · Grow named links (TARGETS env) into fibres/s<seed>-<NAME>.json; random stream offset by NAME. From C394:
// C394 · Grow ring B: the named units of a second ring each seek one named target (TARGETS env, e.g. '29:26,26:25,25:29'); other units send nothing. Based on C393's grow.js:
// C393 · Grow a one-way ring: C384's run (control arm, highway rules, matching contact, 20 connections per unit), each inner-layer unit seeking the next unit anticlockwise
// (target weights by angle error from the source's angle + one seventh of a turn). node grow.js <tissue> → fibres/s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [seedArg] = process.argv.slice(2), ARM = 'control', seed = Number(seedArg || 1), REACH = 'long', LOSS = 0.002;
// sensing limit from C383 Part 2 (between the long and short reaches' levels near the sources)
const SENSE = 1e-9;
const R0 = JSON.parse(fs.readFileSync(path.join(__dirname, `../try-everything-together/out/s${seed}.json`)));
const cells = R0.cells.map((p) => [p[0], p[1], p[2], p[3]]), N = cells.length, wrap = (d) => d - Math.round(d), dist = (a, b) => Math.hypot(wrap(a[0] - b[0]), wrap(a[1] - b[1]));
const NAME = process.env.NAME || 'B', rng = makeRandom(39500001 + seed * 1000 + [...NAME].reduce((t, ch) => t * 31 + ch.charCodeAt(0), 0) % 997);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(cells[i], cells[j])); sp += m; } sp /= N;
const T2 = 2 * Math.PI, gc = [0, 1].map((k) => Math.atan2(cells.reduce((t, p) => t + Math.sin(T2 * p[k]), 0), cells.reduce((t, p) => t + Math.cos(T2 * p[k]), 0)) / T2);
const Rbody = Math.max(...cells.map((p) => dist(p, gc)));
// units as C381
const owner = new Array(N).fill(-1), units = [];
for (const [reg, subs, kind] of [[1, [0, 1, 2, 3], 'core'], [0, [1], 'layer']]) for (const sub of subs) {
  const ids = [...Array(N).keys()].filter((i) => cells[i][2] === reg && cells[i][3] === sub), seen = new Set();
  for (const i of ids) { if (seen.has(i)) continue; const q = [i], m = [i]; seen.add(i); while (q.length) { const a = q.pop(); for (const b of ids) if (!seen.has(b) && dist(cells[a], cells[b]) < 1.1 * sp) { seen.add(b); q.push(b); m.push(b); } }
    if (m.length >= 6) { const c = [0, 1].map((k) => Math.atan2(m.reduce((t, j) => t + Math.sin(T2 * cells[j][k]), 0), m.reduce((t, j) => t + Math.cos(T2 * cells[j][k]), 0)) / T2); m.forEach((j) => { owner[j] = units.length; }); units.push({ kind, ids: m, c, ang: Math.atan2(wrap(c[1] - gc[1]), wrap(c[0] - gc[0])) }); } } }
const U = units.length, layer = units.map((u, i) => i).filter((i) => units[i].kind === 'layer');
const angErr = (a, b) => { let d = Math.abs(a - b) % T2; return d > Math.PI ? T2 - d : d; };
const STEP_ANG = 2 * Math.PI / units.filter((v) => v.kind === 'layer').length;
const TARGETS = new Map((process.env.TARGETS || '').split(',').filter(Boolean).map((p) => p.split(':').map(Number)));
const weights = (u) => units.map((v, j) => (TARGETS.get(u) === j ? 1 : 0));
const nbc = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(cells[i], cells[j]) < 1.6 * sp) { nbc[i].push(j); nbc[j].push(i); }
const inTissue = (p) => cells.some((q) => dist(p, q) < 2 * sp), nearestCell = (p) => { let b = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = dist(p, cells[i]); if (d < bd) { bd = d; b = i; } } return b; };
const STEP = 0.5 * sp, MAXSTEPS = 600;
// steer up a per-cell field (log direction), from cells within 2.5 sp that carry it
function upField(F, p, useLog) { let gx = 0, gy = 0; const nc = []; for (let i = 0; i < N; i++) if (F[i] > (useLog ? SENSE : 0) && dist(p, cells[i]) < 2.5 * sp) nc.push(i);
  if (nc.length > 1) { const v = nc.map((i) => (useLog ? Math.log(F[i]) : F[i])), mv = v.reduce((q, x) => q + x, 0) / v.length; nc.forEach((i, j) => { const dx = wrap(cells[i][0] - p[0]), dy = wrap(cells[i][1] - p[1]), d = Math.hypot(dx, dy) || 1e-9; gx += (v[j] - mv) * dx / d; gy += (v[j] - mv) * dy / d; }); }
  const gm = Math.hypot(gx, gy); return gm > 0 ? [gx / gm, gy / gm, nc.length] : [0, 0, nc.length]; }
function grow(u, F, trace, h0, noise, open, matches) { // one tip; returns { target, trail, steps }; connects only to units for which matches(v) is true
  let h = h0, p = [...units[u].c]; const trail = [[...p]]; let target = -1, steps = 0;
  for (; steps < MAXSTEPS; steps++) { // iteration limit
    let g = [0, 0, 0];
    if (trace) { g = upField(trace, p, false); }
    if (!trace || g[2] < 2 || (g[0] === 0 && g[1] === 0)) { g = upField(F, p, true); const hx = wrap(p[0] - units[u].c[0]), hy = wrap(p[1] - units[u].c[1]), hd = Math.hypot(hx, hy) || 1e-9, push = Math.max(0, 1 - hd / (4 * sp)); g = [g[0] + push * hx / hd, g[1] + push * hy / hd]; }
    if (Math.hypot(g[0], g[1]) > 0) { let dh = Math.atan2(g[1], g[0]) - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); h += 0.3 * dh; }
    h += (rng.next() - 0.5) * noise;
    const ok = (q) => inTissue(q) && open(nearestCell(q));
    let np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)], tries = 0;
    while (!ok(np) && tries < 12) { h += Math.PI / 6; np = [p[0] + STEP * Math.cos(h), p[1] + STEP * Math.sin(h)]; tries++; }
    p = [((np[0] % 1) + 1) % 1, ((np[1] % 1) + 1) % 1]; trail.push([+p[0].toFixed(5), +p[1].toFixed(5)]);
    for (let v = 0; v < U && target < 0; v++) if (v !== u && matches(v) && units[v].ids.some((i) => dist(p, cells[i]) < sp)) target = v;
    if (target >= 0) break;
  }
  return { target, trail, steps: steps + 1 };
}
const pathLen = (tr) => tr.slice(1).reduce((s, q, i) => s + dist(q, tr[i]), 0) / sp;
const out = { seed, arm: ARM, sp, scouts: [], conns: [], traces: {} }; let cost = 0, connCost = 0;
for (const u of layer) { if (!TARGETS.has(u)) continue;
  const W = weights(u), open = (i) => owner[i] < 0 || owner[i] === u || W[owner[i]] > 0.05;
  const maxW = Math.max(...W), matches = (v) => W[v] >= 0.5 * maxW;
  const src = cells.map((_, i) => (owner[i] >= 0 && owner[i] !== u ? W[owner[i]] : 0)), carries = cells.map((_, i) => open(i) && owner[i] !== u); let F = src.slice();
  for (let k = 0; k < 3000; k++) F = F.map((v, i) => (src[i] > 0.05 ? src[i] : !carries[i] ? 0 : v + 0.5 * ((nbc[i].length ? nbc[i].reduce((q, j) => q + F[j], 0) / nbc[i].length : v) - v) - LOSS * v)); // bounded
  const inward = Math.atan2(wrap(gc[1] - units[u].c[1]), wrap(gc[0] - units[u].c[0]));
  let trace = null;
  if (ARM !== 'control') {
    const found = [];
    for (let k = 0; k < 12; k++) { const t = grow(u, F, null, inward + (-40 + 80 * k / 11) * Math.PI / 180, 20 * Math.PI / 180, open, matches); /* identical to connections */ cost += t.steps; out.scouts.push({ from: u, ...t });
      if (t.target >= 0) found.push({ ...t, key: [-Math.round(W[t.target] * 20), pathLen(t.trail)] }); }
    found.sort((a, b) => a.key[0] - b.key[0] || a.key[1] - b.key[1]);
    const keep = found.slice(0, ARM === 'scouts3' ? 3 : 1);
    trace = keep.map((best) => { const tr = new Array(N).fill(0), path = best.trail, n = path.length; path.forEach((q, k) => { for (let i = 0; i < N; i++) if (dist(q, cells[i]) < 1.5 * sp) tr[i] = Math.max(tr[i], (k + 1) / n); }); return tr; });
    out.traces[u] = keep.map((b) => b.trail); if (!trace.length) trace = null;
  }
  for (let k = 0; k < 20; k++) { const t = grow(u, F, trace ? trace[k % trace.length] : null, inward + (-40 + 80 * k / 19) * Math.PI / 180, 20 * Math.PI / 180, open, matches); cost += t.steps; connCost += t.steps; out.conns.push({ from: u, ...t }); }
}
// readings (connections)
const med = (a) => { const b = [...a].sort((x, y) => x - y); return b.length ? +b[Math.floor(b.length / 2)].toFixed(2) : null; };
const C = out.conns, onL = C.filter((t) => t.target >= 0 && units[t.target].kind === 'layer');
const pts = C.flatMap((t) => t.trail.slice(1)), edge = pts.filter((q) => dist(q, gc) > 0.85 * Rbody).length / Math.max(1, pts.length);
const onTrace = ARM !== 'control' ? C.flatMap((t) => (out.traces[t.from] ? t.trail.slice(1).map((q) => out.traces[t.from].some((tr) => tr.some((r) => dist(q, r) < 1.5 * sp))) : [])) : [];
const bundle = med(layer.flatMap((u) => { const cs = C.filter((t) => t.from === u && t.target >= 0); const ds = []; for (let a = 0; a < cs.length; a++) for (let b = a + 1; b < cs.length; b++) { const A = cs[a].trail, B = cs[b].trail; for (const f of [0.25, 0.5, 0.75]) ds.push(dist(A[Math.floor(f * (A.length - 1))], B[Math.floor(f * (B.length - 1))]) / sp); } return ds; }));
const connected = C.filter((t) => t.target >= 0).length / C.length;
const opp = C.filter((t) => t.target >= 0 && units[t.target].kind === 'layer' && angErr(units[t.target].ang, units[t.from].ang + Math.PI) < Math.PI / 4).length;
Object.assign(out, { connected: +connected.toFixed(3), connStepsPerSuccess: opp ? Math.round(connCost / opp) : null, reach: REACH, reachedOpposite: +(opp / C.length).toFixed(3), stepsPerSuccess: opp ? Math.round(cost / opp) : null, units: U, layerUnits: layer.length, onLayer: +(onL.length / C.length).toFixed(3), angleErr: med(onL.map((t) => angErr(units[t.target].ang, units[t.from].ang + Math.PI) * 180 / Math.PI)),
  medPath: med(onL.map((t) => pathLen(t.trail))), medSteps: med(C.map((t) => t.steps)), edge: +edge.toFixed(3), onTrace: onTrace.length ? +(onTrace.filter(Boolean).length / onTrace.length).toFixed(3) : null, cost, bundle,
  scoutSuccess: ARM !== 'control' ? +(out.scouts.filter((t) => t.target >= 0 && units[t.target].kind === 'layer').length / out.scouts.length).toFixed(3) : null, owner, unitInfo: units.map((u) => ({ kind: u.kind, c: u.c })), cells });
fs.mkdirSync(path.join(__dirname, 'fibres'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'fibres', `s${seed}-${NAME}.json`), JSON.stringify(out));
console.log(`s${seed} ${ARM} · connected ${out.connected} · steps per success, connections only ${out.connStepsPerSuccess} · reached opposite ${out.reachedOpposite} · steps per success ${out.stepsPerSuccess} · connections on a layer unit ${out.onLayer} · angle error ${out.angleErr}° · median path ${out.medPath} sp · median steps ${out.medSteps} · edge ${out.edge} · on trace ${out.onTrace} · bundling ${out.bundle} sp · total steps ${cost} · scout success ${out.scoutSuccess}`);

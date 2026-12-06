// Gene catalogue · engine. Expresses one gene (genes/*.json) in a world and returns the final state and the speed history.
// One engine for every single-level gene found in the organic-form thread (C337 to C364): smooth (exponential) or hard-edged (triangle) pair terms; facing (C347, C351) and alignment (C348, C350) angles,
// one- or two-lobed; an internal state with lateral inhibition and state-blended relationships (C364). Forces and turning come from one energy (C347 Part 2's conventions).
// C429: an optional `bonds` section gives cells bonds to specific partners (per-pair state): formed between touching cells, held at the distance they formed at, broken by strain.
// C435: renamed fibers (the owner's word); the section may be called `fibers` (or `bonds`, as in C429 to C431); optional `density[a][b]`: the share of touching pairs of kinds a, b allowed a fiber (fixed per pair).
// C436: optional `stiffnessBy[a][b]`: fiber stiffness by kind pair (else `stiffness`).
// C455: optional `layout.eligibleOnly`: a cell lays out its fibers among the cells density allows it (nearest allowed, allowed within reach), so a fibered cell among free cells keeps its count.
// C457: optional `fibers.weaken = { at, width }`: a fiber's strength falls with the worst stretch it has ever had (squashing ignored), as the share of many small strands still intact if their
// breaking stretches spread around `at` (logistic, spread `width`): strength = g(worst) / g(0), g(e) = 1 / (1 + exp((e − at) / width)). Never recovers; the fiber is never removed. Strength passed to opts.external and returned.
// C458: optional `fibers.restScaleBy[a][b]`: the set point's share of the formation distance by kind pair (else restScale).
// C464: optional `stateScaled: true`: the field force between a pair (pair and blend terms; not personal space) is multiplied by the mean of the two cells' states (u), e.g. a voltage set each step through opts.external.
// C454: optional `forceGrain = { axis, along, across }`: the field force (pair and blend terms; not personal space) is scaled by along·cos² + across·sin² of the pair's angle to the axis. Still mutual and along the line between the pair; no longer from one energy.
'use strict';
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, ROT = 25;
const MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100;
const deg = (v) => (v === null || v === undefined ? null : v * Math.PI / 180);
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const expF = (d, R, a, rs) => { if (d <= rs) return 0; const c = (R - rs) / 2 / (R * Math.exp(-rs / R)); return a * c * Math.exp(-d / R); };
const expU = (d, R, a, rs) => { const c = (R - rs) / 2 / (R * Math.exp(-rs / R)); return -a * c * R * Math.exp(-Math.max(d, rs) / R); };
const G = (a, lobes) => (lobes === 2 ? Math.cos(a) ** 2 : (1 + Math.cos(a)) / 2), Gd = (a, lobes) => (lobes === 2 ? -Math.sin(2 * a) : -Math.sin(a) / 2);

// normalise a gene file into per-ordered-pair term lists: T[a][b] = [{ shape, a, lo, hi | R, faceA, faceB, lobes, align, alobes }]
function compile(g) {
  const K = g.kinds, T = Array.from({ length: K }, () => Array.from({ length: K }, () => []));
  const add = (a, b, t) => { T[a][b].push({ ...t, faceA: deg(t.face ? t.face[0] : null), faceB: deg(t.face ? t.face[1] : null), align: deg(t.align ?? null) }); if (a !== b) T[b][a].push({ ...t, faceA: deg(t.face ? t.face[1] : null), faceB: deg(t.face ? t.face[0] : null), align: deg(t.align ?? null) }); };
  if (g.exp) { const R2 = g.exp.reach.map((p) => g.exp.reach.map((q) => Math.sqrt(p * q))); for (let a = 0; a < K; a++) for (let b = a; b < K; b++) add(a, b, { shape: 'exp', a: g.exp.table[a][b], R: R2[a][b] }); }
  for (const p of g.pairs || []) { const list = p.of === 'own' ? [...Array(K).keys()].map((k) => [k, k]) : p.of === 'cross' ? [...Array(K).keys()].flatMap((a) => [...Array(K).keys()].filter((b) => b > a).map((b) => [a, b])) : [p.of]; for (const [a, b] of list) for (const t of p.terms) add(a, b, t); }
  let reach = g.personal.radius; for (const row of T) for (const ts of row) for (const t of ts) reach = Math.max(reach, t.shape === 'exp' ? Infinity : t.hi);
  if (g.blend) for (const k of ['AA', 'AB', 'BB']) for (const t of g.blend[k]) reach = Math.max(reach, t.hi);
  return { T, reach };
}

// gene.bonds (optional, C429): { stiffness, breakStrain, formRate, formWithin, maxPerCell }: an unbonded pair closer than formWithin forms a bond with chance formRate per step (if both have
// fewer than maxPerCell); a bond pulls or pushes along its line by stiffness × (distance − rest), rest being the distance at formation; it breaks when |distance − rest| / rest > breakStrain.
// opts (all optional): lam, count, init(x, y, kind, rng), external(x, y, fx, fy) called every step to add forces (and to run layers built on top, such as signals), allowed(x, y), noSettle (C413: run all g.steps without stopping when settled).
// world: { kind: 'box', side } (wrapped square) or { kind: 'disc', radius } (unwrapped, smooth soft wall); rng: seeded random; returns { x, y, th, u, kind, steps, settled, speeds }
function express(g0, world, rng, opts = {}) {
  const lam = opts.lam || 1, g = lam === 1 && !opts.count ? g0 : scaleGene(g0, lam, opts.count);
  const K = g.kinds, counts = g.counts || new Array(K).fill(g.count / K), N = counts.reduce((p, q) => p + q, 0), { T, reach } = compile(g);
  const S = g.personal.strength, RS = g.personal.radius, steps = g.steps || 3000;
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), u = new Float64Array(N), kind = new Uint8Array(N);
  { let i = 0; counts.forEach((c, k) => { for (let n = 0; n < c; n++) kind[i++] = k; }); }
  const wrapped = world.kind === 'box', side = world.side || 1, R = world.radius || 0;
  const wrap = wrapped ? (d) => d - side * Math.round(d / side) : (d) => d;
  if (opts.init) opts.init(x, y, kind, rng); else for (let i = 0; i < N; i++) {
    if (wrapped) { x[i] = rng.next() * side; y[i] = rng.next() * side; } else { const a = 2 * Math.PI * rng.next(), r = R * Math.sqrt(rng.next()); x[i] = r * Math.cos(a); y[i] = r * Math.sin(a); }
  }
  for (let i = 0; i < N; i++) { th[i] = 2 * Math.PI * rng.next(); u[i] = 0.1 + (rng.next() - 0.5) * 0.02; }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = []; let peak = 0, n = 0, settled = false;
  const cut = Math.min(reach, wrapped ? side / 2 : Infinity);
  const B = g.fibers || g.bonds || null, pairHash = (i, j) => (((i * 73856093) ^ (j * 19349663)) >>> 0) % 10007 / 10007, allowed = (i, j) => !B.density || pairHash(i, j) < B.density[kind[i]][kind[j]], bonds = new Map(), worst = new Map(), strength = new Map(), bcount = new Uint8Array(N); let formed = 0, broken = 0; // C429: key i * N + j (i < j) → rest length
  // C443: optional B.layout = { count, spread, reach }: before the first step each cell lays out `count` fibers: round((1 − spread) × count) to its nearest cells and the rest
  // to cells at random between formWithin and `reach` (so spread sets how many reach beyond the immediate neighbourhood, reach how far). Density is respected; a pair is fibered once;
  // no cell is given more than `count` fibers in all (C443 Part 2), so spread changes where fibers go, not how many.
  // C444: optional L.axis (radians) and L.window (radians): far fibers only go to cells whose direction lies within `window` of the axis, either way along it.
  // C452: optional B.gradient = { of: 'stiffness' | 'restScale' | 'axis', from, to }: the value changes linearly along x across the body (fraction of the way from the leftmost
  // to the rightmost cell at the start), by the fiber's midpoint (stiffness, restScale) or by the cell laying it out (axis). Fixed when the fiber forms.
  // C451: optional B.stiffnessByAxis = { axis, window, along, across }: a fiber whose direction at formation lies within `window` of `axis` (either way) gets stiffness `along`, others `across`.
  // C447: optional B.restScale: a fiber's set point is restScale × the distance at formation (below 1 it pulls the pair closer; above 1 it pushes them apart).
  // C446: optional L.axisBy[kind]: the axis by the cell's kind (null for any direction), so grain can differ by region when regions are kinds.
  let gx0 = Infinity, gx1 = -Infinity; for (let i = 0; i < N; i++) { gx0 = Math.min(gx0, x[i]); gx1 = Math.max(gx1, x[i]); }
  const GR = B && B.gradient, gfrac = (v) => Math.max(0, Math.min(1, (v - gx0) / (gx1 - gx0 + 1e-12))), gval = (v) => GR.from + (GR.to - GR.from) * gfrac(v), gmid = (a, b) => (x[a] + x[b]) / 2;
  const bk = new Map(), dirK = (i, j) => { const A = B.stiffnessByAxis; const a = Math.atan2(wrap(y[j] - y[i]), wrap(x[j] - x[i])) - A.axis; return Math.abs(Math.cos(a)) >= Math.cos(A.window) ? A.along : A.across; };
  if (B && B.layout) { const L = B.layout, add = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j); if (a === b || bonds.has(a * N + b) || !allowed(a, b) || bcount[a] >= L.count || bcount[b] >= L.count) return; bonds.set(a * N + b, (GR && GR.of === 'restScale' ? gval(gmid(a, b)) : (B.restScaleBy ? B.restScaleBy[kind[a]][kind[b]] : B.restScale || 1)) * Math.hypot(wrap(x[b] - x[a]), wrap(y[b] - y[a]))); if (B.stiffnessByAxis) bk.set(a * N + b, dirK(a, b)); else if (GR && GR.of === 'stiffness') bk.set(a * N + b, gval(gmid(a, b))); bcount[a]++; bcount[b]++; formed++; };
    for (let i = 0; i < N; i++) { let d = []; for (let j = 0; j < N; j++) if (j !== i) d.push([Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])), j]); d.sort((a, b) => a[0] - b[0]); if (L.eligibleOnly) d = d.filter((q) => allowed(Math.min(i, q[1]), Math.max(i, q[1]))); // C455: partners only among allowed cells
      const nLocal = Math.round((1 - L.spread) * L.count), far0 = d.filter((q) => q[0] >= B.formWithin && q[0] <= L.reach), axisOk = (j) => { const ax = GR && GR.of === 'axis' ? gval(x[i]) : L.axisBy ? L.axisBy[kind[i]] : L.axis; if (ax === undefined || ax === null) return true; const a = Math.atan2(wrap(y[j] - y[i]), wrap(x[j] - x[i])) - ax; return Math.abs(Math.cos(a)) >= Math.cos(L.window); }, farA = far0.filter((q) => axisOk(q[1])), far = farA.length ? farA : far0; for (let k = 0; k < nLocal && k < d.length; k++) add(i, d[k][1]);
      for (let k = 0; k < L.count - nLocal && far.length; k++) add(i, far[Math.floor(rng.next() * far.length)][1]); } }
  while (n < steps) { // bounded
    if (g.state) { const L = g.state.reach, I = new Float64Array(N), W = new Float64Array(N);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d >= L) continue; const w = 1 - d / L; I[i] += w * u[j]; W[i] += w; I[j] += w * u[i]; W[j] += w; }
      for (let i = 0; i < N; i++) { const Ib = W[i] ? I[i] / W[i] : 0; u[i] += g.state.rate * (1 / (1 + Math.pow(g.state.gain * Ib, g.state.power)) - u[i]); } }
    fx.fill(0); fy.fill(0); tq.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > cut || Math.abs(dy) > cut) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= cut) continue;
      let fr = d < RS ? -S * (1 - d / RS) : 0; const fr0 = fr;
      if (B && d < B.formWithin && bcount[i] < B.maxPerCell && bcount[j] < B.maxPerCell && !bonds.has(i * N + j) && allowed(i, j) && rng.next() < B.formRate) { bonds.set(i * N + j, (GR && GR.of === 'restScale' ? gval(gmid(i, j)) : (B.restScaleBy ? B.restScaleBy[kind[i]][kind[j]] : B.restScale || 1)) * d); if (B.stiffnessByAxis) bk.set(i * N + j, dirK(i, j)); else if (GR && GR.of === 'stiffness') bk.set(i * N + j, gval(gmid(i, j))); bcount[i]++; bcount[j]++; formed++; }
      if (g.blend) { const w = { AA: u[i] * u[j], AB: u[i] * (1 - u[j]) + u[j] * (1 - u[i]), BB: (1 - u[i]) * (1 - u[j]) }; for (const k of ['AA', 'AB', 'BB']) for (const t of g.blend[k]) fr += w[k] * tri(d, t.lo, t.hi, t.a); }
      for (const t of T[kind[i]][kind[j]]) {
        const isExp = t.shape === 'exp'; if (!isExp && d >= t.hi) continue;
        const F0 = isExp ? expF(d, t.R, t.a, RS) : tri(d, t.lo, t.hi, t.a), U0 = isExp ? expU(d, t.R, t.a, RS) : triU(d, t.lo, t.hi, t.a);
        let fac = 1, facD = 0; // angle factor and its derivative with respect to the bearing (for sideways force)
        if (t.faceA !== null || t.faceB !== null) {
          const b = Math.atan2(dy, dx), ai = b - th[i] - (t.faceA ?? 0), aj = b + Math.PI - th[j] - (t.faceB ?? 0), m = (t.faceA !== null) + (t.faceB !== null), lb = t.lobes || 1;
          fac = ((t.faceA !== null ? G(ai, lb) : 0) + (t.faceB !== null ? G(aj, lb) : 0)) / m; facD = ((t.faceA !== null ? Gd(ai, lb) : 0) + (t.faceB !== null ? Gd(aj, lb) : 0)) / m;
          const sx = -U0 * facD * dy / (d * d) * SCALE, sy = U0 * facD * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
          if (t.faceA !== null) tq[i] -= U0 * Gd(ai, lb) / m * SCALE; if (t.faceB !== null) tq[j] -= U0 * Gd(aj, lb) / m * SCALE;
        }
        if (t.align !== null) { const D = th[i] - th[j], lb = t.alobes || 2, A = (G(D - t.align, lb) + G(-D - t.align, lb)) / 2, Ad = (Gd(D - t.align, lb) - Gd(-D - t.align, lb)) / 2; tq[i] += U0 * fac * Ad * SCALE; tq[j] -= U0 * fac * Ad * SCALE; fac *= A; }
        fr += F0 * fac;
      }
      if (g.forceGrain) { const c = Math.cos(Math.atan2(dy, dx) - g.forceGrain.axis), c2 = c * c; fr = fr0 + (fr - fr0) * (g.forceGrain.along * c2 + g.forceGrain.across * (1 - c2)); } // C454: field force (not personal space) scaled by direction
      if (g.stateScaled) fr = fr0 + (fr - fr0) * 0.5 * (u[i] + u[j]); // C464: field force (not personal space) scaled by the pair's mean state
      const F = fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    if (B) for (const [key, rest] of bonds) { const i = Math.floor(key / N), j = key - i * N, dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy);
      if (d === 0 || Math.abs(d - rest) / rest > B.breakStrain) { bonds.delete(key); bcount[i]--; bcount[j]--; broken++; continue; }
      let wk = 1; if (B.weaken) { const e = (d - rest) / rest, em = Math.max(worst.get(key) || 0, e); worst.set(key, em); wk = (1 + Math.exp(-B.weaken.at / B.weaken.width)) / (1 + Math.exp((em - B.weaken.at) / B.weaken.width)); strength.set(key, wk); } // C457: softening by the worst stretch so far
      const F = wk * (bk.size ? bk.get(key) : B.stiffnessBy ? B.stiffnessBy[kind[i]][kind[j]] : B.stiffness) * (d - rest) * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; }
    if (opts.external) opts.external(x, y, fx, fy, u, bonds, strength); // C417: the state array u is passed too, so a layer on top can set it (it then drives the gene's blend section) ; C430: and the bond map (read only, for recording)
    if (!wrapped) for (let i = 0; i < N; i++) { const r = Math.hypot(x[i], y[i]), w0 = R - RS; if (r > w0) { const f = -S * (r - w0) / RS * SCALE; fx[i] += x[i] / r * f; fy[i] += y[i] / r * f; } } // smooth soft wall
    let s = 0;
    for (let i = 0; i < N; i++) {
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; th[i] -= ROT * DT * tq[i] * FORCE / (lam * lam); // energies scale with lam², so turning keeps pace at any scale
      const ox = x[i], oy = y[i]; x[i] += vx[i] * DT; y[i] += vy[i] * DT;
      if (wrapped) { x[i] = ((x[i] % side) + side) % side; y[i] = ((y[i] % side) + side) % side; }
      else { const r = Math.hypot(x[i], y[i]); if (r > R) { x[i] *= R / r; y[i] *= R / r; vx[i] = vy[i] = 0; } }
      if (opts.allowed && !opts.allowed(x[i], y[i])) { x[i] = ox; y[i] = oy; vx[i] = vy[i] = 0; }
      s += Math.hypot(vx[i], vy[i]);
    }
    s /= N; speeds.push(s); if (n >= PEAK_FROM) peak = Math.max(peak, s); n++;
    if (!opts.noSettle && n >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((p, q) => p + q, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  return { N, x, y, th, u, kind, steps: n, settled, wrap, wrapped, side, R, bonds, formed, broken, strength, worst };
}
// scale a gene by lam (lengths and forces together, C365's rule); optional new particle count (split evenly over kinds)
function scaleGene(g, lam, count) {
  const c = JSON.parse(JSON.stringify(g)), sl = (t) => { if ('lo' in t) t.lo *= lam; if ('hi' in t) t.hi *= lam; t.a *= lam; };
  c.personal = { strength: g.personal.strength * lam, radius: g.personal.radius * lam };
  if (c.exp) { c.exp.reach = c.exp.reach.map((r) => r * lam); c.exp.table = c.exp.table.map((row) => row.map((v) => v * lam)); }
  for (const p of c.pairs || []) p.terms.forEach(sl);
  if (c.blend) for (const k of ['AA', 'AB', 'BB']) c.blend[k].forEach(sl);
  if (c.state) c.state.reach *= lam;
  if (count) { delete c.counts; c.count = count; }
  return c;
}
module.exports = { express, compile, scaleGene };

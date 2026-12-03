// Gene catalogue · engine. Expresses one gene (genes/*.json) in a world and returns the final state and the speed history.
// One engine for every single-level gene found in the organic-form thread (C337 to C364): smooth (exponential) or hard-edged (triangle) pair terms; facing (C347, C351) and alignment (C348, C350) angles,
// one- or two-lobed; an internal state with lateral inhibition and state-blended relationships (C364). Forces and turning come from one energy (C347 Part 2's conventions).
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
  while (n < steps) { // bounded
    if (g.state) { const L = g.state.reach, I = new Float64Array(N), W = new Float64Array(N);
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d >= L) continue; const w = 1 - d / L; I[i] += w * u[j]; W[i] += w; I[j] += w * u[i]; W[j] += w; }
      for (let i = 0; i < N; i++) { const Ib = W[i] ? I[i] / W[i] : 0; u[i] += g.state.rate * (1 / (1 + Math.pow(g.state.gain * Ib, g.state.power)) - u[i]); } }
    fx.fill(0); fy.fill(0); tq.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > cut || Math.abs(dy) > cut) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= cut) continue;
      let fr = d < RS ? -S * (1 - d / RS) : 0;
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
      const F = fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    if (opts.external) opts.external(x, y, fx, fy);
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
    if (n >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((p, q) => p + q, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  return { N, x, y, th, u, kind, steps: n, settled, wrap, wrapped, side, R };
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

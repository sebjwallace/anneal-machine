// Try (no experiment): a texture inside a frozen body plan (C357 table 4) against the same texture in a square of the same area at the same density. Scale 0.37 (the body's spacing), 400 particles, confined by refusing steps.
// TEX=spots|rings|filaments|salt-pepper WHERE=body|square node try.js → out-<tex>-<where>.txt; state to /tmp/try-tex.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, LAM = 0.37, ROT = 25;
const TEX = process.env.TEX || 'spots', WHERE = process.env.WHERE || 'body', M = JSON.parse(fs.readFileSync(path.join(__dirname, 'modules', TEX + '.json'))), N = 400;
const wrap = (d) => d - Math.round(d), tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const L1 = JSON.parse(fs.readFileSync('/tmp/c366-pos/level1.json')), T2 = 2 * Math.PI;
const bx = Math.atan2(L1.reduce((t, p) => t + Math.sin(T2 * p[0]), 0), L1.reduce((t, p) => t + Math.cos(T2 * p[0]), 0)) / T2, by = Math.atan2(L1.reduce((t, p) => t + Math.sin(T2 * p[1]), 0), L1.reduce((t, p) => t + Math.cos(T2 * p[1]), 0)) / T2;
// body area estimated by a grid: cells within 0.012 of a parent
let cellsIn = 0; const g = 0.004; for (let i = 0; i < 1 / g; i++) for (let j = 0; j < 1 / g; j++) { const x = (i + 0.5) * g, y = (j + 0.5) * g; if (Math.abs(wrap(x - bx)) > 0.2 || Math.abs(wrap(y - by)) > 0.2) continue; if (L1.some((p) => Math.hypot(wrap(p[0] - x), wrap(p[1] - y)) < 0.012)) cellsIn++; }
const area = cellsIn * g * g, side = Math.sqrt(area);
const inBody = (x, y) => L1.some((p) => Math.hypot(wrap(p[0] - x), wrap(p[1] - y)) < 0.012);
const inSquare = (x, y) => Math.abs(wrap(x - bx)) < side / 2 && Math.abs(wrap(y - by)) < side / 2;
const allowed = WHERE === 'body' ? inBody : inSquare;
const r = makeRandom(91000001 + ['spots', 'rings', 'filaments', 'salt-pepper'].indexOf(TEX) * 1000 + (WHERE === 'body' ? 0 : 500));
const x = new Float64Array(N), y = new Float64Array(N), th = Float64Array.from({ length: N }, () => T2 * r.next()), u = Float64Array.from({ length: N }, () => 0.1 + (r.next() - 0.5) * 0.02);
for (let i = 0; i < N; i++) { let t = 0; do { x[i] = (bx + (r.next() - 0.5) * 0.4 + 1) % 1; y[i] = (by + (r.next() - 0.5) * 0.4 + 1) % 1; t++; } while (!allowed(x[i], y[i]) && t < 100000); }
const vx = new Float64Array(N), vy = new Float64Array(N), fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), RS = M.personal.radius * LAM, S = M.personal.strength;
const gf = (a, lobes) => (lobes === 2 ? Math.cos(a) ** 2 : (1 + Math.cos(a)) / 2), gd = (a, lobes) => (lobes === 2 ? -Math.sin(2 * a) : -Math.sin(a) / 2);
const t0 = Date.now();
for (let step = 0; step < M.steps; step++) { // bounded
  if (M.state) { const L = M.state.reach * LAM, I = new Float64Array(N), W = new Float64Array(N);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d >= L) continue; const w = 1 - d / L; I[i] += w * u[j]; W[i] += w; I[j] += w * u[i]; W[j] += w; }
    for (let i = 0; i < N; i++) { const Ib = W[i] ? I[i] / W[i] : 0; u[i] += M.state.rate * (1 / (1 + Math.pow(M.state.gain * Ib, M.state.power)) - u[i]); } }
  fx.fill(0); fy.fill(0); tq.fill(0);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > 0.07 || Math.abs(dy) > 0.07) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= 0.07) continue;
    let fr = d < RS ? -S * (1 - d / RS) : 0;
    if (M.blend) { const w = { AA: u[i] * u[j], AB: u[i] * (1 - u[j]) + u[j] * (1 - u[i]), BB: (1 - u[i]) * (1 - u[j]) }; for (const k of ['AA', 'AB', 'BB']) for (const t of M.blend[k]) fr += w[k] * tri(d, t.lo * LAM, t.hi * LAM, t.a); }
    else for (const t of M.terms[0][0]) {
      const lo = t.lo * LAM, hi = t.hi * LAM; if (d >= hi) continue;
      if (t.sense === undefined) { fr += tri(d, lo, hi, t.a); continue; }
      const ph = t.sense * Math.PI / 180, b = Math.atan2(dy, dx), ai = b - th[i] - ph, aj = b + Math.PI - th[j] - ph, U0 = triU(d, lo, hi, t.a), lb = t.lobes || 1;
      fr += tri(d, lo, hi, t.a) * (gf(ai, lb) + gf(aj, lb)) / 2; const Gd = (gd(ai, lb) + gd(aj, lb)) / 2;
      const sx = -U0 * Gd * dy / (d * d) * SCALE * LAM, sy = U0 * Gd * dx / (d * d) * SCALE * LAM; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
      tq[i] -= U0 * 0.5 * gd(ai, lb) * SCALE; tq[j] -= U0 * 0.5 * gd(aj, lb) * SCALE;
    }
    const F = LAM * fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; th[i] -= ROT * DT * tq[i] * FORCE / LAM;
    const nx = (x[i] + vx[i] * DT + 1) % 1, ny = (y[i] + vy[i] * DT + 1) % 1; if (allowed(nx, ny)) { x[i] = nx; y[i] = ny; } else { vx[i] = vy[i] = 0; } }
}
fs.mkdirSync('/tmp/try-tex', { recursive: true });
fs.writeFileSync(`/tmp/try-tex/${TEX}-${WHERE}.json`, JSON.stringify({ side, bx, by, p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(5), +y[i].toFixed(5), +th[i].toFixed(3), +u[i].toFixed(3)]) }));
const line = `${TEX} · ${WHERE} · body area ${area.toFixed(4)} (square side ${side.toFixed(3)}) · A ${[...u].filter((q) => q > 0.5).length} · ${((Date.now() - t0) / 1000).toFixed(0)} s`;
console.log(line); fs.writeFileSync(path.join(__dirname, `out-${TEX}-${WHERE}.txt`), line + '\n');

// C407 · As C403's, plus an optional mask `free` (Part 2: with s.loose > 0, mixed pairs keep their forces scaled by s.loose, contact repulsion in full): a pair with exactly one free cell feels only contact repulsion (the free cell has let go of the others; free cells keep all forces among themselves). From C403:
// C403 · The particle world's physics, resumed from a settled tissue (try-everything-together's final state), unchanged: the body gene's forces by region,
// the texture programs by region and sub-kind (with facing and alignment), the module program in the module region, contact repulsion, friction.
// Lines of the force loop are copied from try-everything-together/run.js (development, division, switching and chemistry are over and left out).
'use strict';
const fs = require('fs'), path = require('path');
const CAT = path.join(__dirname, '../../../gene-catalogue');
const { compile, scaleGene } = require(path.join(CAT, 'engine.js'));
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, ROT = 25, BODY_N0 = 100, S = 5, RS = 0.035, W = 3, W_MOD = 1, MODREG = 2;
const M = [[1, 0.5, -0.5], [0.5, 0.6, 0.3], [-0.5, 0.3, 0.6]], MREACH = [[2.5, 2.5, 3], [2.5, 2.5, 2.5], [3, 2.5, 2.5]];
const TEX = ['filled-cells', 'rings', null, 'polar-grains'];
const body = JSON.parse(fs.readFileSync(path.join(__dirname, '../C365-genes-as-modules/modules/body-t4.json')));
const BR = body.reach.map((p) => body.reach.map((q) => Math.sqrt(p * q)));
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const G = (a, l) => (l === 2 ? Math.cos(a) ** 2 : (1 + Math.cos(a)) / 2), Gd = (a, l) => (l === 2 ? -Math.sin(2 * a) : -Math.sin(a) / 2);
const wrap = (d) => d - Math.round(d);
function load(seed) {
  const R = JSON.parse(fs.readFileSync(path.join(__dirname, `tissue/s${seed}.json`))), N = R.cells.length, lam = R.lam, sp2 = R.sp2;
  const tex = TEX.map((name) => { if (!name) return null; const g = scaleGene(JSON.parse(fs.readFileSync(path.join(CAT, 'genes', name + '.json'))), lam); return { name, K: g.kinds, T: compile(g).T }; });
  const s = { N, lam, sp2, tex, x: [], y: [], vx: new Float64Array(N), vy: new Float64Array(N), th: [], reg: [], sub: [], on: [], role: [] };
  for (const c of R.cells) { s.x.push(c[0]); s.y.push(c[1]); s.reg.push(c[2]); s.sub.push(c[3]); s.th.push(c[4]); s.on.push(c[5] === 1); s.role.push(c[6]); }
  return s;
}
// one physics step; extra forces (fxA, fyA) are added before integration (activity-driven forces built on top)
function step(s, fxA, fyA, free) {
  const { N, x, y, vx, vy, th, reg, sub, on, role, tex, sp2, lam } = s, fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), share = BODY_N0 / N;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;

    const mixed = free && free[i] !== free[j];
    if (mixed && !(s.loose > 0)) { if (d < RS) { const F = -S * (1 - d / RS) * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; } continue; }
    let fr = (d < RS ? -S * (1 - d / RS) : 0) + share * expF(d, BR[reg[i]][reg[j]], body.table[reg[i]][reg[j]]);
    if (reg[i] === MODREG && reg[j] === MODREG && role[i] >= 0 && role[j] >= 0) fr += W_MOD * tri(d, sp2, MREACH[role[i]][role[j]] * sp2, M[role[i]][role[j]]);
    else if (on[i] && on[j] && reg[i] === reg[j] && tex[reg[i]]) for (const t of tex[reg[i]].T[sub[i]][sub[j]]) {
      if (d >= t.hi) continue; const F0 = tri(d, t.lo, t.hi, t.a) * W, U0 = triU(d, t.lo, t.hi, t.a) * W; let fac = 1;
      if (t.faceA !== null || t.faceB !== null) { const b = Math.atan2(dy, dx), ai = b - th[i] - (t.faceA ?? 0), aj = b + Math.PI - th[j] - (t.faceB ?? 0), m = (t.faceA !== null) + (t.faceB !== null), lb = t.lobes || 1;
        fac = ((t.faceA !== null ? G(ai, lb) : 0) + (t.faceB !== null ? G(aj, lb) : 0)) / m; const facD = ((t.faceA !== null ? Gd(ai, lb) : 0) + (t.faceB !== null ? Gd(aj, lb) : 0)) / m;
        const sx = -U0 * facD * dy / (d * d) * SCALE, sy = U0 * facD * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
        if (t.faceA !== null) tq[i] -= U0 * Gd(ai, lb) / m * SCALE; if (t.faceB !== null) tq[j] -= U0 * Gd(aj, lb) / m * SCALE; }
      if (t.align !== null) { const D = th[i] - th[j], lb = t.alobes || 2, A = (G(D - t.align, lb) + G(-D - t.align, lb)) / 2, Ad = (Gd(D - t.align, lb) - Gd(-D - t.align, lb)) / 2; tq[i] += U0 * fac * Ad * SCALE; tq[j] -= U0 * fac * Ad * SCALE; fac *= A; }
      fr += F0 * fac;
    }
    if (mixed) fr = (d < RS ? -S * (1 - d / RS) : 0) + s.loose * (fr - (d < RS ? -S * (1 - d / RS) : 0)); // loosened grip: all but contact repulsion scaled by s.loose
    const F = fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  let sp = 0;
  for (let i = 0; i < N; i++) { if (fxA) { fx[i] += fxA[i]; fy[i] += fyA[i]; }
    vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; th[i] -= ROT * DT * tq[i] * FORCE / (lam * lam);
    x[i] = (((x[i] + vx[i] * DT) % 1) + 1) % 1; y[i] = (((y[i] + vy[i] * DT) % 1) + 1) % 1; sp += Math.hypot(vx[i], vy[i]); }
  return sp / N;
}
module.exports = { load, step, wrap, MODREG };

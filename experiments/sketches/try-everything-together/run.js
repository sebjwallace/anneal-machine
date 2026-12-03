// Try (not an experiment): everything since C368 in one run. One population grows by division to 1,600 cells; the body gene (body-t4, by region) lays out core, two layers and an outer shell;
// at the end of growth each region switches by plurality (C372) to its program: rings in the core (C369's compartment maker), filled-cells and polar-grains in the layers,
// and in the outer shell repeated modules from an activator–inhibitor (C374, C375). Snapshots along the way for a filmstrip.
// node run.js <seed> → out/s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const CAT = path.join(__dirname, '../../../gene-catalogue');
const { compile, scaleGene } = require(path.join(CAT, 'engine.js'));
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, ROT = 25;
const START = 50, CAP = 1600, EVERY = 400, LAST = 2000, CHEM_START = 2400, COMMIT = 3800, STEPS = 5800, BODY_N0 = 100, S = 5, RS = 0.035, SIGNAL_FOR = 1000;
const SNAPS = [400, 1200, 2000, 2400, 3000, 3800, 4600, 5800], snaps = [];
const GM = { c: 0.01, mu: 0.01, nu: 0.02, rho: 0.0001, da: 0.015, dh: 0.3, rounds: 30, reach: 1.6 }, MID = 2, W_MOD = 1;
const M = [[1, 0.5, -0.5], [0.5, 0.6, 0.3], [-0.5, 0.3, 0.6]], MREACH = [[2.5, 2.5, 3], [2.5, 2.5, 2.5], [3, 2.5, 2.5]];
const VARIANT = process.env.VARIANT === 'dense', TEX = VARIANT ? [null, 'rings', 'filled-cells', 'polar-grains'] : ['filled-cells', 'rings', null, 'polar-grains'], W = 3, seed = Number(process.argv[2] || 1), arm = 'all', SWAP = true;
const MODREG = VARIANT ? 0 : 2;
const TAG = `s${seed}${VARIANT ? '-dense' : ''}`, FRAME_EVERY = Number(process.env.FRAMES || 0); // FRAMES=10 writes every 10th step to out/frames-<tag>.ndjson for video
// VARIANT=dense: modules in the inner layer (region 0, denser) and filled-cells in the cap
const rng = makeRandom(39900001 + seed * 1000);
const body = JSON.parse(fs.readFileSync(path.join(__dirname, '../C365-genes-as-modules/modules/body-t4.json')));
const BR = body.reach.map((p) => body.reach.map((q) => Math.sqrt(p * q)));
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const G = (a, l) => (l === 2 ? Math.cos(a) ** 2 : (1 + Math.cos(a)) / 2), Gd = (a, l) => (l === 2 ? -Math.sin(2 * a) : -Math.sin(a) / 2);
const wrap = (d) => d - Math.round(d);
// state (grows by division)
let N = START; const x = [], y = [], vx = [], vy = [], th = [], reg = [], sub = [], on = [], act = [], inh = [], role = [];
for (let i = 0; i < N; i++) { const a = 2 * Math.PI * rng.next(), r = 0.1 * Math.sqrt(rng.next()); x.push(0.5 + r * Math.cos(a)); y.push(0.5 + r * Math.sin(a)); vx.push(0); vy.push(0); th.push(2 * Math.PI * rng.next()); reg.push(i % 4); sub.push(-1); on.push(false); act.push(0); inh.push(0); role.push(-1); }
let tex = null, lam = null; const log = [];
function spacing() { let s = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < m) m = d; } s += m; } return s / N; }
function divide(switching) {
  const n0 = N;
  for (let i = 0; i < n0 && N < CAP; i++) { const a = 2 * Math.PI * rng.next();
    x.push((x[i] + 0.5 * RS * Math.cos(a) + 1) % 1); y.push((y[i] + 0.5 * RS * Math.sin(a) + 1) % 1); vx.push(0); vy.push(0); th.push(th[i]); reg.push(reg[i]); sub.push(-1); on.push(false); act.push(0); inh.push(0); role.push(-1); N++;
    if (switching) { const K = tex[reg[i]] ? tex[reg[i]].K : 1, s0 = Math.floor(rng.next() * K); sub[i] = s0; sub[N - 1] = (s0 + 1) % K; /* signal: sub-kinds set here, switching waits for the neighbourhood */ } }
}
const knn = (i, k, same) => { const c = []; for (let j = 0; j < N; j++) if (j !== i && (!same || reg[j] === reg[i])) c.push([Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])), j]); c.sort((a, b) => a[0] - b[0]); return c.slice(0, k).map((p) => p[1]); };
let peakAfter = 0, speed = 0, sp2 = null;
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); const framesFile = path.join(__dirname, 'out', `frames-${TAG}.ndjson`); if (FRAME_EVERY && fs.existsSync(framesFile)) fs.unlinkSync(framesFile); const sig = [], oth = [], when = [], RC = 0.04, B = 1;
for (let n = 0; n < STEPS; n++) { // bounded by STEPS
  if (n > 0 && n % EVERY === 0 && N < CAP) {
    const last = N * 2 >= CAP;
    if (last && W > 0) { const sp = spacing(); lam = sp / 0.035; tex = TEX.map((name) => { if (!name) return null; const g = scaleGene(JSON.parse(fs.readFileSync(path.join(CAT, 'genes', name + '.json'))), lam); return { name, K: g.kinds, T: compile(g).T }; }); log.push({ step: n, spacing: +sp.toFixed(4), lam: +lam.toFixed(3) }); }
    divide(last && W > 0); log.push({ step: n, N });
  }
  if (tex && n < LAST + SIGNAL_FOR && on.some((v) => !v)) { // community signal (C372), run for 1,000 steps after the last division: input = own-region share of the neighbourhood (switched own-region neighbours count 1 + B); s relaxes to input (0.02) and to the own-region mean of s (0.2); commit above 0.8
    if (sig.length < N) while (sig.length < N) { sig.push(0); when.push(-1); }
    while (oth.length < N) oth.push(0);
    const by = Array.from({ length: N }, () => new Float64Array(4)), tot = new Float64Array(N), ms = new Float64Array(N), mw = new Float64Array(N);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d >= RC) continue; const wt = 1 - d / RC;
      tot[i] += wt; tot[j] += wt; by[i][reg[j]] += wt * (1 + (on[j] ? B : 0)); by[j][reg[i]] += wt * (1 + (on[i] ? B : 0));
      if (reg[i] === reg[j]) { ms[i] += wt * sig[j]; ms[j] += wt * sig[i]; mw[i] += wt; mw[j] += wt; } }
    const nx = sig.slice(); for (let i = 0; i < N; i++) { const own = tot[i] ? by[i][reg[i]] / tot[i] : 0; let o = 0; for (let r = 0; r < 4; r++) if (r !== reg[i] && tot[i]) o = Math.max(o, by[i][r] / tot[i]);
      nx[i] += 0.02 * (own - sig[i]) + (mw[i] ? 0.2 * (ms[i] / mw[i] - sig[i]) : 0); oth[i] += 0.02 * (o - oth[i]); }
    for (let i = 0; i < N; i++) { sig[i] = nx[i]; if (!on[i] && sub[i] >= 0 && sig[i] > oth[i]) { on[i] = true; when[i] = n; } }
  }
  if (n === CHEM_START) { const m = [...Array(N).keys()].filter((i) => reg[i] === MODREG); let t = 0; for (const i of m) { let q = Infinity; for (const j of m) if (j !== i) q = Math.min(q, Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]))); t += q; } sp2 = t / m.length;
    for (const i of m) { act[i] = 2 * (1 + (rng.next() - 0.5) * 0.02); inh[i] = 2; } log.push({ step: n, moduleSpacing: +sp2.toFixed(4) }); }
  if (n >= CHEM_START && n < COMMIT) { // activator–inhibitor among the outer shell's switched cells (C374)
    const m = [...Array(N).keys()].filter((i) => reg[i] === MODREG && on[i]), nb = new Map(m.map((i) => [i, []]));
    for (let a = 0; a < m.length; a++) for (let b = a + 1; b < m.length; b++) { const i = m[a], j = m[b]; if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < GM.reach * sp2) { nb.get(i).push(j); nb.get(j).push(i); } }
    for (let k = 0; k < GM.rounds; k++) { const ma = new Map(), mh = new Map(); for (const i of m) { const l = nb.get(i); ma.set(i, l.length ? l.reduce((p, j) => p + act[j], 0) / l.length : act[i]); mh.set(i, l.length ? l.reduce((p, j) => p + inh[j], 0) / l.length : inh[i]); }
      for (const i of m) { const da = GM.c * act[i] * act[i] / inh[i] - GM.mu * act[i] + GM.rho + GM.da * (ma.get(i) - act[i]), dh = GM.c * act[i] * act[i] - GM.nu * inh[i] + GM.dh * (mh.get(i) - inh[i]); act[i] = Math.max(0, act[i] + da); inh[i] = Math.max(1e-6, inh[i] + dh); } }
  }
  if (n === COMMIT) { const m = [...Array(N).keys()].filter((i) => reg[i] === MODREG && on[i]), mx = Math.max(...m.map((i) => act[i])), cs = m.filter((i) => act[i] > 0.5 * mx);
    for (const i of m) { if (act[i] > 0.5 * mx) { role[i] = 0; continue; } let q = Infinity; for (const j of cs) q = Math.min(q, Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]))); role[i] = q < MID * sp2 ? 1 : 2; } }
  if (FRAME_EVERY && n % FRAME_EVERY === 0) fs.appendFileSync(framesFile, JSON.stringify([n, Array.from({ length: N }, (_, i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), reg[i], reg[i] === MODREG ? role[i] : sub[i], on[i] ? 1 : 0])]) + '\n');
  if (SNAPS.includes(n)) snaps.push({ step: n, cells: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), reg[i], reg[i] === MODREG ? role[i] : sub[i], on[i] ? 1 : 0]) });
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), share = BODY_N0 / N;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
    let fr = (d < RS ? -S * (1 - d / RS) : 0) + share * expF(d, BR[reg[i]][reg[j]], body.table[reg[i]][reg[j]]);
    if (reg[i] === MODREG && reg[j] === MODREG && role[i] >= 0 && role[j] >= 0) fr += W_MOD * tri(d, sp2, MREACH[role[i]][role[j]] * sp2, M[role[i]][role[j]]); // module program (C374)
    else if (on[i] && on[j] && reg[i] === reg[j] && tex[reg[i]]) for (const t of tex[reg[i]].T[sub[i]][sub[j]]) { // texture program: same region, both switched
      if (d >= t.hi) continue; const F0 = tri(d, t.lo, t.hi, t.a) * W, U0 = triU(d, t.lo, t.hi, t.a) * W; let fac = 1;
      if (t.faceA !== null || t.faceB !== null) { const b = Math.atan2(dy, dx), ai = b - th[i] - (t.faceA ?? 0), aj = b + Math.PI - th[j] - (t.faceB ?? 0), m = (t.faceA !== null) + (t.faceB !== null), lb = t.lobes || 1;
        fac = ((t.faceA !== null ? G(ai, lb) : 0) + (t.faceB !== null ? G(aj, lb) : 0)) / m; const facD = ((t.faceA !== null ? Gd(ai, lb) : 0) + (t.faceB !== null ? Gd(aj, lb) : 0)) / m;
        const sx = -U0 * facD * dy / (d * d) * SCALE, sy = U0 * facD * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
        if (t.faceA !== null) tq[i] -= U0 * Gd(ai, lb) / m * SCALE; if (t.faceB !== null) tq[j] -= U0 * Gd(aj, lb) / m * SCALE; }
      if (t.align !== null) { const D = th[i] - th[j], lb = t.alobes || 2, A = (G(D - t.align, lb) + G(-D - t.align, lb)) / 2, Ad = (Gd(D - t.align, lb) - Gd(-D - t.align, lb)) / 2; tq[i] += U0 * fac * Ad * SCALE; tq[j] -= U0 * fac * Ad * SCALE; fac *= A; }
      fr += F0 * fac;
    }
    const F = fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  let s = 0;
  for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; if (lam) th[i] -= ROT * DT * tq[i] * FORCE / (lam * lam);
    x[i] = (((x[i] + vx[i] * DT) % 1) + 1) % 1; y[i] = (((y[i] + vy[i] * DT) % 1) + 1) % 1; s += Math.hypot(vx[i], vy[i]); }
  speed = s / N; if (n > LAST + 100) peakAfter = Math.max(peakAfter, speed);
  if (n % 500 === 499) { log.push({ step: n + 1, speed: +speed.toExponential(2) }); console.log('step', n + 1, 'N', N, 'switched', on.filter(Boolean).length); }
}
// readings

let integ = 0; for (let i = 0; i < N; i++) integ += knn(i, 6, false).filter((j) => reg[j] === reg[i]).length >= 4; integ /= N;
const T2 = 2 * Math.PI, cx = Math.atan2(x.reduce((t, v) => t + Math.sin(T2 * v), 0), x.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2, cy = Math.atan2(y.reduce((t, v) => t + Math.sin(T2 * v), 0), y.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2;
const layout = [0, 1, 2, 3].map((r) => { const m = [...Array(N).keys()].filter((i) => reg[i] === r); return +(m.reduce((t, i) => t + Math.hypot(wrap(x[i] - cx), wrap(y[i] - cy)), 0) / m.length).toFixed(4); });
const sorting = W > 0 ? [0, 1, 2, 3].map((r) => { if (!tex[r]) return null; const m = [...Array(N).keys()].filter((i) => reg[i] === r && on[i]); let t = 0; for (const i of m) t += knn(i, 6, true).filter((j) => sub[j] === sub[i]).length / 6; return m.length ? +(t / m.length - 1 / tex[r].K).toFixed(3) : null; }) : null;
const border = [...Array(N).keys()].filter((i) => knn(i, 6, false).some((j) => reg[j] !== reg[i])), switched = +(on.filter(Boolean).length / N).toFixed(3), borderSwitched = +(border.filter((i) => on[i]).length / border.length).toFixed(3);
const spread = [0, 1, 2, 3].map((r) => { const t = [...Array(N).keys()].filter((i) => reg[i] === r && when[i] >= 0).map((i) => when[i]).sort((a, b) => a - b), m = [...Array(N).keys()].filter((i) => reg[i] === r).length; return t.length >= Math.ceil(0.9 * m) ? t[Math.ceil(0.9 * m) - 1] - t[0] : null; });
const regionSwitched = [0, 1, 2, 3].map((r) => { const m = [...Array(N).keys()].filter((i) => reg[i] === r); return +(m.filter((i) => on[i]).length / m.length).toFixed(3); });
const firstSwitch = Math.min(...when.filter((t) => t >= 0));
const modRoles = [0, 1, 2].map((q) => role.filter((v) => v === q).length);
const res = { snaps, modRoles, variant: VARIANT, modreg: MODREG, tex: TEX, sp2, arm, swap: SWAP, switched, borderSwitched, spread, regionSwitched, firstSwitch, tex: TEX, seed, W, N, lam, integrity: +integ.toFixed(3), layout, sorting, endSpeedRatio: peakAfter ? +(speed / peakAfter).toFixed(3) : null, log,
  cells: Array.from({ length: N }, (_, i) => [+x[i].toFixed(5), +y[i].toFixed(5), reg[i], sub[i], +th[i].toFixed(3), on[i] ? 1 : 0, role[i]]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}.json`), JSON.stringify(res));
console.log(`${TAG} · module roles ${modRoles.join('/')} · N ${N} · lam ${lam && lam.toFixed(3)} · integrity ${res.integrity} · layout ${layout.join(' ')} · sorting ${sorting && sorting.join(' ')} · end/peak speed ${res.endSpeedRatio} · switched ${switched} · border switched ${borderSwitched} · by region ${regionSwitched.join(' ')} · spread ${spread.join(' ')} · first ${firstSwitch}`);

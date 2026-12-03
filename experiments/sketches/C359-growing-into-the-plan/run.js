// C359 · Growing into the plan (backlogs B-88, B-72, B-89). Phase one: C357's body; then founders freeze and each spawns one texture child inside its region; phase two: children organise by a texture rule. See hypothesis.md.
// ARM=none|spots|rings TABLE=2|4 node run.js → out-<arm>-t<table>.txt, results-…json; states to /tmp/c359-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const K = 4, NF = 400, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = [0.3, 0.15, 0.075, 0.04], ROT = 25;
const RSC = 0.01, BIRTH = 0.015, PHASE1 = 3000, PHASE2 = 2000;
const ARM = process.env.ARM || 'spots', TABLE = Number(process.env.TABLE ?? 4), START = 1;
const POS_DIR = '/tmp/c359-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const R2 = REACH.map((a) => REACH.map((b) => Math.sqrt(a * b)));
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2, PHI = Math.PI / 2;

// phase one (C357 exactly)
const tr = makeRandom(34100001 + TABLE * 1000), r = makeRandom(34150001 + START * 1000);
const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
const NT = 2 * NF, x = new Float64Array(NT), y = new Float64Array(NT), vx = new Float64Array(NT), vy = new Float64Array(NT), th = new Float64Array(NT), kind = new Uint8Array(NT);
for (let i = 0; i < NF; i++) { x[i] = r.next(); y[i] = r.next(); kind[i] = i % K; }
const fx = new Float64Array(NT), fy = new Float64Array(NT), tq = new Float64Array(NT);
const t0 = Date.now();
for (let step = 0; step < PHASE1; step++) { // bounded
  fx.fill(0); fy.fill(0);
  for (let i = 0; i < NF; i++) for (let j = i + 1; j < NF; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
    const f = ((d < RS ? -S * (1 - d / RS) : 0) + expF(d, R2[kind[i]][kind[j]], A[kind[i]][kind[j]])) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  for (let i = 0; i < NF; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; }
}
const t1 = Date.now();
// freeze and birth
const rb = makeRandom(35950001 + TABLE * 1000);
for (let p = 0; p < NF; p++) { const c = NF + p, a = 2 * Math.PI * rb.next(); x[c] = ((x[p] + BIRTH * Math.cos(a)) % 1 + 1) % 1; y[c] = ((y[p] + BIRTH * Math.sin(a)) % 1 + 1) % 1; kind[c] = K + kind[p]; th[c] = 2 * Math.PI * rb.next(); vx[c] = vy[c] = 0; }
// phase two: only children move; pairs child–founder and child–child, all local (cut-off 0.05)
for (let step = 0; step < PHASE2; step++) { // bounded
  fx.fill(0); fy.fill(0); tq.fill(0);
  for (let i = NF; i < NT; i++) for (let j = 0; j < NT; j++) {
    if (j === i || (j >= NF && j < i)) continue; // each child–child pair once (j > i); every child–founder pair
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= 0.05) continue;
    let fr = d < RSC ? -S * (1 - d / RSC) : 0;
    if (j < NF) fr += tri(d, RSC, 0.04, kind[j] === kind[i] - K ? 1 : -0.5);
    else if (kind[j] !== kind[i]) fr += tri(d, RSC, 0.04, -0.5);
    else if (ARM === 'spots') fr += tri(d, RSC, 0.025, 1) + tri(d, 0.025, 0.05, -0.5);
    else if (ARM === 'rings' && d < 0.03) {
      const F0 = tri(d, RSC, 0.03, 1), U0 = triU(d, RSC, 0.03, 1), b = Math.atan2(dy, dx), ai = b - th[i] - PHI, aj = b + Math.PI - th[j] - PHI;
      fr += F0 * (g1(ai) + g1(aj)) / 2; const Gd = (g1d(ai) + g1d(aj)) / 2;
      const sx = -U0 * Gd * dy / (d * d) * SCALE, sy = U0 * Gd * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
      tq[i] -= U0 * 0.5 * g1d(ai) * SCALE; tq[j] -= U0 * 0.5 * g1d(aj) * SCALE;
    }
    const f = fr * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; if (j >= NF) { fx[j] -= ux; fy[j] -= uy; }
  }
  for (let i = NF; i < NT; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; th[i] -= ROT * DT * tq[i] * FORCE; }
}
// readings
let placed = 0, nnSum = 0;
const cp = Int32Array.from({ length: NT }, (_, i) => i), cf = (q) => { while (cp[q] !== q) { cp[q] = cp[cp[q]]; q = cp[q]; } return q; };
for (let i = NF; i < NT; i++) {
  let best = 1, bk = -1; for (let j = 0; j < NF; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < best) { best = d; bk = kind[j]; } } if (bk === kind[i] - K) placed++;
  let nn = 1; for (let j = NF; j < NT; j++) if (j !== i) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < nn) nn = d; if (j > i && d < 0.02 && kind[j] === kind[i]) cp[cf(i)] = cf(j); } nnSum += nn;
}
const T2 = 2 * Math.PI, circ = (m, v) => Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * v[i]), 0), m.reduce((t, i) => t + Math.cos(T2 * v[i]), 0)) / T2;
const texture = [0, 1, 2, 3].map((k) => { const g = new Map(); for (let i = NF; i < NT; i++) if (kind[i] === K + k) { const q = cf(i); if (!g.has(q)) g.set(q, []); g.get(q).push(i); }
  const cl = [...g.values()].filter((m) => m.length >= 3); let ro = 0, nr = 0;
  for (const m of cl) if (m.length >= 4) { const cx = circ(m, x), cy = circ(m, y); let s2 = 0, n2 = 0; for (const i of m) { const rx = wrap(cx - x[i]), ry = wrap(cy - y[i]); if (Math.hypot(rx, ry) < 0.003) continue; s2 += Math.sin(Math.atan2(ry, rx) - th[i]); n2++; } if (n2) { ro += Math.abs(s2 / n2); nr++; } }
  return { clusters: cl.length, mean: cl.reduce((t, m) => t + m.length, 0) / (cl.length || 1), roundness: nr ? ro / nr : null }; });
const res = { arm: ARM, table: TABLE, placement: placed / NF, spacing: nnSum / NF, texture, seconds: [(t1 - t0) / 1000, (Date.now() - t1) / 1000] };
fs.writeFileSync(path.join(POS_DIR, `${ARM}-t${TABLE}.json`), JSON.stringify({ p: Array.from({ length: NT }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]) }));
say(`C359 · ${ARM} · table ${TABLE} · placement ${(100 * res.placement).toFixed(0)} % · child spacing ${res.spacing.toFixed(3)} · texture by region kind ${texture.map((q, k) => `k${k}: ${q.clusters}×${q.mean.toFixed(0)}${q.roundness === null ? '' : ' r' + q.roundness.toFixed(2)}`).join(' · ')} · ${res.seconds.map((q) => q.toFixed(0)).join(' + ')} s`);
fs.writeFileSync(path.join(__dirname, `results-${ARM}-t${TABLE}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${ARM}-t${TABLE}.txt`), out.join('\n') + '\n');

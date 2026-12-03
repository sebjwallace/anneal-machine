// C374 pilot (before the hypothesis): Gierer–Meinhardt activator–inhibitor on a fixed tissue (C373 part 3 control-s1, 800 cells), neighbours within 1.6 spacings,
// diffusion as relaxation towards the neighbour mean (edge-neutral). Third pilot: activator diffusion 0.015 to 0.02 with inhibitor 0.3 to 0.6, for spots of several cells. Writes pilot2.json for a picture.
'use strict';
const fs = require('fs');
const c = JSON.parse(fs.readFileSync('../C373-repeated-modules/part3/out/control-s1.json')).cells, N = c.length, w = (d) => d - Math.round(d);
const D = (i, j) => Math.hypot(w(c[i][0] - c[j][0]), w(c[i][1] - c[j][1]));
let sp = 0; for (let i = 0; i < N; i++) { let m = 9; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, D(i, j)); sp += m; } sp /= N;
const nb = Array.from({ length: N }, (_, i) => [...Array(N).keys()].filter((j) => j !== i && D(i, j) < 1.6 * sp));
const out = { sp };
const C = 0.01, MU = 0.01, NU = 0.02, RHO = 0.0001, ITERS = 40000;
for (const [DA, DH] of [[0.015, 0.3], [0.02, 0.4], [0.02, 0.6]]) {
  let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const a = Array.from({ length: N }, () => 2 * (1 + (rnd() - 0.5) * 0.02)), h = Array.from({ length: N }, () => 2);
  for (let t = 0; t < ITERS; t++) { // bounded
    const ma = a.map((_, i) => nb[i].length ? nb[i].reduce((p, j) => p + a[j], 0) / nb[i].length : a[i]), mh = h.map((_, i) => nb[i].length ? nb[i].reduce((p, j) => p + h[j], 0) / nb[i].length : h[i]);
    for (let i = 0; i < N; i++) { const da = C * a[i] * a[i] / h[i] - MU * a[i] + RHO + DA * (ma[i] - a[i]), dh = C * a[i] * a[i] - NU * h[i] + DH * (mh[i] - h[i]); a[i] = Math.max(0, a[i] + da); h[i] = Math.max(1e-6, h[i] + dh); }
  }
  const mx = Math.max(...a), hi = a.map((v) => v > 0.5 * mx), T = 2 * Math.PI;
  const cx = Math.atan2(c.reduce((p, q) => p + Math.sin(T * q[0]), 0), c.reduce((p, q) => p + Math.cos(T * q[0]), 0)) / T, cy = Math.atan2(c.reduce((p, q) => p + Math.sin(T * q[1]), 0), c.reduce((p, q) => p + Math.cos(T * q[1]), 0)) / T;
  const rr = c.map((q) => Math.hypot(w(q[0] - cx), w(q[1] - cy))), R = Math.max(...rr);
  const lab = new Array(N).fill(-1); let k = 0; for (let i = 0; i < N; i++) if (hi[i] && lab[i] < 0) { const q = [i]; lab[i] = k; while (q.length) { const x = q.pop(); for (const j of nb[x]) if (hi[j] && lab[j] < 0) { lab[j] = k; q.push(j); } } k++; }
  console.log(`DA ${DA} DH ${DH} · a range ${Math.min(...a).toFixed(2)} to ${mx.toFixed(2)} · high cells ${hi.filter(Boolean).length} · spots ${k} · high in inner half ${hi.filter((v, i) => v && rr[i] < 0.5 * R).length} (all cells in inner half ${rr.filter((v) => v < 0.5 * R).length} of ${N})`);
  out[DA + '/' + DH] = a.map((v) => +v.toFixed(3));
}
fs.writeFileSync('pilot3.json', JSON.stringify(out));

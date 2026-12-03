// C316 calibration (before the main runs, disclosed): Gierer–Meinhardt spot spacing on a fixed 64 × 64 square against γ.
'use strict';
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const S = makeSheet(64, 64), N = S.N, DA = 1, DH = 30, K = 0.01, NU = 1.5, DT = 0.005, STEPS = 20000;
function patches(f, thr) { const seen = new Uint8Array(N); let n = 0; for (let c = 0; c < N; c++) { if (seen[c] || f[c] <= thr) continue; n++; const st = [c]; seen[c] = 1; while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = S.at(X, Y); if (!seen[j] && f[j] > thr) { seen[j] = 1; st.push(j); } } } } return n; }
for (const g of [0.25, 0.5, 1, 2]) {
  const r = makeRandom(7100001), a = new Float64Array(N), h = new Float64Array(N), la = new Float64Array(N), lh = new Float64Array(N);
  for (let c = 0; c < N; c++) { a[c] = NU * (1 + 0.01 * normal(r)); h[c] = NU * (1 + 0.01 * normal(r)); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(a, la); S.laplacian(h, lh); for (let c = 0; c < N; c++) { const aa = a[c] * a[c]; a[c] += DT * (DA * la[c] + g * (aa / (h[c] * (1 + K * aa)) - a[c])); h[c] += DT * (DH * lh[c] + g * (aa - NU * h[c])); } }
  let m = 0, mx = -1e9, mn = 1e9; for (let c = 0; c < N; c++) { m += a[c] / N; mx = Math.max(mx, a[c]); mn = Math.min(mn, a[c]); }
  const n = patches(a, m); console.log(`γ ${g}: a range ${mn.toFixed(2)}–${mx.toFixed(2)} · patches ${n} · spacing about ${n ? Math.sqrt(N / n).toFixed(1) : '–'} cells`);
}

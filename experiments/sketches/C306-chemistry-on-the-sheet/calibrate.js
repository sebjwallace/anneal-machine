// C306 calibration (before the main runs, disclosed): repeat spacing of the free Turing pattern against γ.
'use strict';
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const S = makeSheet(64, 64), N = S.N, DU = 1, DV = 40, A = 0.1, B = 0.9, DT = 0.005, STEPS = 20000;
function patches(f, thr) { const seen = new Uint8Array(N); let n = 0; for (let c = 0; c < N; c++) { if (seen[c] || f[c] <= thr) continue; n++; const st = [c]; seen[c] = 1; while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= 64 || Y >= 64) continue; const j = S.at(X, Y); if (!seen[j] && f[j] > thr) { seen[j] = 1; st.push(j); } } } } return n; }
for (const g of [0.1, 0.2, 0.5, 1, 2]) {
  const r = makeRandom(6500001), u = new Float64Array(N), v = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) { u[c] = A + B + 0.01 * normal(r); v[c] = B / (A + B) ** 2 + 0.01 * normal(r); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g * (A - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g * (B - uuv)); } }
  let m = 0, mx = -1e9, mn = 1e9; for (let c = 0; c < N; c++) { m += u[c] / N; mx = Math.max(mx, u[c]); mn = Math.min(mn, u[c]); }
  const n = patches(u, m); console.log(`γ ${g}: u range ${mn.toFixed(2)}–${mx.toFixed(2)} · patches ${n} · spacing about ${n ? Math.sqrt(N / n).toFixed(1) : '–'} cells`);
}

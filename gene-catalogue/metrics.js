// Gene catalogue · readings shared by the battery and the search (provisional; see README).
'use strict';
function describe(w, g) {
  const { N, x, y, th, u, kind, wrap } = w, K = g.kinds, link = 1.5 * g.personal.radius, close = 1.3 * g.personal.radius;
  const par = Int32Array.from({ length: N }, (_, i) => i), f = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  let own = 0, all = 0, nem = 0, pol = 0;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > link || Math.abs(dy) > link) continue; const d = Math.hypot(dx, dy);
    if (d < link) par[f(i)] = f(j); if (d < close) { all++; if (kind[i] === kind[j]) own++; nem += Math.cos(2 * (th[i] - th[j])); pol += Math.cos(th[i] - th[j]); } }
  const groups = new Map(); for (let i = 0; i < N; i++) { const q = f(i); if (!groups.has(q)) groups.set(q, []); groups.get(q).push(i); }
  const cl = [...groups.values()].filter((m) => m.length >= 3).sort((a, b) => b.length - a.length), big = cl[0] || [];
  const T2 = 2 * Math.PI, centre = (m) => { if (w.wrapped) { const s = w.side; return [Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * x[i] / s), 0), m.reduce((t, i) => t + Math.cos(T2 * x[i] / s), 0)) / T2 * s, Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * y[i] / s), 0), m.reduce((t, i) => t + Math.cos(T2 * y[i] / s), 0)) / T2 * s]; } return [m.reduce((t, i) => t + x[i], 0) / m.length, m.reduce((t, i) => t + y[i], 0) / m.length]; };
  const kp = Int32Array.from({ length: N }, (_, i) => i), kf = (q) => { while (kp[q] !== q) { kp[q] = kp[kp[q]]; q = kp[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { if (kind[i] !== kind[j]) continue; const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) < link && Math.abs(dy) < link && Math.hypot(dx, dy) < link) kp[kf(i)] = kf(j); }
  const kg = new Map(); for (let i = 0; i < N; i++) { const q = kf(i); if (!kg.has(q)) kg.set(q, []); kg.get(q).push(i); }
  let ro = 0, nr = 0; for (const m of kg.values()) if (m.length >= 4) { const [cx, cy] = centre(m); let s = 0, n = 0; for (const i of m) { const rx = wrap(cx - x[i]), ry = wrap(cy - y[i]); if (Math.hypot(rx, ry) < 1e-4) continue; s += Math.sin(Math.atan2(ry, rx) - th[i]); n++; } if (n) { ro += Math.abs(s / n); nr++; } }
  let radial = null; if (K > 1 && big.length >= 3 * K) { const [cx, cy] = centre(big); radial = [...Array(K).keys()].map((k) => { const m = big.filter((i) => kind[i] === k); return m.length ? m.reduce((t, i) => t + Math.hypot(wrap(x[i] - cx), wrap(y[i] - cy)), 0) / m.length : 9; }); }
  let layering = 0; if (radial) { const rs = radial.filter((q) => q < 9), mr = rs.reduce((p, q) => p + q, 0) / rs.length; layering = Math.min(1, Math.sqrt(rs.reduce((p, q) => p + (q - mr) ** 2, 0) / rs.length) / (mr || 1)); }
  let regularity = 0; if (cl.length >= 3) { const sz = cl.map((m) => m.length), ms = sz.reduce((p, q) => p + q, 0) / sz.length; regularity = Math.max(0, 1 - Math.sqrt(sz.reduce((p, q) => p + (q - ms) ** 2, 0) / sz.length) / ms); }
  return { layering, regularity, clusters: cl.length, largestShare: big.length / N, meanCluster: cl.reduce((t, m) => t + m.length, 0) / (cl.length || 1), ownShare: K > 1 && all ? own / all : null, nematic: all ? nem / all : 0, polar: all ? pol / all : 0, roundness: nr ? ro / nr : 0, radial, fateA: g.state ? [...u].filter((q) => q > 0.5).length / N : null };
}
const rank = (v) => { const idx = v.map((q, k) => [q, k]).sort((a, b) => a[0] - b[0]); const r = new Array(v.length); idx.forEach(([, k], p) => { r[k] = p; }); return r; };
const spear = (a, b) => { const ra = rank(a), rb = rank(b), n = a.length; let d2 = 0; for (let k = 0; k < n; k++) d2 += (ra[k] - rb[k]) ** 2; return 1 - 6 * d2 / (n * (n * n - 1)); };
function similarity(a, b, N) { // provisional: mean agreement over scaled features, 0 to 1
  const fs2 = [[Math.log(1 + a.clusters) / Math.log(1 + N / 3), Math.log(1 + b.clusters) / Math.log(1 + N / 3)], [a.largestShare, b.largestShare], [Math.min(1, a.meanCluster / 50), Math.min(1, b.meanCluster / 50)],
    [Math.abs(a.nematic), Math.abs(b.nematic)], [Math.abs(a.polar), Math.abs(b.polar)], [a.roundness, b.roundness]];
  if (a.ownShare !== null && b.ownShare !== null) fs2.push([a.ownShare, b.ownShare]); if (a.fateA !== null) fs2.push([a.fateA, b.fateA]);
  const parts = fs2.map(([p, q]) => 1 - Math.min(1, Math.abs(p - q))); if (a.radial && b.radial) parts.push((1 + spear(a.radial, b.radial)) / 2);
  return parts.reduce((p, q) => p + q, 0) / parts.length;
}

// provisional structure score (a stand-in for the quality "structured, ordered, not messy"): the strongest of several kinds of order, each scaled 0 to 1
function structure(d, g) {
  const parts = { sorted: d.ownShare === null ? 0 : Math.max(0, (d.ownShare - 1 / g.kinds) / (1 - 1 / g.kinds)), layered: d.layering || 0, round: d.roundness, aligned: Math.max(Math.abs(d.nematic), Math.abs(d.polar)), regular: d.regularity || 0 };
  const gas = d.clusters === 0 || d.largestShare < 0.05; const best = Object.entries(parts).sort((a, b) => b[1] - a[1])[0];
  return { score: gas ? 0 : best[1], kind: gas ? 'gas' : best[0], parts };
}
module.exports = { describe, similarity, structure };

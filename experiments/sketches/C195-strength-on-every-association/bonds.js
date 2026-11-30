// C195 · bonds.js: a strength on every association between two cells at their relative position. Read hypothesis.md.
'use strict';
function learn(T, R) {
  const count = new Map(); for (const c of T) count.set(c, (count.get(c) || 0) + 1);
  const assoc = new Map();   // "a|b|d" -> tally: letter a here, letter b d to the right
  for (let i = 0; i < T.length; i++) for (let d = 1; d <= R && i + d < T.length; d++) { const k = T[i] + '|' + T[i + d] + '|' + d; assoc.set(k, (assoc.get(k) || 0) + 1); }
  const N = T.length;
  const raw = (a, b, d) => assoc.get(a + '|' + b + '|' + d) || 0;
  // how much an association stands out against its two letters' own frequencies (log scale; 0 = chance)
  const lift = (a, b, d) => { const t = raw(a, b, d); if (!t) return -Math.log2(N); return Math.log2(t * N / ((count.get(a) || 1) * (count.get(b) || 1))); };
  return { R, raw, lift, count, assoc };
}
// the bond across each gap (gap g lies between letters g-1 and g): every association that reaches across it
function bondsOf(T, m, use) {
  const s = use === 'raw' ? m.raw : m.lift, b = new Float64Array(T.length + 1);
  for (let g = 1; g < T.length; g++) { let x = 0; for (let i = Math.max(0, g - m.R); i < g; i++) for (let j = g; j < Math.min(T.length, i + m.R + 1); j++) x += s(T[i], T[j], j - i); b[g] = x; }
  return b;
}
// edges: a gap weaker than the gaps on both sides of it
function edges(T, b) { const e = []; for (let g = 1; g < T.length; g++) { const l = g > 1 ? b[g - 1] : Infinity, r = g + 1 < T.length ? b[g + 1] : Infinity; if (b[g] < l && b[g] < r) e.push(g); } return e; }
function cut(T, e) { const u = []; let a = 0; for (const g of e) { u.push(T.slice(a, g)); a = g; } u.push(T.slice(a)); return u; }
module.exports = { learn, bondsOf, edges, cut };

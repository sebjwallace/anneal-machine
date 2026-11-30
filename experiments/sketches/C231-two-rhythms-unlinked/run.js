// C231 · Two rhythms, unlinked. Standalone. See hypothesis.md.
// Two copies of C230's rhythm on separate places: nothing links them. How does the phase between them behave?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, CALL = 2, THETA = 1.5, THETA_A = 2.5, SWEEPS = 4000, RUNS = 50;
let seed = 53; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s;
function makeRhythm(rate, recover) {
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), members = x.map((s, p) => cellOf(p, s)), l = new Uint8Array(NS), held = new Set(members.slice(0, 3));
  for (const i of held) l[i] = 1;
  const r = { members, l, held, a: rnd() < 0.5 ? 1 : 0, tired: rnd() * 3.5, rate, recover };
  if (r.a) for (const i of members) l[i] = 1;
  return r;
}
function run({ rates, T }) {
  const R = rates.map((rt) => makeRhythm(rt, 0.05)), sig = (v) => (T < 0.01 ? (v > 0 ? 1 : 0) : rnd() < 1 / (1 + Math.exp(-v / T)) ? 1 : 0);
  // the two rhythms share one random update order (units of both, interleaved), but no cells and no links
  const units = []; for (let k = 0; k < 2; k++) for (let u = 0; u <= NS; u++) units.push([k, u]);
  const ons = [[], []];
  for (let s = 0; s < SWEEPS; s++) {
    for (let q = units.length - 1; q > 0; q--) { const j = Math.floor(rnd() * (q + 1)); [units[q], units[j]] = [units[j], units[q]]; }
    const before = R.map((r) => r.a);
    for (const [k, u] of units) {
      const r = R[k];
      if (u < NS) { if (r.held.has(u)) continue; let v = r.members.includes(u) && r.a ? CALL : 0; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && r.l[j]) v -= 5; } r.l[u] = sig(v - THETA); }
      else { let v = -r.tired; for (const i of r.members) v += r.l[i]; r.a = sig(v - THETA_A); }
    }
    R.forEach((r, k) => { r.tired = r.a ? r.tired + r.rate : r.tired * (1 - r.recover); if (r.a && !before[k]) ons[k].push(s); });
  }
  // keep only real cycles: drop switch-ons less than 60 sweeps after the previous one (C230's re-flickers)
  const clean = ons.map((o) => o.filter((t, i) => i === 0 || t - o[i - 1] >= 60));
  const phaseOf = (k, t) => { const o = clean[k]; let i = o.findIndex((x) => x > t) - 1; if (i < 0) return null; if (i + 1 >= o.length) return null; return (t - o[i]) / (o[i + 1] - o[i]); };
  const ph = clean[0].map((t) => phaseOf(1, t)).filter((x) => x !== null).filter((_, i, arr) => true);
  if (ph.length < 8) return null;
  const vec = (arr) => { let c = 0, s2 = 0; for (const p of arr) { c += Math.cos(2 * Math.PI * p); s2 += Math.sin(2 * Math.PI * p); } return [c / arr.length, s2 / arr.length]; };
  const [c, sn] = vec(ph), lock = Math.hypot(c, sn);
  const q = Math.floor(ph.length / 4), ang = (arr) => { const [x, y] = vec(arr); return Math.atan2(y, x) / (2 * Math.PI); };
  let drift = Math.abs(ang(ph.slice(-q)) - ang(ph.slice(0, q))); if (drift > 0.5) drift = 1 - drift;
  return { lock, drift, offset: ang(ph) };
}
const say = console.log;
say(`C231 · two rhythms, unlinked · ${RUNS} runs × ${SWEEPS} sweeps; lock 1 = a fixed offset, about 0 = any; drift = change of offset from the first to the last quarter (0 to 0.5 of a cycle)`);
for (const [name, cfg] of [['same beat, temperature 0.001', { rates: [0.03, 0.03], T: 0.001 }], ['same beat, temperature 0.1', { rates: [0.03, 0.03], T: 0.1 }], ['same beat, temperature 0.2', { rates: [0.03, 0.03], T: 0.2 }], ['different beats (0.03, 0.035), temperature 0.1', { rates: [0.03, 0.035], T: 0.1 }]]) {
  const res = []; for (let r = 0; r < RUNS; r++) { const x = run(cfg); if (x) res.push(x); }
  const m = (k) => res.reduce((a, b) => a + b[k], 0) / res.length;
  const offs = res.map((r) => ((r.offset % 1) + 1) % 1), bins = [0, 0, 0, 0]; offs.forEach((o) => bins[Math.min(3, Math.floor(o * 4))]++);
  say(`  ${name.padEnd(48)} | lock ${m('lock').toFixed(2)} · drift ${m('drift').toFixed(2)} of a cycle · offsets across runs by quarter: ${bins.join(', ')} (of ${res.length})`);
}

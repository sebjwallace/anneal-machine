// C230 · One rhythm. Standalone. See hypothesis.md.
// One assembly, X, alone: six places × 12 symbols; X's symbols held at 3 places, the other 3 free (or, in the control,
// held with different symbols). X's own cell tires while on and recovers while off. Is its blinking a rhythm?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, CALL = 2, THETA = 1.5, THETA_A = 2.5, SWEEPS = 3000, RUNS = 50;
let seed = 47; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s;
function run({ rate, recover, T, control }) {
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), members = x.map((s, p) => cellOf(p, s));
  const l = new Uint8Array(NS), held = new Set(); let a = 0, tired = 0;
  x.forEach((s, p) => { if (p < 3) held.add(cellOf(p, s)); else if (control) held.add(cellOf(p, (s + 1 + Math.floor(rnd() * (A - 1))) % A)); });
  for (const i of held) l[i] = 1;
  const sig = (v) => (T < 0.01 ? (v > 0 ? 1 : 0) : rnd() < 1 / (1 + Math.exp(-v / T)) ? 1 : 0);
  const units = [...Array(NS + 1).keys()], states = [];
  for (let s = 0; s < SWEEPS; s++) {
    for (let q = units.length - 1; q > 0; q--) { const r = Math.floor(rnd() * (q + 1)); [units[q], units[r]] = [units[r], units[q]]; }
    for (const u of units) {
      if (u < NS) { if (held.has(u)) continue; let v = members.includes(u) && a ? CALL : 0; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && l[j]) v -= 5; } l[u] = sig(v - THETA); }
      else { let v = -tired; for (const i of members) v += l[i]; a = sig(v - THETA_A); }
    }
    tired = a ? tired + rate : tired * (1 - recover);
    states.push(a);
  }
  // periods: from one switch-on to the next, after the first 200 sweeps
  const ons = []; for (let s = 201; s < SWEEPS; s++) if (states[s] && !states[s - 1]) ons.push(s);
  const periods = []; for (let i = 1; i < ons.length; i++) periods.push(ons[i] - ons[i - 1]);
  return periods;
}
const say = console.log;
const SETTINGS = [
  ['baseline (tiring 0.03, recovery 5%, temperature 0.1)', { rate: 0.03, recover: 0.05, T: 0.1 }],
  ['temperature 0.001 (nearly no noise)', { rate: 0.03, recover: 0.05, T: 0.001 }],
  ['temperature 0.05', { rate: 0.03, recover: 0.05, T: 0.05 }],
  ['temperature 0.2', { rate: 0.03, recover: 0.05, T: 0.2 }],
  ['temperature 0.3', { rate: 0.03, recover: 0.05, T: 0.3 }],
  ['tiring 0.01', { rate: 0.01, recover: 0.05, T: 0.1 }],
  ['tiring 0.1', { rate: 0.1, recover: 0.05, T: 0.1 }],
  ['recovery 2%', { rate: 0.03, recover: 0.02, T: 0.1 }],
  ['recovery 20%', { rate: 0.03, recover: 0.2, T: 0.1 }],
  ['control: no tiring, strained, temperature 0.3 (switching by chance)', { rate: 0, recover: 0.05, T: 0.3, control: true }],
];
say(`C230 · one rhythm · ${RUNS} runs × ${SWEEPS} sweeps; period = sweeps from one switch-on to the next; spread = standard deviation / average (0 a clock, about 1 at random)`);
for (const [name, cfg] of SETTINGS) {
  const all = []; for (let r = 0; r < RUNS; r++) all.push(...run(cfg));
  if (!all.length) { say(`  ${name.padEnd(68)} | no cycles`); continue; }
  const mean = all.reduce((x, y) => x + y, 0) / all.length, sd = Math.sqrt(all.reduce((x, y) => x + (y - mean) ** 2, 0) / all.length);
  say(`  ${name.padEnd(68)} | period ${mean.toFixed(1).padStart(6)} sweeps · spread ${(sd / mean).toFixed(2)} · cycles counted ${all.length}`);
}

// C234 · Binding by timing. Standalone. See hypothesis.md.
// Four rhythms (C230) on separate places: A1, B1 (object 1), A2, B2 (object 2). Same-object parts support each other
// (w); same-kind parts push each other off (c). Do the objects take turns, each with its parts together?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, CALL = 2, THETA = 1.5, THETA_A = 2.5, SWEEPS = 4000, RUNS = 50, T = 0.1;
let seed = 61; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s, NAMES = ['A1', 'B1', 'A2', 'B2'];
const SUPPORT = [[1], [0], [3], [2]], RIVAL = [[2], [3], [0], [1]]; // A1-B1, A2-B2 support; A1-A2, B1-B2 compete
function part(rate) {
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), members = x.map((s, p) => cellOf(p, s)), l = new Uint8Array(NS), held = new Set(members.slice(0, 3));
  for (const i of held) l[i] = 1;
  const r = { members, l, held, a: rnd() < 0.5 ? 1 : 0, tired: rnd() * 3.5, rate };
  if (r.a) for (const i of members) l[i] = 1;
  return r;
}
function run({ w, c, rate }) {
  const R = [0, 1, 2, 3].map(() => part(rate)), sig = (v) => (rnd() < 1 / (1 + Math.exp(-v / T)) ? 1 : 0);
  const units = []; for (let k = 0; k < 4; k++) for (let u = 0; u <= NS; u++) units.push([k, u]);
  const count = { o1: 0, o2: 0, swapped: 0, all: 0 };
  for (let s = 0; s < SWEEPS; s++) {
    for (let q = units.length - 1; q > 0; q--) { const j = Math.floor(rnd() * (q + 1)); [units[q], units[j]] = [units[j], units[q]]; }
    for (const [k, u] of units) {
      const r = R[k];
      if (u < NS) { if (r.held.has(u)) continue; let v = r.members.includes(u) && r.a ? CALL : 0; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && r.l[j]) v -= 5; } r.l[u] = sig(v - THETA); }
      else { let v = -r.tired; for (const i of r.members) v += r.l[i]; for (const o of SUPPORT[k]) if (R[o].a) v += w; for (const o of RIVAL[k]) if (R[o].a) v -= c; r.a = sig(v - THETA_A); }
    }
    for (const r of R) r.tired = r.a ? r.tired + r.rate : r.tired * 0.95;
    if (s < 200) continue;
    const [a1, b1, a2, b2] = R.map((r) => r.a);
    if (a1 && b1 && !a2 && !b2) count.o1++; else if (a2 && b2 && !a1 && !b1) count.o2++;
    else if ((a1 && b2 && !a2 && !b1) || (a2 && b1 && !a1 && !b2)) count.swapped++; else if (a1 && b1 && a2 && b2) count.all++;
  }
  const n = SWEEPS - 200; return { o1: count.o1 / n, o2: count.o2 / n, swapped: count.swapped / n, all: count.all / n };
}
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
say(`C234 · binding by timing · four rhythms; ${RUNS} runs × ${SWEEPS} sweeps; temperature ${T}; shares of sweeps after the first 200`);
say(`\n  condition                         | object 1 clean | object 2 clean | swapped | all four on | runs where both objects get 10%+`);
for (const [name, cfg] of [['1 full (support 1, competition 2)', { w: 1, c: 2, rate: 0.03 }], ['2 no support', { w: 0, c: 2, rate: 0.03 }], ['3 no competition', { w: 1, c: 0, rate: 0.03 }], ['4 no tiring', { w: 1, c: 2, rate: 0 }]]) {
  const res = []; for (let r = 0; r < RUNS; r++) res.push(run(cfg));
  const m = (k) => res.reduce((a, b) => a + b[k], 0) / RUNS, both = res.filter((r) => r.o1 >= 0.1 && r.o2 >= 0.1).length;
  say(`  ${name.padEnd(33)} |      ${pct(m('o1'))}      |      ${pct(m('o2'))}      |  ${pct(m('swapped'))}   |    ${pct(m('all'))}     | ${both} of ${RUNS}`);
}

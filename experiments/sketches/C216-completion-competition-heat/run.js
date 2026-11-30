// C216 · Completion, competition and heat. Standalone: no code from earlier experiments.
// Cells: one per (place, letter) on a three-place stretch of ledger. Assemblies, placed by hand, bond their members (+1
// each). Two cells at the same place exclude each other (−β). A cell comes on with a chance that rises smoothly with its
// support above the threshold θ (temperature T). Held letters stay on. See hypothesis.md.
// node run.js            → prints the results and writes trace.json (for viewer.html)
'use strict';
const fs = require('fs'), path = require('path');

const PLACES = 3, LETTERS = ['c', 'a', 't', 'o', 'd', 'g', 'x', 'y', 'z'];
const ASSEMBLIES = ['cat', 'cot', 'dog'];
const THETA = 0.5, T = 0.1, SWEEPS = 200, RUNS = 200;
const BETAS = [0.5, 1, 1.5, 2, 2.5, 3, 4];

// ── the network ──
const cellId = (place, letter) => place * LETTERS.length + LETTERS.indexOf(letter);
const N = PLACES * LETTERS.length, nameOf = (i) => `${LETTERS[i % LETTERS.length]}@${Math.floor(i / LETTERS.length)}`;
function build(beta) {
  const w = Array.from({ length: N }, () => new Float64Array(N));
  for (const a of ASSEMBLIES) { const m = [...a].map((ch, p) => cellId(p, ch)); for (const i of m) for (const j of m) if (i !== j) w[i][j] = 1; }
  for (let p = 0; p < PLACES; p++) for (const x of LETTERS) for (const y of LETTERS) if (x !== y) w[cellId(p, x)][cellId(p, y)] = -beta;
  return w;
}
const support = (w, s, i) => { let v = 0; for (let j = 0; j < N; j++) if (s[j]) v += w[i][j]; return v; };
function energy(w, s) { let e = 0; for (let i = 0; i < N; i++) if (s[i]) { e += THETA; for (let j = i + 1; j < N; j++) if (s[j]) e -= w[i][j]; } return e; }
function pulledBothWays(w, s, held) { let t = 0; for (let i = 0; i < N; i++) { if (held.has(i)) continue; let on = 0, off = 0; for (let j = 0; j < N; j++) if (s[j]) { if (w[i][j] > 0) on += w[i][j]; else off -= w[i][j]; } t += Math.min(on, off); } return t; }
// a held letter is explained when a whole assembly containing it is on (fixed after the first run: one partner on was too weak)
const MEMBERS = ASSEMBLIES.map((a) => [...a].map((ch, p) => cellId(p, ch)));
const explained = (w, s, held) => [...held].filter((i) => MEMBERS.some((m) => m.includes(i) && m.every((j) => s[j]))).length;

// one run: `page` is three characters ('.' = nothing written); `hold` = keep the page on throughout, else a brief cue
function run(w, page, hold, rnd, trace) {
  const s = new Uint8Array(N), held = new Set();
  [...page].forEach((ch, p) => { if (ch !== '.') { s[cellId(p, ch)] = 1; if (hold) held.add(cellId(p, ch)); } });
  const order = [...Array(N).keys()], m = { restless: 0, energy: 0, pulled: 0, explained: 0 };
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    for (let k = N - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [order[k], order[r]] = [order[r], order[k]]; }
    let flips = 0;
    for (const i of order) {
      if (held.has(i)) continue;
      if (!hold && sweep === 0 && s[i] && page[Math.floor(i / LETTERS.length)] === LETTERS[i % LETTERS.length]) continue; // cue holds for one sweep
      const on = rnd() < 1 / (1 + Math.exp(-(support(w, s, i) - THETA) / T)) ? 1 : 0;
      if (on !== s[i]) { s[i] = on; flips++; }
    }
    if (trace) trace.push([...s]);
    if (sweep >= SWEEPS / 2) { m.restless += flips; m.energy += energy(w, s); m.pulled += pulledBothWays(w, s, held); m.explained += held.size ? explained(w, s, held) / held.size : NaN; }
  }
  const half = SWEEPS / 2; for (const k in m) m[k] /= half;
  const final = [...Array(PLACES).keys()].map((p) => LETTERS.filter((ch) => s[cellId(p, ch)]).join('') || '.').join(' | ');
  return { ...m, final };
}

const CASES = [
  ['1 completion', 'ca.', true],
  ['2 competition', 'c.t', true],
  ['3 misfit, held', 'cog', true],
  ['4 misfit, let go', 'cog', false],
  ['5 gap', 'xyz', true],
];

const say = console.log, f = (x, d = 2) => (Number.isNaN(x) ? '  –  ' : x.toFixed(d).padStart(5));
let seed = 11; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const table = {};
say(`C216 · completion, competition and heat · ${RUNS} runs each, ${SWEEPS} sweeps, θ ${THETA}, T ${T}; measures averaged over the last ${SWEEPS / 2} sweeps`);
for (const [name, page, hold] of CASES) {
  say(`\n${name}: page "${page}" ${hold ? 'held' : 'given as a brief cue, then let go'}`);
  say(`   β  | energy | restless (flips/sweep) | pulled both ways | evidence explained | what it settled to (share of runs)`);
  for (const beta of BETAS) {
    const w = build(beta), acc = { energy: 0, restless: 0, pulled: 0, explained: 0 }, ends = new Map();
    for (let r = 0; r < RUNS; r++) { const m = run(w, page, hold, rnd); for (const k in acc) acc[k] += m[k] / RUNS; ends.set(m.final, (ends.get(m.final) || 0) + 1); }
    const top = [...ends].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([e, n]) => `"${e}" ${Math.round((100 * n) / RUNS)}%`).join(', ');
    table[`${name}|${beta}`] = { ...acc, top };
    say(`  ${String(beta).padStart(3)} | ${f(acc.energy)}  | ${f(acc.restless)}                  | ${f(acc.pulled)}            | ${hold ? f(100 * acc.explained, 0) + '%' : '  –  '}             | ${top}`);
  }
}

// one traced run per case at β = 2, for the viewer
const traces = {}; const w2 = build(2);
for (const [name, page, hold] of CASES) { const tr = []; seed = 101; run(w2, page, hold, rnd, tr); traces[name] = { page, hold, frames: tr }; }
fs.writeFileSync(path.join(__dirname, 'trace.json'), JSON.stringify({ cells: [...Array(N).keys()].map(nameOf), traces, table, betas: BETAS }));

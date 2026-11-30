// C233 · Weak support and timing. Standalone. See hypothesis.md.
// C221's lab: "c _ t" held, "cat" and "cot" tied; a context adds w to "cat"'s own cell. With and without tiring, at two
// temperatures: of the time either is whole, what share is "cat"?
// node run.js
'use strict';
const LETTERS = ['c', 'a', 't', 'o', 'd', 'g'], L = LETTERS.length, NL = 3 * L, CALL = 2, THETA = 1.5, BETA = 5, RUNS = 100, SWEEPS = 600;
let seed = 59; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cell = (p, ch) => p * L + LETTERS.indexOf(ch), ASM = ['cat', 'cot'].map((w) => [...w].map((ch, p) => cell(p, ch)));
const OF = Array.from({ length: NL }, () => []); ASM.forEach((m, id) => m.forEach((i) => OF[i].push(id)));
function run(w, rate, T) {
  const l = new Uint8Array(NL), a = new Uint8Array(2), tired = new Float64Array(2), held = new Set([cell(0, 'c'), cell(2, 't')]); for (const i of held) l[i] = 1;
  const units = [...Array(NL + 2).keys()]; let cat = 0, cot = 0;
  for (let s = 0; s < SWEEPS; s++) {
    for (let q = units.length - 1; q > 0; q--) { const r = Math.floor(rnd() * (q + 1)); [units[q], units[r]] = [units[r], units[q]]; }
    for (const u of units) {
      if (u < NL) { if (held.has(u)) continue; let v = 0; for (const id of OF[u]) if (a[id]) v += CALL; const p0 = Math.floor(u / L); for (let q = 0; q < L; q++) { const j = p0 * L + q; if (j !== u && l[j]) v -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0; }
      else { const id = u - NL; let v = -tired[id] + (id === 0 ? w : 0); for (const i of ASM[id]) v += l[i]; a[id] = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0; }
    }
    for (let id = 0; id < 2; id++) tired[id] = a[id] ? tired[id] + rate : tired[id] * 0.95;
    if (s >= 50) { if (a[0] && ASM[0].every((i) => l[i])) cat++; else if (a[1] && ASM[1].every((i) => l[i])) cot++; }
  }
  return [cat, cot];
}
const say = console.log, WS = [0, 0.1, 0.25, 0.5, 1];
say(`C233 · weak support and timing · "c _ t" held; a context adds w to "cat"'s own cell; ${RUNS} runs × ${SWEEPS} sweeps; share of the time either is whole that is "cat" (50% = no bias)`);
say(`\n  condition                         | ${WS.map((w) => `w ${w}`.padStart(7)).join(' ')}`);
for (const [name, rate, T] of [['no tiring, temperature 0.1', 0, 0.1], ['no tiring, temperature 0.2', 0, 0.2], ['tiring 0.03, temperature 0.1', 0.03, 0.1], ['tiring 0.03, temperature 0.2', 0.03, 0.2]]) {
  const cols = WS.map((w) => { let c = 0, o = 0; for (let r = 0; r < RUNS; r++) { const [x, y] = run(w, rate, T); c += x; o += y; } return `${Math.round((100 * c) / (c + o))}%`.padStart(7); });
  say(`  ${name.padEnd(33)} | ${cols.join(' ')}`);
}

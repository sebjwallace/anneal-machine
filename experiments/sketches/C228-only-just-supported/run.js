// C228 · Only just supported. Standalone. See hypothesis.md.
// Six places × 12 symbols; ten stored items as assemblies with their own cells. X's symbol held at k places; the rest
// held with other symbols (completion blocked) or free (completion free). How often is X's cell on, and how often does
// it drop out, by margin and temperature?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, M = 10, CALL = 2, THETA = 1.5, THETA_A = 2.5, BETA = 5, SWEEPS = 200, RUNS = 100;
let seed = 41; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s;

function run(k, blocked, T) {
  const list = Array.from({ length: M }, () => Array.from({ length: P }, () => Math.floor(rnd() * A)));
  const members = list.map((it) => it.map((s, p) => cellOf(p, s))), of = Array.from({ length: NS }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  const l = new Uint8Array(NS), a = new Uint8Array(M), held = new Set(), places = [...Array(P).keys()].sort(() => rnd() - 0.5);
  places.forEach((p, i) => { if (i < k) held.add(cellOf(p, list[0][p])); else if (blocked) held.add(cellOf(p, (list[0][p] + 1 + Math.floor(rnd() * (A - 1))) % A)); });
  for (const i of held) l[i] = 1;
  const units = [...Array(NS + M).keys()]; let on = 0, drops = 0, prev = 0;
  for (let s = 0; s < SWEEPS; s++) {
    for (let q = units.length - 1; q > 0; q--) { const r = Math.floor(rnd() * (q + 1)); [units[q], units[r]] = [units[r], units[q]]; }
    for (const u of units) {
      if (u < NS) { if (held.has(u)) continue; let v = 0; for (const j of of[u]) if (a[j]) v += CALL; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && l[j]) v -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0; }
      else { const j = u - NS; let v = 0; for (const i of members[j]) v += l[i]; a[j] = rnd() < 1 / (1 + Math.exp(-(v - THETA_A) / T)) ? 1 : 0; }
    }
    if (s >= 20) { on += a[0]; if (prev && !a[0]) drops++; } prev = a[0];
  }
  return { on: on / (SWEEPS - 20), drops: (100 * drops) / (SWEEPS - 20) };
}
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
say(`C228 · only just supported · ${RUNS} runs × ${SWEEPS} sweeps; X's cell measured after the first 20 sweeps`);
for (const blocked of [true, false]) {
  say(`\n${blocked ? 'Part 1 · completion blocked (the other places hold different symbols)' : 'Part 2 · completion free (the other places are blank)'}`);
  say(`  X's places held (margin) | ${[0.05, 0.1, 0.2, 0.3].map((t) => `T ${t}: cell on · drop-outs per 100 sweeps`).join(' | ')}`);
  for (const k of [3, 4, 5, 6]) {
    const cols = []; for (const T of [0.05, 0.1, 0.2, 0.3]) { let on = 0, dr = 0; for (let r = 0; r < RUNS; r++) { const R = run(k, blocked, T); on += R.on / RUNS; dr += R.drops / RUNS; } cols.push(`${pct(on).padStart(4)} · ${dr.toFixed(1).padStart(4)}`); }
    say(`  ${k} (${(k - 2.5).toFixed(1)})                  | ${cols.join('              | ')}`);
  }
}

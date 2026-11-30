// C217 · Strain and its cause, with each assembly a whole. Standalone. See hypothesis.md and findings.md.
// Five places (first, second, middle, third, end), digits 0 to 9 at each. Each one-step sum a+b=c is an assembly placed
// over (first, second, middle) and again over (middle, third, end). An assembly has a cell of its own: it comes on when
// two of its members are on together (each member gives it 1; threshold 1.5), and when on it calls each member (2).
// Digits at the same place exclude each other (β). There are no direct bonds between digits: that version (pairwise/)
// could not add. The miscalibrated substrate holds "2+3=4" instead of "2+3=5".
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const PLACES = ['first', 'second', 'middle', 'third', 'end'], D = 10, ND = PLACES.length * D;
const BETA = Number(process.env.BETA || 5), CALL = 2, THETA = 1.5, T = 0.1, SWEEPS = 200, RUNS = 200, HEAT_AT = 20, LEARN_SWEEPS = 400;
const cell = (p, d) => p * D + d, placeOf = (i) => Math.floor(i / D), nm = (i) => `${PLACES[placeOf(i)]} ${i % D}`;
const STEPS = [[0, 1, 2], [2, 3, 4]];
const labelOf = (m) => { const by = new Map(m.map((i) => [placeOf(i), i % D])); const st = by.has(0) || by.has(1) ? 0 : 1; const [p, q, r] = STEPS[st]; const g = (k) => (by.has(k) ? by.get(k) : '?'); const extra = [...by.keys()].filter((k) => !STEPS[st].includes(k)); return `${g(p)}+${g(q)}=${g(r)}${st ? ' (second step)' : ''}${extra.length ? ' with ' + extra.map((k) => `${PLACES[k]} ${by.get(k)}`).join(', ') : ''}`; };

function substrate(wrong) {
  const S = { asm: [], of: Array.from({ length: ND }, () => []), keys: new Set() };
  for (let a = 0; a <= 9; a++) for (let b = 0; a + b <= 9; b++) { const c = wrong && a === 2 && b === 3 ? 4 : a + b; for (const [p, q, r] of STEPS) add(S, [cell(p, a), cell(q, b), cell(r, c)], false); }
  return S;
}
function add(S, members, learnt) { const key = [...members].sort((x, y) => x - y).join(','); if (S.keys.has(key)) return false; S.keys.add(key); const id = S.asm.length; S.asm.push({ m: members, learnt, label: labelOf(members) }); for (const i of members) S.of[i].push(id); return true; }

function run(S, page, rnd, { sweeps = SWEEPS, learn = false } = {}) {
  const d = new Uint8Array(ND), held = new Set(); let a = new Uint8Array(S.asm.length);
  page.forEach((x, p) => { if (typeof x === 'number') { d[cell(p, x)] = 1; held.add(cell(p, x)); } });
  const live = (i) => !held.has(i) && page[placeOf(i)] !== null;
  const asmSupport = (id) => S.asm[id].m.reduce((s, i) => s + d[i], 0);
  const calls = (i) => { let on = 0; for (const id of S.of[i]) if (a[id]) on += CALL; return on; };
  const refusal = (i) => { let off = 0; const p = placeOf(i); for (let k = 0; k < D; k++) { const j = cell(p, k); if (j !== i && d[j]) off += BETA; } return off; };
  const strainOf = (i) => { const on = calls(i); return on >= THETA ? Math.min(on, refusal(i)) : 0; };
  const heat = new Float64Array(ND), formed = [], acc = { strain: new Float64Array(ND), refused: new Map(), blame: new Map(), n: 0 };
  for (let sweep = 0; sweep < sweeps; sweep++) {
    if (a.length < S.asm.length) { const b = new Uint8Array(S.asm.length); b.set(a); a = b; }
    const units = []; for (let i = 0; i < ND; i++) if (live(i)) units.push(i); for (let id = 0; id < S.asm.length; id++) units.push(ND + id);
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      const net = u < ND ? calls(u) - refusal(u) : asmSupport(u - ND);
      const on = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0;
      if (u < ND) d[u] = on; else a[u - ND] = on;
    }
    if (learn) for (let i = 0; i < ND; i++) { if (!live(i)) continue; heat[i] += strainOf(i); if (heat[i] < HEAT_AT) continue; heat[i] = 0;
      // release: for each assembly calling this refused cell, bind its members that are on with the cell that refused it
      const refusers = []; for (let k = 0; k < D; k++) { const j = cell(placeOf(i), k); if (j !== i && d[j]) refusers.push(j); }
      for (const id of S.of[i]) if (a[id]) { const on = S.asm[id].m.filter((j) => j !== i && d[j]); for (const r of refusers) if (add(S, [...on, r], true)) formed.push(S.asm[S.asm.length - 1].label); } }
    if (sweep >= sweeps / 2) { acc.n++; for (let i = 0; i < ND; i++) if (live(i)) acc.strain[i] += strainOf(i);
      for (let id = 0; id < S.asm.length; id++) if (a[id]) for (const i of S.asm[id].m) if (!d[i] && live(i) && refusal(i) > 0) { acc.refused.set(S.asm[id].label, (acc.refused.get(S.asm[id].label) || 0) + 1);
        // who blocks whom (added after the first results, disclosed): the rival digit on at this place was put there by the page, or by the assemblies that are on and call it
        for (let k = 0; k < D; k++) { const j = cell(placeOf(i), k); if (j === i || !d[j]) continue; const now = new Set(); if (held.has(j)) now.add(`${S.asm[id].label}|the page`); for (const y of S.of[j]) if (a[y] && y !== id) now.add(`${S.asm[id].label}|${S.asm[y].label}`); for (const k2 of now) acc.blame.set(k2, (acc.blame.get(k2) || 0) + 1); } } }
  }
  const read = (p) => { const on = []; for (let k = 0; k < D; k++) if (d[cell(p, k)]) on.push(k); return on.join('/') || '.'; };
  return { acc, formed, read };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 3; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const P = (...x) => x, show = (page) => page.map((x) => (x === null ? '·' : x)).join(' ');
const dist = (m, n) => [...m].sort((x, y) => y[1] - x[1]).slice(0, 3).map(([k, v]) => `${k} ${pct(v / n)}`).join(', ');
const total = (acc) => acc.strain.reduce((x, y) => x + y, 0) / acc.n;

say(`C217 · strain and its cause (each assembly a whole) · β ${BETA}, call ${CALL}, θ ${THETA}, T ${T}; ${RUNS} runs × ${SWEEPS} sweeps; measures over the last half`);
say(`pages: first second middle third end ("_" blank, in play; "·" not in play)\n\nPart A: where strain shows (no learning)`);
const CASES = [
  ['a fault nothing contradicts: "2+3=?"', true, P(2, 3, '_', null, null)],
  ['the fault meets the truth: "2+3=5"', true, P(2, 3, 5, null, null)],
  ['fault upstream, contradiction downstream: "2+3, then +1 = 6"', true, P(2, 3, '_', 1, 6)],
  ['control (correct substrate), same page', false, P(2, 3, '_', 1, 6)],
  ['correct substrate, a mistake on the page: "2+4, then +1 = 6"', false, P(2, 4, '_', 1, 6)],
  ['never uses the fault: "4+1=5" (second step)', true, P(null, null, 4, 1, 5)],
  ['never uses the fault: "5+1=6" (second step)', true, P(null, null, 5, 1, 6)],
  ['never uses the fault: "1+3, then +1 = 5"', true, P(1, 3, '_', 1, 5)],
  ['uses the fault, consistent with it: "2+3, then +1 = 5"', true, P(2, 3, '_', 1, 5)],
];
const tally = new Map(), report = [], conflicts = new Map(); const link = (x, y) => { if (!conflicts.has(x)) conflicts.set(x, new Set()); conflicts.get(x).add(y); };
for (const [name, wrong, page] of CASES) {
  const strain = new Float64Array(ND), refused = new Map(), mids = new Map(); let tot = 0;
  for (let r = 0; r < RUNS; r++) { const R = run(substrate(wrong), page, rnd); tot += total(R.acc) / RUNS;
    for (let i = 0; i < ND; i++) strain[i] += R.acc.strain[i] / R.acc.n / RUNS;
    for (const [k, v] of R.acc.refused) refused.set(k, (refused.get(k) || 0) + v / R.acc.n / RUNS);
    const m = R.read(2); mids.set(m, (mids.get(m) || 0) + 1);
    if (wrong) for (const [pair, n] of R.acc.blame) { if (n < R.acc.n / 2) continue; /* settled conflicts only: held at least half the settled sweeps (added after a noisy first count, disclosed) */ const [x, y] = pair.split('|'); link(x, y); if (y !== 'the page') link(y, x); } }
  const where = [...strain.entries()].filter(([, v]) => v > 0.05).sort((x, y) => y[1] - x[1]).map(([i, v]) => `${nm(i)} (${v.toFixed(2)})`);
  const ref = [...refused].filter(([, v]) => v > 0.02).sort((x, y) => y[1] - x[1]).map(([k, v]) => `"${k}" ${pct(v)}`);
  if (wrong) for (const [k, v] of refused) tally.set(k, (tally.get(k) || 0) + v);
  say(`\n${name}  [page ${show(page)}]`);
  say(`  total strain ${tot.toFixed(2)} · middle settles to: ${dist(mids, RUNS)}`);
  say(`  strained cells: ${where.join(' · ') || 'none'}`);
  say(`  assemblies called but refused (share of time): ${ref.join(' · ') || 'none'}`);
  report.push({ name, page: show(page), total: tot, where, ref, mids: dist(mids, RUNS) });
}
const across = [...tally].sort((x, y) => y[1] - x[1]).map(([k, v]) => `"${k}" ${v.toFixed(2)}`);
say(`\nacross every page for the miscalibrated substrate, assemblies called but refused (summed share of time): ${across.slice(0, 8).join(' · ')}`);
const hubs = [...conflicts].filter(([k]) => k !== 'the page').sort((x, y) => y[1].size - x[1].size).slice(0, 8).map(([k, v]) => `"${k}" in conflict with ${v.size}: ${[...v].map((z) => (z === 'the page' ? 'the page' : `"${z}"`)).join(', ')}`);
say(`who blocks whom, across every page for the miscalibrated substrate (distinct partners, not how often):\n  ${hubs.join('\n  ')}`);

say(`\nPart B: strain builds into heat; at ${HEAT_AT} it is released by binding, for each assembly calling the refused cell, its members that are on with the cell that refused it (a new assembly; nothing removed). Held ${LEARN_SWEEPS} sweeps; ${RUNS} fresh substrates each`);
const partB = [];
for (const [name, page] of [['"2+3=5" held', P(2, 3, 5, null, null)], ['"2+3, then +1 = 6" held', P(2, 3, '_', 1, 6)]]) {
  const formed = new Map(), pr = { a: new Map(), b: new Map(), c: new Map() }; let before = 0, after = 0;
  for (let r = 0; r < RUNS; r++) {
    const S = substrate(true); before += total(run(S, page, rnd).acc) / RUNS;
    const L = run(S, page, rnd, { sweeps: LEARN_SWEEPS, learn: true }); const kinds = new Set(L.formed); if (!kinds.size) kinds.add('(nothing)'); for (const k of kinds) formed.set(k, (formed.get(k) || 0) + 1);
    after += total(run(S, page, rnd).acc) / RUNS;
    if (r < 50) for (const [k, pg, pl] of [['a', P(2, 3, '_', null, null), 2], ['b', P(null, null, 4, 1, '_'), 4], ['c', P(2, 3, '_', 1, '_'), 4]]) for (let q = 0; q < 20; q++) { const v = run(S, pg, rnd, { sweeps: 60 }).read(pl); pr[k].set(v, (pr[k].get(v) || 0) + 1); }
  }
  const fm = [...formed].sort((x, y) => y[1] - x[1]).map(([k, v]) => `"${k}" ${pct(v / RUNS)}`).join(' · ');
  say(`\n${name}: total strain on the held page before ${before.toFixed(2)}, after ${after.toFixed(2)}`);
  say(`  new assemblies formed (share of runs): ${fm}`);
  say(`  afterwards (50 substrates × 20 probes): "2+3=?" middle → ${dist(pr.a, 1000)} · "4+1=?" end → ${dist(pr.b, 1000)} · "2+3, then +1 = ?" end → ${dist(pr.c, 1000)}`);
  partB.push({ name, before, after, formed: fm, probes: { a: dist(pr.a, 1000), b: dist(pr.b, 1000), c: dist(pr.c, 1000) } });
}
fs.writeFileSync(path.join(__dirname, `results-beta${BETA}.json`), JSON.stringify({ report, across, partB }));

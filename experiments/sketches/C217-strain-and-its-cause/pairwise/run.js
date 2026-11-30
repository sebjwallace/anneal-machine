// 02 · Strain and its cause. Standalone. See hypothesis.md.
// Five places (first, second, middle, third, end), digits 0 to 9 at each. One-step sums a+b=c placed by hand over
// (first, second, middle) and over (middle, third, end); members bonded (1); same-place digits exclude (−β).
// The miscalibrated substrate holds "2+3=4" instead of "2+3=5". Part A: where strain shows. Part B: heat forms bonds.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const PLACES = ['first', 'second', 'middle', 'third', 'end'], D = 10, N = PLACES.length * D;
let BETA = Number(process.env.BETA || 5); const THETA = 1.5, T = 0.1, SWEEPS = 200, RUNS = 200, HEAT_AT = 20, LEARN_SWEEPS = 400;
const cell = (p, d) => p * D + d, nm = (i) => `${PLACES[Math.floor(i / D)]} ${i % D}`;
const STEPS = [[0, 1, 2], [2, 3, 4]];

function substrate(wrong) {
  const bond = Array.from({ length: N }, () => new Uint8Array(N)), sums = [];
  for (let a = 0; a <= 9; a++) for (let b = 0; a + b <= 9; b++) {
    const c = wrong && a === 2 && b === 3 ? 4 : a + b;
    for (const [s, [p, q, r]] of STEPS.entries()) { const m = [cell(p, a), cell(q, b), cell(r, c)]; sums.push({ label: `${a}+${b}=${c}${s ? ' (second step)' : ''}`, m }); for (const i of m) for (const j of m) if (i !== j) bond[i][j] = 1; }
  }
  return { bond, sums };
}
const weight = (S, i, j) => (i === j ? 0 : Math.floor(i / D) === Math.floor(j / D) ? -BETA : S.bond[i][j]);
function pushes(S, s, i) { let on = 0, off = 0; for (let j = 0; j < N; j++) if (s[j]) { const w = weight(S, i, j); if (w > 0) on += w; else off -= w; } return [on, off]; }
// strain: a completion called for (support enough to come on) and refused (fixed after the first run; in 01, θ 0.5, any partner was a call)
const strainOf = (S, s, i) => { const [on, off] = pushes(S, s, i); return on >= THETA ? Math.min(on, off) : 0; };

// page: array of five entries, a digit or null (blank / unused)
function run(S, page, rnd, { sweeps = SWEEPS, learn = false, record = null } = {}) {
  const s = new Uint8Array(N), held = new Set();
  page.forEach((d, p) => { if (typeof d === 'number') { s[cell(p, d)] = 1; held.add(cell(p, d)); } });
  const live = (i) => !held.has(i) && page[Math.floor(i / D)] !== null; // places not in play stay off (fixed after the first run)
  const heat = new Float64Array(N), formed = [], acc = { strain: new Float64Array(N), refused: new Map(), sweeps: 0 }, order = [...Array(N).keys()];
  for (let sweep = 0; sweep < sweeps; sweep++) {
    for (let k = N - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [order[k], order[r]] = [order[r], order[k]]; }
    for (const i of order) { if (!live(i)) continue; const [on, off] = pushes(S, s, i); s[i] = rnd() < 1 / (1 + Math.exp(-(on - off - THETA) / T)) ? 1 : 0; }
    if (learn) for (let i = 0; i < N; i++) { if (!live(i)) continue; heat[i] += strainOf(S, s, i); if (heat[i] >= HEAT_AT) {
      const group = [i]; for (let j = 0; j < N; j++) if (s[j] && weight(S, i, j) !== 0) group.push(j);
      const fresh = []; for (const a of group) for (const b of group) if (a < b && Math.floor(a / D) !== Math.floor(b / D) && !S.bond[a][b]) { S.bond[a][b] = S.bond[b][a] = 1; fresh.push([a, b]); }
      formed.push({ at: i, group, fresh: fresh.length }); heat[i] = 0; } }
    if (sweep >= sweeps / 2) { acc.sweeps++; for (let i = 0; i < N; i++) if (live(i)) acc.strain[i] += strainOf(S, s, i);
      for (const a of S.sums) { const on = a.m.filter((j) => s[j]).length; if (on === 2) { const miss = a.m.find((j) => !s[j]); if (live(miss) && pushes(S, s, miss)[1] > 0) acc.refused.set(a.label, (acc.refused.get(a.label) || 0) + 1); } } }
    if (record) record.push([...s]);
  }
  const read = (p) => { const on = []; for (let d = 0; d < D; d++) if (s[cell(p, d)]) on.push(d); return on.join('/') || '.'; };
  return { s, acc, formed, read, held };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 3; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const P = (a, b, m, c, e) => [a, b, m, c, e];
const show = (page) => page.map((d) => (d === null ? '·' : d)).join(' ');

// ── Part A ──
say(`02 · strain and its cause · exclusion β ${BETA}, θ ${THETA}, T ${T}; ${RUNS} runs × ${SWEEPS} sweeps; strain averaged over the last half`);
say(`pages are: first second middle third end ("_" = blank, in play; "·" = not in play)\n\nPart A: where strain shows (no learning)`);
const CASES = [
  ['a fault nothing contradicts: "2+3=?"', true, P(2, 3, '_', null, null)],
  ['the fault meets the truth: "2+3=5"', true, P(2, 3, 5, null, null)],
  ['fault upstream, contradiction downstream: "2+3, then +1 = 6"', true, P(2, 3, '_', 1, 6)],
  ['control (correct substrate), same page', false, P(2, 3, '_', 1, 6)],
  ['a mistake on the page (correct substrate): "2+4, then +1 = 6"', false, P(2, 4, '_', 1, 6)],
  ['never uses the fault: "4+1=5" (second step)', true, P(null, null, 4, 1, 5)],
  ['never uses the fault: "5+1=6" (second step)', true, P(null, null, 5, 1, 6)],
  ['never uses the fault: "1+3, then +1 = 5"', true, P(1, 3, '_', 1, 5)],
];
const tally = new Map(), out = { A: [] };
for (const [name, wrong, page] of CASES) {
  const strain = new Float64Array(N), refused = new Map(), mids = new Map(), ends = new Map(); let total = 0;
  for (let r = 0; r < RUNS; r++) { const S = substrate(wrong), R = run(S, page, rnd);
    for (let i = 0; i < N; i++) strain[i] += R.acc.strain[i] / R.acc.sweeps / RUNS;
    for (const [k, v] of R.acc.refused) refused.set(k, (refused.get(k) || 0) + v / R.acc.sweeps / RUNS);
    const m = R.read(2), e = R.read(4); mids.set(m, (mids.get(m) || 0) + 1); ends.set(e, (ends.get(e) || 0) + 1); }
  for (let i = 0; i < N; i++) total += strain[i];
  const where = [...strain.entries()].filter(([, v]) => v > 0.05).sort((a, b) => b[1] - a[1]).map(([i, v]) => `${nm(i)} (${v.toFixed(2)})`);
  const ref = [...refused].filter(([, v]) => v > 0.02).sort((a, b) => b[1] - a[1]).map(([k, v]) => `"${k}" ${pct(v)}`);
  if (wrong) for (const [k, v] of refused) tally.set(k, (tally.get(k) || 0) + v);
  const dist = (m) => [...m].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${k} ${pct(v / RUNS)}`).join(', ');
  say(`\n${name}  [page ${show(page)}]`);
  say(`  total strain ${total.toFixed(2)} · middle settles to: ${dist(mids)} · end: ${dist(ends)}`);
  say(`  strained cells: ${where.join(' · ') || 'none'}`);
  say(`  called but refused (share of time): ${ref.join(' · ') || 'none'}`);
  out.A.push({ name, page, total, where, ref, mids: dist(mids) });
}
say(`\nacross every page for the miscalibrated substrate, assemblies called but refused (summed share of time): ${[...tally].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `"${k}" ${v.toFixed(2)}`).join(' · ')}`);

// ── Part B ──
say(`\nPart B: heat builds from strain and forms bonds (additive only); heat released at ${HEAT_AT}; held ${LEARN_SWEEPS} sweeps; ${RUNS} fresh substrates each`);
const asSum = (group) => { const by = new Map(); for (const i of group) by.set(Math.floor(i / D), i % D); const st = by.has(0) || by.has(1) ? 0 : 1; const [p, q, r] = STEPS[st]; return `${by.has(p) ? by.get(p) : '?'}+${by.has(q) ? by.get(q) : '?'}=${by.has(r) ? by.get(r) : '?'}${st ? ' (second step)' : ''}${[...by.keys()].some((k) => !STEPS[st].includes(k)) ? ' +' + [...by].filter(([k]) => !STEPS[st].includes(k)).map(([k, d]) => `${PLACES[k]} ${d}`).join(',') : ''}`; };
function probe(S, page, p) { const m = new Map(); for (let r = 0; r < 40; r++) { const R = run(S, page, rnd, { sweeps: 60 }); const v = R.read(p); m.set(v, (m.get(v) || 0) + 1); } return m; }
for (const [name, page] of [['"2+3=5" held', P(2, 3, 5, null, null)], ['"2+3, then +1 = 6" held', P(2, 3, '_', 1, 6)]]) {
  const formedTally = new Map(), probes = { a: new Map(), b: new Map(), c: new Map() }; let strainAfter = 0, strainBefore = 0, releases = 0;
  for (let r = 0; r < RUNS; r++) {
    const S = substrate(true); strainBefore += [...run(S, page, rnd).acc.strain].reduce((x, y) => x + y, 0) / (SWEEPS / 2) / RUNS;
    const L = run(S, page, rnd, { sweeps: LEARN_SWEEPS, learn: true }); releases += L.formed.length / RUNS;
    const kinds = new Set(L.formed.filter((f) => f.fresh).map((f) => asSum(f.group))); for (const k of kinds) formedTally.set(k, (formedTally.get(k) || 0) + 1);
    if (r < 50) { for (const [k, pg, pl] of [['a', P(2, 3, '_', null, null), 2], ['b', P(null, null, 4, 1, '_'), 4], ['c', P(2, 3, '_', 1, '_'), 4]]) for (const [v, n] of probe(S, pg, pl)) probes[k].set(v, (probes[k].get(v) || 0) + n); }
    strainAfter += [...run(S, page, rnd).acc.strain].reduce((x, y) => x + y, 0) / (SWEEPS / 2) / RUNS;
  }
  const dist = (m) => { const t = [...m.values()].reduce((a, b) => a + b, 0); return [...m].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} ${pct(v / t)}`).join(', '); };
  say(`\n${name}: ${releases.toFixed(1)} releases per run; total strain on the held page before ${strainBefore.toFixed(2)}, after ${strainAfter.toFixed(2)}`);
  say(`  new structure formed (share of runs): ${[...formedTally].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `"${k}" ${pct(v / RUNS)}`).join(' · ')}`);
  say(`  afterwards (first 50 runs, 40 probes each): "2+3=?" middle → ${dist(probes.a)} · "4+1=?" end → ${dist(probes.b)} · "2+3, then +1 = ?" end → ${dist(probes.c)}`);
}
fs.writeFileSync(path.join(__dirname, `partA-beta${BETA}.json`), JSON.stringify(out));

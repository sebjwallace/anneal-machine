// C223 · Separation. Standalone. See hypothesis.md.
// Six places × 12 symbols; a pool of 100 cells with fixed random wiring from about a fifth of the symbol cells. An
// experience (six symbols held) is given a code: the 4 pool cells with the highest drive (random wiring on + learned
// bonds on [− learned bonds refused, arm 3]) win and bind to its symbols. Pairs sharing s places, shown once each.
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, POOL = 100, K = 4, WIRE = 0.2, PAIRS = 500;
let seed = 13; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cellOf = (p, s) => p * A + s;

function pair(s) { // two experiences sharing s of their six places
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), y = [...x];
  const differ = [...Array(P).keys()].sort(() => rnd() - 0.5).slice(0, P - s);
  for (const p of differ) y[p] = (x[p] + 1 + Math.floor(rnd() * (A - 1))) % A;
  return [x, y];
}
function code(pool, exp, arm) {
  const on = new Set(exp.map((s, p) => cellOf(p, s)));
  const drive = pool.map((c) => {
    let d = 0; for (const i of c.wire) if (on.has(i)) d++;
    if (arm === 'wiring') return { d, ok: true };
    let refused = 0; for (const i of c.learnt) { if (on.has(i)) d++; else if (exp[Math.floor(i / A)] !== i % A) refused++; }
    if (arm === 'felt') d -= refused;
    return { d, ok: !(arm === 'gate' && refused > 0) };
  });
  const order = [...pool.keys()].filter((k) => drive[k].ok).sort((a, b) => drive[b].d - drive[a].d || rnd() - 0.5);
  const winners = order.slice(0, K);
  if (arm !== 'wiring') for (const k of winners) for (const i of on) pool[k].learnt.add(i);
  return winners;
}
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const ARMS = [['wiring', 'wiring only (baseline)'], ['plain', 'plain'], ['felt', 'strain felt by the cell'], ['gate', 'strain gate by the code']];
say(`C223 · separation · ${P} places × ${A} symbols; pool ${POOL}, codes of ${K} cells, wiring ${WIRE * 100}% of symbols; ${PAIRS} pairs per similarity`);
say(`\n shared places (input overlap) | ${ARMS.map(([, n]) => n).join(' | ')}   (share of the 4 code cells the two assemblies share)`);
const rows = {};
for (let s = 0; s <= 5; s++) {
  const res = {};
  for (const [arm] of ARMS) {
    let shared = 0, merged = 0;
    for (let t = 0; t < PAIRS; t++) {
      const pool = Array.from({ length: POOL }, () => ({ wire: new Set([...Array(NS).keys()].filter(() => rnd() < WIRE)), learnt: new Set() }));
      const [x, y] = pair(s), cx = code(pool, x, arm), cy = code(pool, y, arm), sh = cx.filter((k) => cy.includes(k)).length;
      shared += sh / K; if (sh === K) merged++;
    }
    res[arm] = { overlap: shared / PAIRS, merged: merged / PAIRS };
  }
  rows[s] = res;
  say(`   ${s} of 6 (${pct(s / 6)})            | ${ARMS.map(([arm]) => `${pct(res[arm].overlap)} (merged ${pct(res[arm].merged)})`).join(' | ')}`);
}
require('fs').writeFileSync(require('path').join(__dirname, 'results.json'), JSON.stringify(rows));

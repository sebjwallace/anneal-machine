// C224 · The balance checked. Standalone. See hypothesis.md.
// C223's setup (six places × 12 symbols; a pool of 100 cells with random wiring from about a fifth of the symbol cells;
// codes of 4 by competition; one forming step per experience) with four checks on the completion-separation balance.
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, POOL = 100, K = 4, WIRE = 0.2, TRIALS = 300;
let seed = 17; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cellOf = (p, s) => p * A + s;
const newPool = () => Array.from({ length: POOL }, () => ({ wire: new Set([...Array(NS).keys()].filter(() => rnd() < WIRE)), learnt: new Set() }));
const randExp = () => Array.from({ length: P }, () => Math.floor(rnd() * A));
function variant(x, s, keep = null) { // an experience sharing exactly s places with x (from `keep` if given)
  const y = [...x], places = keep ? [...keep] : [...Array(P).keys()].sort(() => rnd() - 0.5).slice(0, s), same = new Set(places.slice(0, s));
  for (let p = 0; p < P; p++) if (!same.has(p)) y[p] = (x[p] + 1 + Math.floor(rnd() * (A - 1))) % A;
  return y;
}
// drive of each pool cell for a page: page[p] is a symbol or null (blank)
function drives(pool, page, w) {
  const on = new Set(); page.forEach((s, p) => { if (s !== null) on.add(cellOf(p, s)); });
  return pool.map((c) => { let d = 0; for (const i of c.wire) if (on.has(i)) d++; for (const i of c.learnt) { if (on.has(i)) d++; else if (page[Math.floor(i / A)] !== null) d -= w; } return d; });
}
const top = (d) => [...d.keys()].sort((a, b) => d[b] - d[a] || rnd() - 0.5).slice(0, K);
function dynamic(d) { // real dynamics: on with drive − (others on) − 0.5, temperature 0.2, 60 sweeps
  const on = new Uint8Array(POOL); let count = 0; const order = [...Array(POOL).keys()];
  for (let s = 0; s < 60; s++) { for (let k = POOL - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [order[k], order[r]] = [order[r], order[k]]; }
    for (const i of order) { const others = count - on[i]; const v = rnd() < 1 / (1 + Math.exp(-(d[i] - others - 0.5) / 0.2)) ? 1 : 0; count += v - on[i]; on[i] = v; } }
  return [...on.keys()].filter((i) => on[i]);
}
const bind = (pool, code, exp) => { for (const k of code) for (let p = 0; p < P; p++) pool[k].learnt.add(cellOf(p, exp[p])); };
const shareOf = (a, b) => a.filter((k) => b.includes(k)).length;
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

say(`C224 · the balance checked · ${P} places × ${A} symbols; pool ${POOL}; codes of ${K}; ${TRIALS} trials per point`);

// 1 · how much a refused symbol counts
say(`\n1 · how much a refused symbol counts (w): share of the 4 code cells two experiences sharing s places end up sharing`);
const baseline = []; for (let s = 0; s <= 5; s++) { let t = 0; for (let i = 0; i < TRIALS; i++) { const pool = newPool(), x = randExp(), y = variant(x, s); t += shareOf(top(drives(pool, x, 0)), top(drives(pool, y, 0))) / K; } baseline.push(t / TRIALS); }
say(`   w     | ${[0, 1, 2, 3, 4, 5].map((s) => `s=${s}`.padStart(5)).join(' ')}`);
say(`  wiring | ${baseline.map((v) => pct(v).padStart(5)).join(' ')}   (no learning: the chance level)`);
for (const w of [0, 0.25, 0.5, 1, 1.5, 2, 3]) {
  const row = []; for (let s = 0; s <= 5; s++) { let t = 0; for (let i = 0; i < TRIALS; i++) { const pool = newPool(), x = randExp(), y = variant(x, s); const cx = top(drives(pool, x, w)); bind(pool, cx, x); t += shareOf(cx, top(drives(pool, y, w))) / K; } row.push(t / TRIALS); }
  say(`  ${String(w).padEnd(6)} | ${row.map((v, s) => (pct(v) + (v < baseline[s] - 0.03 ? '<' : v > baseline[s] + 0.03 ? '>' : ' ')).padStart(5)).join(' ')}`);
}
say(`  ("<" below chance: separation; ">" above chance: pulled together)`);

// 2 · real dynamics instead of "top 4"
say(`\n2 · real dynamics (codes of any size): shared cells over all cells in either code, w = 1 and w = 0`);
for (const w of [0, 1]) {
  const row = [], sizes = []; for (let s = 0; s <= 5; s++) { let t = 0, sz = 0; for (let i = 0; i < TRIALS / 3; i++) { const pool = newPool(), x = randExp(), y = variant(x, s); const cx = dynamic(drives(pool, x, w)); bind(pool, cx, x); const cy = dynamic(drives(pool, y, w)); const u = new Set([...cx, ...cy]).size; t += u ? shareOf(cx, cy) / u : 0; sz += (cx.length + cy.length) / 2; } row.push(t / (TRIALS / 3)); sizes.push(sz / (TRIALS / 3)); }
  say(`  w ${w}: ${row.map((v, s) => `s=${s} ${pct(v)}`).join(' · ')} · code size ${sizes.map((v) => v.toFixed(1)).join(', ')}`);
}

// 3 · a gap is not a contradiction
say(`\n3 · a gap is not a contradiction: one experience stored; a cue shares s places, the rest blank or written differently; share of the stored code that comes on (w = 1)`);
for (const kind of ['blank', 'different']) {
  const row = []; for (let s = 1; s <= 5; s++) { let t = 0; for (let i = 0; i < TRIALS; i++) { const pool = newPool(), x = randExp(); const cx = top(drives(pool, x, 1)); bind(pool, cx, x);
    const keep = [...Array(P).keys()].sort(() => rnd() - 0.5), same = new Set(keep.slice(0, s)); const cue = x.map((v, p) => (same.has(p) ? v : kind === 'blank' ? null : (v + 1 + Math.floor(rnd() * (A - 1))) % A));
    t += shareOf(cx, top(drives(pool, cue, 1))) / K; } row.push(t / TRIALS); }
  say(`  rest ${kind.padEnd(9)}: ${row.map((v, s) => `s=${s + 1} ${pct(v)}`).join(' · ')}`);
}

// 4 · does experience move the boundary?
say(`\n4 · a family stored first (F experiences sharing the same 3 places with the first of the pair); share of a new experience's code already in the family (w = 1)`);
for (const F of [0, 3, 8]) {
  const row = []; for (let s = 0; s <= 5; s++) { let t = 0; for (let i = 0; i < TRIALS; i++) { const pool = newPool(), x = randExp(), core = [...Array(P).keys()].sort(() => rnd() - 0.5).slice(0, 3); const used = new Set();
    for (let f = 0; f < F; f++) { const m = variant(x, 3, core); const c = top(drives(pool, m, 1)); bind(pool, c, m); c.forEach((k) => used.add(k)); }
    const cx = top(drives(pool, x, 1)); bind(pool, cx, x); cx.forEach((k) => used.add(k));
    const y = variant(x, s); t += top(drives(pool, y, 1)).filter((k) => used.has(k)).length / K; } row.push(t / TRIALS); }
  say(`  family of ${F}: ${row.map((v, s) => `s=${s} ${pct(v)}`).join(' · ')}`);
}

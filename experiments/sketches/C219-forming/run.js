// C219 · Forming. Standalone. See hypothesis.md.
// Three places, a cell per letter at each; letters at one place exclude each other. A pool of spare cells: a spare cell
// with bonds is an assembly's own cell (on when its bonded letters on reach θ; when on, calls each bonded letter).
// Each experience (a word held for 40 sweeps) ends with one forming step: assembly cells that are on bind to the
// letters that are on; if none is on, a free spare cell is recruited and bound to them. Arm "gate": a strained assembly
// cell (one of its letters called and refused) doesn't bind, and if every one on is strained, a fresh cell is recruited.
// node run.js → prints results
'use strict';
const LETTERS = ['c', 'a', 't', 'o', 'd', 'g', 'x', 'y', 'z'], PLACES = 3, L = LETTERS.length, NL = PLACES * L, SPARE = 20;
const CALL = 2, THETA_L = 1.5, BETA = 5, T = 0.1, SHOW = 40, PROBE = 60, TRIES = 20, ORDERS = 100;
const WORDS = ['cat', 'cot', 'cat', 'dog', 'cog', 'dot', 'cot', 'cat'];
const cell = (p, ch) => p * L + LETTERS.indexOf(ch), placeOf = (i) => Math.floor(i / L), letterOf = (i) => LETTERS[i % L];

function settle(sub, page, rnd, sweeps) {
  // page: three characters; a letter is held, '_' is a blank in play
  const l = new Uint8Array(NL), a = new Uint8Array(SPARE), held = new Set();
  [...page].forEach((ch, p) => { if (ch !== '_') { l[cell(p, ch)] = 1; held.add(cell(p, ch)); } });
  const units = [...Array(NL + SPARE).keys()];
  for (let s = 0; s < sweeps; s++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NL) { if (held.has(u)) continue; let net = 0; for (let id = 0; id < SPARE; id++) if (a[id] && sub.bond[id].has(u)) net += CALL; const p0 = placeOf(u); for (let k = 0; k < L; k++) { const j = p0 * L + k; if (j !== u && l[j]) net -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(net - THETA_L) / T)) ? 1 : 0; }
      else { const id = u - NL; if (!sub.bond[id].size) { a[id] = 0; continue; } let net = 0; for (const i of sub.bond[id]) net += l[i]; a[id] = rnd() < 1 / (1 + Math.exp(-(net - sub.theta) / T)) ? 1 : 0; }
    }
  }
  return { l, a, held };
}
const strained = (sub, st, id) => [...sub.bond[id]].some((i) => !st.l[i] && [...Array(L).keys()].some((k) => { const j = placeOf(i) * L + k; return j !== i && st.l[j]; }));

function experience(sub, word, rnd) {
  const st = settle(sub, word, rnd, SHOW), onLetters = []; for (let i = 0; i < NL; i++) if (st.l[i]) onLetters.push(i);
  const onCells = []; for (let id = 0; id < SPARE; id++) if (st.a[id]) onCells.push(id);
  const binders = sub.gate ? onCells.filter((id) => !strained(sub, st, id)) : onCells;
  for (const id of binders) for (const i of onLetters) sub.bond[id].add(i);
  let recruited = false;
  if (!binders.length) { const free = [...Array(SPARE).keys()].filter((id) => !sub.bond[id].size); if (free.length) { const id = free[Math.floor(rnd() * free.length)]; for (const i of onLetters) sub.bond[id].add(i); recruited = true; } }
  return { recognised: onCells.length, binders: binders.length, recruited };
}
const describe = (sub, id) => [0, 1, 2].map((p) => [...sub.bond[id]].filter((i) => placeOf(i) === p).map(letterOf).join('/') || '.').join(' ');
const assemblies = (sub) => [...Array(SPARE).keys()].filter((id) => sub.bond[id].size);

function recall(sub, words, rnd) {
  const out = { own: 0, other: 0, blend: 0, none: 0, wrong: 0, n: 0 }, rows = [];
  for (const w of [...new Set(words)]) for (let blank = 0; blank < 3; blank++) {
    const page = [...w].map((ch, p) => (p === blank ? '_' : ch)).join(''), seen = new Map();
    for (let t = 0; t < TRIES; t++) { const st = settle(sub, page, rnd, PROBE); const on = LETTERS.filter((ch) => st.l[cell(blank, ch)]);
      const v = on.length === 0 ? '·' : on.join('/'); seen.set(v, (seen.get(v) || 0) + 1);
      const fills = on.map((ch) => [...w].map((c, p) => (p === blank ? ch : c)).join(''));
      out.n++; if (on.length === 0) out.none++; else if (on.length > 1) out.blend++; else if (on[0] === w[blank]) out.own++; else if (words.includes(fills[0])) out.other++; else out.wrong++; }
    rows.push(`${page}→${[...seen].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k}${v < TRIES ? ` ${Math.round((100 * v) / TRIES)}%` : ''}`).join(', ')}`);
  }
  return { out, rows };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 7; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ARMS = [['plain', false, 1.5], ['plain', false, 2.5], ['strain gate', true, 1.5], ['strain gate', true, 2.5]];
say(`C219 · forming · ${SPARE} spare cells; each word held ${SHOW} sweeps, then one forming step; recall from two letters, ${TRIES} tries each`);
say(`\nThe set order: ${WORDS.map((w) => `"${w}"`).join(', ')}`);
for (const [name, gate, theta] of ARMS) {
  const sub = { bond: Array.from({ length: SPARE }, () => new Set()), gate, theta };
  const log = WORDS.map((w) => { const e = experience(sub, w, rnd); return `"${w}" ${e.recruited ? 'formed new' : e.binders ? `recognised (${e.binders} bound)` : 'nothing'}${e.recognised > e.binders ? `, ${e.recognised - e.binders} strained` : ''}`; });
  const R = recall(sub, WORDS, rnd);
  say(`\n${name}, θ ${theta}`);
  say(`  each experience: ${log.join(' · ')}`);
  say(`  assemblies formed (${assemblies(sub).length}): ${assemblies(sub).map((id) => `[${describe(sub, id)}]`).join(' ')}`);
  say(`  recall: ${R.rows.join(' · ')}`);
  say(`  recall summary: its own letter ${pct(R.out.own / R.out.n)}, another word shown ${pct(R.out.other / R.out.n)}, two letters at once ${pct(R.out.blend / R.out.n)}, nothing ${pct(R.out.none / R.out.n)}, a word never shown ${pct(R.out.wrong / R.out.n)}`);
}
say(`\n${ORDERS} shuffled orders of the same eight experiences (averages)`);
for (const [name, gate, theta] of ARMS) {
  let n = 0, merged = 0, own = 0, other = 0, blend = 0, none = 0, wrong = 0, tot = 0, sizes = new Map();
  for (let o = 0; o < ORDERS; o++) {
    const order = [...WORDS]; for (let k = order.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [order[k], order[r]] = [order[r], order[k]]; }
    const sub = { bond: Array.from({ length: SPARE }, () => new Set()), gate, theta }; for (const w of order) experience(sub, w, rnd);
    const ids = assemblies(sub); n += ids.length; sizes.set(ids.length, (sizes.get(ids.length) || 0) + 1);
    for (const id of ids) if ([0, 1, 2].some((p) => [...sub.bond[id]].filter((i) => placeOf(i) === p).length > 1)) merged++;
    const R = recall(sub, WORDS, rnd).out; own += R.own; other += R.other; blend += R.blend; none += R.none; wrong += R.wrong; tot += R.n;
  }
  say(`  ${name}, θ ${theta}: assemblies ${(n / ORDERS).toFixed(1)} (counts: ${[...sizes].sort((x, y) => x[0] - y[0]).map(([k, v]) => `${k}×${v}`).join(', ')}), of them merged ${pct(merged / n)} · recall: own ${pct(own / tot)}, another shown ${pct(other / tot)}, two at once ${pct(blend / tot)}, nothing ${pct(none / tot)}, never shown ${pct(wrong / tot)}`);
}

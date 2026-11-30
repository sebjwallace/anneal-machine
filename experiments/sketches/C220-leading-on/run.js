// C220 · Leading on. Standalone. See hypothesis.md.
// C218's lab (assemblies as wholes, tiring 0.03 a sweep, recovery 5%) with one new ingredient: a one-way link from one
// assembly's own cell to another's, adding support to the second while the first is on. "cat" is cued for one sweep,
// then nothing is held; 400 sweeps; 100 runs per situation and link strength.
// node run.js
'use strict';
const LETTERS = ['c', 'a', 't', 'o', 'd', 'g', 'p', 'i'], PLACES = 3, L = LETTERS.length, NL = PLACES * L;
const NAMES = ['cat', 'cot', 'dot', 'dog', 'pig'];
// MODE (the last two added after the first run, disclosed): 'cell' = A's own cell supports B's own cell (planned);
// 'letters' = A's own cell calls B's letters; 'trace' = cell to cell, but A's push lingers after A lets go (a trace that is
// 1 while A is on and falls by 10% of itself each sweep after)
const MODE = process.env.MODE || 'cell', LINGER = 0.1;
const CALL = 2, THETA = 1.5, BETA = 5, T = 0.1, RATE = 0.03, RECOVER = 0.05, SWEEPS = 400, RUNS = 100;
const cell = (p, ch) => p * L + LETTERS.indexOf(ch);
const ASM = NAMES.map((w) => [...w].map((ch, p) => cell(p, ch)));
const OF = Array.from({ length: NL }, () => []); ASM.forEach((m, id) => m.forEach((i) => OF[i].push(id)));
const idx = (n) => NAMES.indexOf(n);

function run(links, strength, rnd) {
  const l = new Uint8Array(NL), a = new Uint8Array(ASM.length), tired = new Float64Array(ASM.length), trace = new Float64Array(ASM.length);
  const cue = new Set(ASM[idx('cat')]); for (const i of cue) l[i] = 1;
  const into = ASM.map(() => []); for (const [x, y] of links) into[idx(y)].push(idx(x));
  const units = [...Array(NL + ASM.length).keys()], timeline = [];
  for (let s = 0; s < SWEEPS; s++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NL) { if (s === 0 && cue.has(u)) continue; let net = 0; for (const id of OF[u]) { if (a[id]) net += CALL; if (MODE === 'letters') for (const src of into[id]) if (a[src]) net += strength; } const p0 = Math.floor(u / L); for (let k = 0; k < L; k++) { const j = p0 * L + k; if (j !== u && l[j]) net -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0; }
      else { const id = u - NL; let net = ASM[id].reduce((x, i) => x + l[i], 0) - tired[id]; if (MODE === 'cell') for (const src of into[id]) if (a[src]) net += strength; if (MODE === 'trace') for (const src of into[id]) net += strength * trace[src]; a[id] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0; }
    }
    for (let id = 0; id < ASM.length; id++) { tired[id] = a[id] ? tired[id] + RATE : tired[id] * (1 - RECOVER); trace[id] = a[id] ? 1 : trace[id] * (1 - LINGER); }
    timeline.push(NAMES.filter((_, id) => ASM[id].every((i) => l[i])).join('+') || '–');
  }
  return timeline;
}
function spells(tl) { // gaps of nothing up to 2 sweeps are merged into the spell (C218's measure)
  const sp = []; let i = 0;
  while (i < tl.length) { if (tl[i] === '–') { i++; continue; } let j = i; while (j < tl.length && (tl[j] === tl[i] || (tl[j] === '–' && tl.slice(j, j + 3).some((w) => w === tl[i]) && tl.slice(j, j + 3).every((w) => w === '–' || w === tl[i])))) j++; sp.push(tl[i]); i = j; }
  return sp;
}

const SITUATIONS = [
  ['1 no links (control)', []],
  ['2 a chain with no overlap: cat → dog → pig', [['cat', 'dog'], ['dog', 'pig']]],
  ['3 a chain along the overlap: cat → cot → dot', [['cat', 'cot'], ['cot', 'dot']]],
  ['4 a link against overlap: cat → dog (cot overlaps cat)', [['cat', 'dog']]],
  ['5 a fork: cat → dog and cat → pig', [['cat', 'dog'], ['cat', 'pig']]],
  ['6 a loop: cat → dog → pig → cat', [['cat', 'dog'], ['dog', 'pig'], ['pig', 'cat']]],
];
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 31; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
say(`C220 · leading on · links: ${MODE} · "cat" cued for one sweep, then nothing held; ${SWEEPS} sweeps, ${RUNS} runs; tiring ${RATE}, recovery ${RECOVER * 100}%`);
for (const [name, links] of SITUATIONS) {
  say(`\n${name}`);
  for (const strength of links.length ? [1, 2] : [0]) {
    const seqs = new Map(); let follow = 0, back = 0, steps = 0, len = 0, blends = 0; const second = new Map();
    for (let r = 0; r < RUNS; r++) {
      const sp = spells(run(links, strength, rnd)); len += sp.length; if (sp.some((w) => w.includes('+'))) blends++;
      const key = sp.slice(0, 5).join(' → ') + (sp.length > 5 ? ' → …' : ''); seqs.set(key, (seqs.get(key) || 0) + 1);
      if (sp[1]) second.set(sp[1], (second.get(sp[1]) || 0) + 1);
      for (let k = 0; k + 1 < sp.length; k++) { steps++; if (links.some(([x, y]) => x === sp[k] && y === sp[k + 1])) follow++; if (k > 0 && sp[k + 1] === sp[k - 1]) back++; }
    }
    const top = [...seqs].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => `${k || '(nothing)'} ${pct(v / RUNS)}`).join(' · ');
    const sec = [...second].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pct(v / RUNS)}`).join(', ');
    say(`  ${links.length ? `link strength ${strength}` : 'no links'}: spells per run ${(len / RUNS).toFixed(1)} · after "cat" comes: ${sec || 'nothing'} · steps that follow a link ${steps ? pct(follow / steps) : '–'} · steps that go back the way they came ${steps ? pct(back / steps) : '–'}${blends ? ` · runs with two at once ${blends}` : ''}`);
    say(`    most common sequences: ${top}`);
  }
}

// C221 · Context. Standalone. See hypothesis.md.
// Three places, letters c a t o d g; letters at one place exclude each other. Assemblies "cat" and "cot", each with its
// own cell. Two context cells held on or off by the code: farm (with "cat") and sea (with "cot"). MODE says how a
// context acts: member (supports its assembly's cell, 1), push (pushes the rival assembly's cell off, 2), threshold
// (an assembly needs 2.5 to come on unless its context is on, then 1.5).
// node run.js
'use strict';
const LETTERS = ['c', 'a', 't', 'o', 'd', 'g'], PLACES = 3, L = LETTERS.length, NL = PLACES * L;
const NAMES = ['cat', 'cot'], CONTEXT_OF = ['farm', 'sea'];
const CALL = 2, THETA = 1.5, BETA = 5, T = 0.1, MEMBER = 1, PUSH = 2, STRICT = 2.5, RUNS = 100;
const cell = (p, ch) => p * L + LETTERS.indexOf(ch), placeOf = (i) => Math.floor(i / L);
const ASM = NAMES.map((w) => [...w].map((ch, p) => cell(p, ch)));
const OF = Array.from({ length: NL }, () => []); ASM.forEach((m, id) => m.forEach((i) => OF[i].push(id)));

// schedule: function of sweep → set of context names on
function run(mode, page, schedule, sweeps, rnd) {
  const l = new Uint8Array(NL), a = new Uint8Array(ASM.length), held = new Set();
  [...page].forEach((ch, p) => { if (ch !== '_') { l[cell(p, ch)] = 1; held.add(cell(p, ch)); } });
  const units = [...Array(NL + ASM.length).keys()], timeline = [], strainT = [];
  for (let s = 0; s < sweeps; s++) {
    const ctx = schedule(s);
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NL) { if (held.has(u)) continue; let net = 0; for (const id of OF[u]) if (a[id]) net += CALL; const p0 = placeOf(u); for (let k = 0; k < L; k++) { const j = p0 * L + k; if (j !== u && l[j]) net -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0; }
      else {
        const id = u - NL, mine = ctx.has(CONTEXT_OF[id]), rival = ctx.has(CONTEXT_OF[1 - id]);
        let net = ASM[id].reduce((x, i) => x + l[i], 0), th = THETA;
        if (mode === 'member' && mine) net += MEMBER;
        if (mode === 'push' && rival) net -= PUSH;
        if (mode === 'threshold') th = mine ? THETA : STRICT;
        a[id] = rnd() < 1 / (1 + Math.exp(-(net - th) / T)) ? 1 : 0;
      }
    }
    // an assembly counts as on when its own cell is on and all its letters are (fixed after the first run, which counted letters only)
    timeline.push(NAMES.filter((_, id) => a[id] && ASM[id].every((i) => l[i])).join('+') || '–');
    // strain (C216): a free letter called for (support at least the threshold) and refused by a rival that is on
    let st = 0; for (let i = 0; i < NL; i++) { if (held.has(i) || l[i]) continue; let on = 0; for (const id of OF[i]) if (a[id]) on += CALL; if (on < THETA) continue; let off = 0; for (let k = 0; k < L; k++) { const j = placeOf(i) * L + k; if (j !== i && l[j]) off += BETA; } st += Math.min(on, off); }
    strainT.push(st);
  }
  const explained = [...held].filter((i) => ASM.some((m, id) => a[id] && m.includes(i) && m.every((j) => l[j]))).length / Math.max(1, held.size);
  return { timeline, strainT, explained };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 41; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const none = () => new Set(), farm = () => new Set(['farm']), sea = () => new Set(['sea']);
const SITUATIONS = [
  ['1 "c _ t", no context', 'c_t', none, 200],
  ['2 "c _ t", farm on', 'c_t', farm, 200],
  ['3 "c _ t", sea on', 'c_t', sea, 200],
  ['4 "c a t", farm on (agrees)', 'cat', farm, 200],
  ['5 "c o t", farm on (disagrees with the page)', 'cot', farm, 200],
  ['6 "c _ _", farm on (little evidence)', 'c__', farm, 200],
];
say(`C221 · context · ${RUNS} runs; measures over the last half of each run`);
for (const [name, page, sched, sweeps] of SITUATIONS) {
  say(`\n${name}`);
  for (const mode of ['member', 'push', 'threshold']) {
    const ends = new Map(); let strain = 0, expl = 0;
    for (let r = 0; r < RUNS; r++) { const R = run(mode, page, sched, sweeps, rnd); const e = R.timeline[sweeps - 1]; ends.set(e, (ends.get(e) || 0) + 1); strain += R.strainT.slice(sweeps / 2).reduce((x, y) => x + y, 0) / (sweeps / 2) / RUNS; expl += R.explained / RUNS; }
    say(`  ${mode.padEnd(9)} settles to: ${[...ends].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k === '–' ? 'nothing whole' : `"${k}"`} ${pct(v / RUNS)}`).join(', ').padEnd(40)} · strain ${strain.toFixed(2)} · written letters explained ${pct(expl)}`);
  }
}
say(`\n7 "c _ t", farm on for 200 sweeps, then sea instead (another 200)`);
for (const mode of ['member', 'push', 'threshold']) {
  let before = 0, after = 0, flipped = 0, delay = 0, strainAfter = 0;
  for (let r = 0; r < RUNS; r++) {
    const R = run(mode, 'c_t', (s) => new Set([s < 200 ? 'farm' : 'sea']), 400, rnd);
    if (R.timeline[199] === 'cat') before++; if (R.timeline[399] === 'cot') after++;
    const k = R.timeline.findIndex((w, i) => i >= 200 && w === 'cot'); if (k >= 0) { flipped++; delay += k - 200; }
    strainAfter += R.strainT.slice(300).reduce((x, y) => x + y, 0) / 100 / RUNS;
  }
  say(`  ${mode.padEnd(9)} "cat" before the switch ${pct(before / RUNS)} · "cot" at the end ${pct(after / RUNS)} · followed the switch in ${pct(flipped / RUNS)} of runs${flipped ? `, after ${(delay / flipped).toFixed(1)} sweeps on average` : ''} · strain after the switch ${strainAfter.toFixed(2)}`);
}

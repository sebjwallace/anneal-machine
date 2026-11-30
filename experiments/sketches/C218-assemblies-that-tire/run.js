// C218 · Assemblies that tire. Standalone. See hypothesis.md.
// Three places, a cell per letter at each. Assemblies "cat", "cot", "dog", each with a cell of its own: on when two of
// its letters are on (1 each, threshold 1.5); when on, calls each of its letters (2). Letters at one place exclude each
// other (5); a letter comes on with support above 1.5. Each assembly cell tires while on (+rate a sweep) and recovers
// while off (−5% of its tiredness a sweep); tiredness is subtracted from its support.
// node run.js → prints results, writes trace.json
'use strict';
const fs = require('fs'), path = require('path');
const LETTERS = ['c', 'a', 't', 'o', 'd', 'g', 'x', 'y', 'z'], PLACES = 3, NL = PLACES * LETTERS.length, NAMES = ['cat', 'cot', 'dog'];
const CALL = 2, THETA = 1.5, BETA = 5, T = 0.1, RECOVER = 0.05, SWEEPS = 600, RUNS = 100, RATES = [0, 0.01, 0.03, 0.1];
const cell = (p, ch) => p * LETTERS.length + LETTERS.indexOf(ch);
const ASM = NAMES.map((w) => [...w].map((ch, p) => cell(p, ch)));
const OF = Array.from({ length: NL }, () => []); ASM.forEach((m, id) => m.forEach((i) => OF[i].push(id)));

function run(page, hold, rate, rnd, keepTrace) {
  const l = new Uint8Array(NL), a = new Uint8Array(ASM.length), tired = new Float64Array(ASM.length), held = new Set(), cue = new Set();
  [...page].forEach((ch, p) => { if (ch !== '.') { l[cell(p, ch)] = 1; (hold ? held : cue).add(cell(p, ch)); } });
  const units = [...Array(NL + ASM.length).keys()], timeline = [], trace = [];
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NL) {
        if (held.has(u) || (sweep === 0 && cue.has(u))) continue; // held letters stay on; a cue stays on for the first sweep only
        let net = 0; for (const id of OF[u]) if (a[id]) net += CALL;
        const p0 = Math.floor(u / LETTERS.length); for (let k = 0; k < LETTERS.length; k++) { const j = p0 * LETTERS.length + k; if (j !== u && l[j]) net -= BETA; }
        l[u] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0;
      } else { const id = u - NL; const net = ASM[id].reduce((s, i) => s + l[i], 0) - tired[id]; a[id] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0; }
    }
    for (let id = 0; id < ASM.length; id++) tired[id] = a[id] ? tired[id] + rate : tired[id] * (1 - RECOVER);
    const whole = NAMES.filter((_, id) => ASM[id].every((i) => l[i])).join('+') || '–';
    timeline.push(whole);
    if (keepTrace) trace.push({ l: [...l], a: [...a], tired: [...tired].map((x) => +x.toFixed(2)), whole });
  }
  return { timeline, trace };
}

function summarise(tls) {
  const share = new Map(); let changes = 0, spells = 0, spellLen = 0, firstEnd = [];
  for (const tl of tls) {
    let cur = tl[0], len = 1; for (const w of tl) share.set(w, (share.get(w) || 0) + 1 / (tl.length * tls.length));
    for (let i = 1; i < tl.length; i++) { if (tl[i] !== tl[i - 1]) { changes++; if (cur !== '–') { spells++; spellLen += len; } cur = tl[i]; len = 1; } else len++; }
    if (cur !== '–') { spells++; spellLen += len; }
    const lastOn = tl.reduce((m, w, i) => (w !== '–' ? i : m), -1); firstEnd.push(lastOn + 1);
  }
  // what follows a spell (added after the first look, disclosed): gaps of nothing up to 2 sweeps are merged into the spell
  let same = 0, other = 0, none = 0;
  for (const tl of tls) { const sp = []; let i = 0; while (i < tl.length) { if (tl[i] === '–') { i++; continue; } let j = i; while (j < tl.length && (tl[j] === tl[i] || (tl[j] === '–' && tl.slice(j, j + 3).some((w) => w === tl[i]) && tl.slice(j, j + 3).every((w) => w === '–' || w === tl[i])))) j++; sp.push(tl[i]); i = j; }
    for (let k = 0; k + 1 < sp.length; k++) { if (sp[k + 1] === sp[k]) same++; else other++; } if (sp.length && tl[tl.length - 1] === '–') none++; }
  return { share, changes: changes / tls.length, dwell: spells ? spellLen / spells : 0, lastOn: firstEnd.reduce((x, y) => x + y, 0) / tls.length, same, other, none };
}

const SITUATIONS = [
  ['1 completion, held', 'ca.', true],
  ['2 a tie, held', 'c.t', true],
  ['3 a misfit, held', 'cog', true],
  ['4 a cue, then let go', 'ca.', false],
  ['5 a shared letter alone', '.o.', true],
];
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
let seed = 21; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const traces = {};
say(`C218 · assemblies that tire · ${RUNS} runs × ${SWEEPS} sweeps; recovery ${RECOVER * 100}% a sweep; T ${T}`);
for (const [name, page, hold] of SITUATIONS) {
  say(`\n${name}: page "${page}"${hold ? ' held' : ' as a brief cue'}`);
  say(`  tiring | time each whole assembly is on (– = none)      | changes per run | average spell on | last sweep anything was on | after a spell: same back, another takes over (runs ending in nothing)`);
  traces[name] = {};
  for (const rate of RATES) {
    const tls = []; for (let r = 0; r < RUNS; r++) tls.push(run(page, hold, rate, rnd).timeline);
    const s = summarise(tls), sh = [...s.share].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pct(v)}`).join(', ');
    say(`  ${String(rate).padEnd(6)} | ${sh.padEnd(46)} | ${s.changes.toFixed(1).padStart(6)}          | ${s.dwell.toFixed(0).padStart(5)} sweeps     | ${s.lastOn.toFixed(0).padStart(4)}                       | ${s.same} same, ${s.other} another (${s.none})`);
    seed = 1000 + RATES.indexOf(rate); traces[name][rate] = run(page, hold, rate, rnd, true).trace;
  }
}
fs.writeFileSync(path.join(__dirname, 'trace.json'), JSON.stringify({ letters: LETTERS, names: NAMES, situations: SITUATIONS.map(([n, p, h]) => ({ name: n, page: p, hold: h })), rates: RATES, traces }));

// C194 · run.js. node run.js toy | node run.js <gutenberg folder> <book> [spaces]
'use strict';
const fs = require('fs'), path = require('path');
const { weave, read, measure, LIMIT } = require('./weave.js');
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const [A, BOOK, SP] = process.argv.slice(2);
let words, title;
if (A === 'toy') { words = require('../C191-energy-at-every-level/world.js').world().flatMap((s) => s.words); title = "C191's toy world"; }
else { words = fs.readFileSync(path.join(A, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean); title = BOOK; }
const spaces = SP === 'spaces';
const cut = Math.floor(words.length * 0.9), lw = words.slice(0, cut), sw = words.slice(cut);
const join = (ws) => ws.join(spaces ? '_' : '');
const learn = join(lw), unseen = join(sw);
say(`C194 · weaving · ${title} · ${spaces ? 'SPACES KEPT as "_" (comparison arm: a crutch in the data)' : 'no spaces'} · learnt on ${learn.length} letters as one ledger, read on the unseen last tenth (${unseen.length})`);
const t0 = Date.now();
const w = weave(learn);
say(`weaving: ${((Date.now() - t0) / 1000).toFixed(1)} s; ${w.tally.size - 1} compounds recur at least twice; ${w.cores.size} cores (closed on both sides); ${w.reached ? `${w.reached} compounds reached the ${LIMIT}-letter limit` : `nothing reached the ${LIMIT}-letter limit`}`);
const WORDS = new Set(words), str = (k) => k.replace(/_/g, '');
const isWords = (s) => { const memo = new Map(); const f = (i) => { if (i === s.length) return true; if (memo.has(i)) return memo.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (WORDS.has(s.slice(i, j))) ok = f(j); memo.set(i, ok); return ok; }; return f(0); };
const kind = (k) => { const s = str(k); return WORDS.has(s) ? 'word' : isWords(s) ? 'run of words' : 'part or fragment'; };
const byKind = { word: [], 'run of words': [], 'part or fragment': [] };
for (const [k, v] of w.cores) byKind[kind(k)].push([k, v]);
for (const [kd, list] of Object.entries(byKind)) {
  const wsum = list.reduce((a, [, v]) => a + v, 0), all = [...w.cores.values()].reduce((a, b) => a + b, 0);
  say(`  cores that are a ${kd}: ${list.length} (${pct(list.length / w.cores.size)} of cores, ${pct(wsum / all)} by strength): ${list.sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, v]) => `${k}(${v})`).join(' ')}`);
}
for (const k of (A === 'toy' ? ['the', 'fish', 'shark', 'rests', 'he'] : ['the', 'of', 'ofthe', 'he', 'there', 'and', 'said', 'ing'])) {
  const kk = spaces ? k : k;
  if (!w.tally.has(kk)) { say(`  [${kk}]: never recurred`); continue; }
  say(`  [${kk}] strength ${w.tally.get(kk)} · ${w.cores.has(kk) ? 'a CORE' : 'not a core'} · spread after ${w.Hr(kk).toFixed(2)} (one shorter ${w.Hr(kk.slice(0, -1)).toFixed(2)}) · before ${w.Hl(kk).toFixed(2)} (one shorter ${w.Hl(kk.slice(1)).toFixed(2)}) · fringe left ${w.fringe(kk, 'left').join(' ')} · right ${w.fringe(kk, 'right').join(' ')}`);
}
if (!spaces) {
  const alphabet = new Set(learn).size;
  for (const [name, text, ws] of [['unseen last tenth (the yardstick)', unseen, sw], ['the learnt nine tenths', learn, lw]]) {
    const { units, cost } = read(text, w.cores, alphabet), m = measure(text, ws, units);
    say(`\n${name}:`);
    say(`  clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
    say(`  "the" read inside a piece ${pct(m.the)}; mean piece length ${m.meanLen.toFixed(1)}; describing costs ${(cost / text.length).toFixed(3)} bits per letter`);
    say(`  most read: ${[...m.used].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([p, n]) => `${p}(${n})`).join(' ')}`);
    if (name.startsWith('unseen')) { let a = 0; const s = []; for (const u of units) { s.push(u.length > 1 ? `[${u}]` : u); a += u.length; if (a > 400) break; } say(`  reads: ${s.join('')}`); }
  }
}

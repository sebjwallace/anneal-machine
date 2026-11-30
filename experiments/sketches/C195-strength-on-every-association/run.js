// C195 · run.js. node run.js toy|<gutenberg folder> [book] ; env R=3, USE=lift|raw
'use strict';
const fs = require('fs'), path = require('path');
const { learn, bondsOf, edges, cut } = require('./bonds.js');
const { read, measure } = require('../C194-weaving/weave.js');
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const [A, BOOK] = process.argv.slice(2), R = Number(process.env.R || 3), USE = process.env.USE || 'lift';
const words = A === 'toy' ? require('../C191-energy-at-every-level/world.js').world().flatMap((s) => s.words) : fs.readFileSync(path.join(A, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutAt = Math.floor(words.length * 0.9), lw = words.slice(0, cutAt), sw = words.slice(cutAt), learnT = lw.join(''), unseen = sw.join('');
say(`C195 · ${A === 'toy' ? "C191's toy world" : BOOK} · no spaces · reach ${R} · strength ${USE === 'raw' ? 'RAW TALLY (arm)' : 'tally compared with chance'} · learnt on ${learnT.length} letters, read on the unseen last tenth (${unseen.length})`);
const m = learn(learnT, R);
say(`associations held: ${m.assoc.size} (letter, letter, distance) with their tallies`);
// cores: stretches between edges in the learnt ledger, kept if they recur at least twice
const lu = cut(learnT, edges(learnT, bondsOf(learnT, m, USE)));
const occ = new Map(); for (const u of lu) occ.set(u, (occ.get(u) || 0) + 1);
const cores = new Map([...occ].filter(([k, v]) => v >= 2 && k.length >= 2));
const WORDS = new Set(words);
const isWords = (s) => { const memo = new Map(); const f = (i) => { if (i === s.length) return true; if (memo.has(i)) return memo.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (WORDS.has(s.slice(i, j))) ok = f(j); memo.set(i, ok); return ok; }; return f(0); };
const kind = (k) => (WORDS.has(k) ? 'word' : isWords(k) ? 'run of words' : 'part or fragment');
const all = [...cores.values()].reduce((a, b) => a + b, 0);
for (const kd of ['word', 'run of words', 'part or fragment']) { const l = [...cores].filter(([k]) => kind(k) === kd).sort((a, b) => b[1] - a[1]); say(`  cores that are a ${kd}: ${l.length} (${pct(l.length / cores.size)} of cores, ${pct(l.reduce((a, [, v]) => a + v, 0) / all)} by strength): ${l.slice(0, 30).map(([k, v]) => `${k}(${v})`).join(' ')}`); }
for (const k of A === 'toy' ? ['the', 'fish', 'shark', 'rests'] : ['the', 'of', 'ofthe', 'and', 'said', 'ing', 'there', 'he']) say(`  [${k}]: ${cores.has(k) ? `a core, strength ${cores.get(k)}` : occ.has(k) ? `read as a stretch ${occ.get(k)} time(s), not held` : 'never a stretch of its own'}`);
// how "of the" is cut wherever it occurs in the learnt ledger
if (A !== 'toy') { const how = new Map(); let at = 0; const pos = new Map(); for (const u of lu) { pos.set(at, u); at += u.length; } const starts = new Set(pos.keys()); for (let i = learnT.indexOf('ofthe'); i >= 0; i = learnT.indexOf('ofthe', i + 5)) { const inner = [1, 2, 3, 4].filter((q) => starts.has(i + q)); const k = 'of the'.length && [...'ofthe'].map((c, q) => (q > 0 && starts.has(i + q) ? '|' : '') + c).join(''); how.set(k, (how.get(k) || 0) + 1); } say(`  "ofthe" in the learnt ledger, as cut: ${[...how].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k}(${v})`).join(' ')}`); }
const ub = bondsOf(unseen, m, USE), units = cut(unseen, edges(unseen, ub));
for (const [name, u] of [['read by bonds (associations only, no list of pieces)', units], ['read by cores (the yardstick reader, as C193 and C194)', read(unseen, cores, new Set(learnT).size).units]]) {
  const r = measure(unseen, sw, u);
  say(`\nunseen last tenth, ${name}:`);
  say(`  clean ${pct(r.clean)}  coverage ${pct(r.coverage)}  words whole ${pct(r.whole)}  cuts at a word boundary ${pct(r.precision)} (chance ${pct(r.chance)})`);
  say(`  "the" read inside a piece ${pct(r.the)}; mean piece length ${r.meanLen.toFixed(1)}`);
  let a = 0; const s = []; for (const x of u) { s.push(x.length > 1 ? `[${x}]` : x); a += x.length; if (a > 300) break; } say(`  reads: ${s.join('')}`);
}

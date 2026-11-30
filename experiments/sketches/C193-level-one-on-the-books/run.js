// C193 · C191's level 1 on the books checkpoint 13 used. Read hypothesis.md first.
// node run.js <folder with gutenberg .txt> <book> [maxCues] [start]
// Learnt on the first nine tenths of the book as ONE continuous ledger (no sentences, no buffers, no spaces), read on
// the last tenth with nothing learnt, and measured with C136's yardsticks. start = 'pair' (default: the most frequent
// letter pair, found by counting, declared) or a string given by hand (a declared crutch, as "fish" was in C191).
'use strict';
const fs = require('fs'), path = require('path');
const { level } = require('./level.js');
const [DIR, BOOK = 'carroll-alice.txt', CUES = '40', START = 'pair'] = process.argv.slice(2);
const L1 = { reach: 8, minRun: 2, maxFill: 8, maxCues: Number(CUES), rounds: Number(process.env.ROUNDS || 6), onCue: process.env.PROGRESS ? (n, p, a, h) => console.error(`cue ${n}: ${p} held, ${a} paying, heat ${h}`) : undefined };   // C191's level-1 settings, unchanged
const raw = fs.readFileSync(path.join(DIR, BOOK), 'latin1');
// C135's text: lowercase words of a to z, anything else dropped. The words are kept only for measuring.
const words = raw.toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutWord = Math.floor(words.length * 0.9);
const learnWords = words.slice(0, cutWord), seenWords = words.slice(cutWord);
const learnText = learnWords.join(''), unseenText = seenWords.join('');
const say = console.log;
say(`C193 · ${BOOK} · learnt on the first nine tenths as one continuous ledger of ${learnText.length} letters (no buffers, no spaces); read on the last tenth, ${unseenText.length} letters, nothing learnt`);

let start;
if (START === 'pair') { const c = new Map(); for (let i = 0; i + 1 < learnText.length; i++) { const k = learnText.slice(i, i + 2); c.set(k, (c.get(k) || 0) + 1); } start = [...c].sort((a, b) => b[1] - a[1])[0][0]; say(`first cue: [${start}], the most frequent letter pair (counted, declared)`); }
else { start = START; say(`first cue: [${start}], given by hand (a declared crutch)`); }

const t0 = Date.now();
const l1 = level([...learnText], [...start], L1);
const secs = ((Date.now() - t0) / 1000).toFixed(0);
const str = (s) => s.join('');
const paying = [...l1.pieces.values()].filter((p) => l1.active.has(l1.key(p.seq)));
// what each paying piece was used for in the learnt reading: its uses, and so its price (cost as surprise)
const uses = new Map(); for (const r of l1.reading) if (r.seq.length > 1) uses.set(str(r.seq), (uses.get(str(r.seq)) || 0) + 1);
say(`learning: ${secs} s; rounds of re-pricing up to ${L1.rounds}; ${l1.cues} cues; ${l1.pieces.size} pieces held, ${paying.length} paying; ${l1.categories.length} categories`);
say(`  heat (letters spelled out) cue by cue: ${l1.curve.filter((_, i) => i % Math.max(1, Math.floor(l1.curve.length / 20)) === 0 || i === l1.curve.length - 1).join(' ')}`);

// reading the unseen tenth: the same cheapest reading, with the learnt pieces at their learnt prices, no learning
const UNIT_BITS = Math.log2(26);
function read(text) {
  const total = [...uses.values()].reduce((a, b) => a + b, 0) || 1;
  const held = [...uses.keys()], price = new Map(held.map((k) => [k, Math.log2(total / uses.get(k))]));
  const byLast = new Map(); for (const k of held) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
  const N = text.length, best = new Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
  for (let i = 1; i <= N; i++) {
    best[i] = best[i - 1] + UNIT_BITS;
    for (const k of byLast.get(text[i - 1]) || []) { const L = k.length; if (L > i || text.slice(i - L, i) !== k) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } }
  }
  const units = []; for (let i = N; i > 0;) { const k = via[i]; if (k) { units.push(k); i -= k.length; } else { units.push(text[i - 1]); i--; } }
  return { units: units.reverse(), cost: best[N] };
}
// C136's yardsticks, the same definitions (fits.js lines 250-270), over the unseen tenth
function measure(text, ws, units) {
  const wb = new Set(); let at = 0; for (let w = 0; w < ws.length - 1; w++) { at += ws[w].length; wb.add(at); }
  let positions = 0, bpos = 0; for (let p = 1; p < text.length; p++) { positions++; if (wb.has(p)) bpos++; }
  let cuts = 0, atWord = 0, pieces = 0, clean = 0, pieceLetters = 0; const starts = new Map(); const used = new Map();
  at = 0; units.forEach((p, j) => { starts.set(at, p); if (j > 0) { cuts++; if (wb.has(at)) atWord++; } if (p.length > 1) { pieces++; pieceLetters += p.length; if (wb.has(at) && wb.has(at + p.length)) clean++; used.set(p, (used.get(p) || 0) + 1); } at += p.length; });
  let whole = 0; at = 0; for (const w of ws) { if (starts.get(at) === w) whole++; at += w.length; }
  // "the" read inside one piece
  let theN = 0, theIn = 0; { const pieceAt = []; let a = 0; for (const p of units) { for (let q = 0; q < p.length; q++) pieceAt.push(p.length > 1 ? a : -1); a += p.length; } let b = 0; for (const w of ws) { if (w === 'the') { theN++; if (pieceAt[b] >= 0 && pieceAt[b] === pieceAt[b + 2]) theIn++; } b += w.length; } }
  return { clean: clean / pieces, coverage: pieceLetters / text.length, whole: whole / ws.length, precision: atWord / cuts, chance: bpos / positions, loose: 1 - pieceLetters / text.length, the: theIn / theN, used, meanLen: pieceLetters / pieces };
}
const pct = (x) => `${(100 * x).toFixed(0)}%`;
for (const [name, text, ws] of [['unseen last tenth (the yardstick)', unseenText, seenWords], ['the learnt nine tenths, for comparison', learnText, learnWords]]) {
  const { units, cost } = read(text);
  const m = measure(text, ws, units);
  say(`\n${name}:`);
  say(`  clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
  say(`  letters loose ${pct(m.loose)}; "the" read inside a piece ${pct(m.the)}; mean piece length ${m.meanLen.toFixed(1)} letters; describing costs ${(cost / text.length).toFixed(3)} bits per letter`);
  say(`  most read units: ${[...m.used].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([p, n]) => `${p}(${n})`).join(' ')}`);
  if (name.startsWith('unseen')) { let a = 0; const s = []; for (const u of units) { s.push(u.length > 1 ? `[${u}]` : u); a += u.length; if (a > 400) break; } say(`  reads: ${s.join('')}`); }
}
const memBits = [...uses.keys()].reduce((n, k) => n + k.length * UNIT_BITS, 0);
say(`\nheld: ${uses.size} different pieces used in the learnt reading (memory about ${memBits.toFixed(0)} bits spelled out)`);

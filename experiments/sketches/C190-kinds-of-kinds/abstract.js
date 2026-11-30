// C190 · Kinds of kinds. Read hypothesis.md first.
// Level 1 is C189's structure. Then: intercompare the kinds (sharpen), re-read the ledger in kinds, and run the same
// procedure one level up, over tokens. Every step is code; the truth is used only for scoring.
'use strict';
const { learn, W } = require('./learn.js');

const OVERLAP = 0.5;          // categories sharing at least half (of the smaller) are compared as one kind
const CORE = 0.5;             // a core member is in at least half of its group's categories
const PRICE = { core: 1, member: 2, letter: 3 };   // reading prices, hand-set
const REACH2 = 4, MAX_FILL2 = 3, MAX_CUES2 = 20;
const ARM = process.env.ARM || 'honest';   // honest | sharpened | oracle (oracle: kinds given by hand, a declared crutch)
const SHARP = 0.5;          // sharpened arm: a member stays if its context overlaps its kind's by at least this
const out = [];
const say = (s = '') => out.push(s);

// ── Level 1 ──────────────────────────────────────────────────────────────────
const m = learn('fish');
m.ask('coral');   // as in C189: asking about coral is a cue (it had no kind after the 40 cues); given, declared
const { text, pieces, categories, sentences } = m;
const typeOf = (w) => Object.keys(W).find((k) => W[k].includes(w)) || (['the', 'a'].includes(w) ? 'det' : w === 'and' ? 'and' : null);
say(`C190 · arm: ${ARM}`);
say(`level 1 (C189's structure): ${pieces.size} pieces, ${categories.length} categories, ${m.cuesProcessed} cues`);

// ── Intercomparing the kinds ─────────────────────────────────────────────────
const cats = categories.map((c) => [...c.members].filter((x) => pieces.has(x)));
const ov = (a, b) => { const B = new Set(b); return a.filter((x) => B.has(x)).length / Math.min(a.length, b.length); };
const parent = cats.map((_, i) => i);
const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
for (let i = 0; i < cats.length; i++) for (let j = i + 1; j < cats.length; j++) if (cats[i].length && cats[j].length && ov(cats[i], cats[j]) >= OVERLAP) parent[find(i)] = find(j);
const groups = new Map();
cats.forEach((c, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); });
const kinds = [];
for (const idx of groups.values()) {
  const count = new Map();
  for (const i of idx) for (const x of cats[i]) count.set(x, (count.get(x) || 0) + 1);
  const all = [...count.keys()];
  // a kind from one category has nothing to be compared with: its core is all its members (not sharpened)
  const core = idx.length === 1 ? all : all.filter((x) => count.get(x) >= Math.max(2, Math.ceil(CORE * idx.length)));
  kinds.push({ cats: idx.length, all, core, cues: idx.map((i) => categories[i].cue) });
}
kinds.sort((a, b) => b.cats - a.cats);
const purity = (list) => { const t = new Map(); for (const x of list) { const k = typeOf(x) || 'run or fragment'; t.set(k, (t.get(k) || 0) + 1); } const top = [...t].sort((a, b) => b[1] - a[1])[0] || ['-', 0]; return { top: top[0], share: list.length ? top[1] / list.length : 0, t }; };
say(); say(`Intercomparing the kinds: ${cats.length} categories compared in pairs, grouped into ${kinds.length} kinds (overlap ≥ ${OVERLAP})`);
const kindOfPiece = new Map();
kinds.forEach((k, n) => {
  k.name = 'K' + (n + 1);
  const pAll = purity(k.all), pCore = purity(k.core);
  if (k.cats >= 2 || k.core.includes('fish') || k.core.includes('coral')) say(`  ${k.name}: from ${k.cats} categories (cues ${k.cues.slice(0, 6).join(', ')}${k.cues.length > 6 ? ' …' : ''}); all members ${k.all.length}, ${(100 * pAll.share).toFixed(0)}% ${pAll.top}; core ${k.core.length}, ${(100 * pCore.share).toFixed(0)}% ${pCore.top}: ${k.core.join(' ')}`);
  for (const x of k.core) if (!kindOfPiece.has(x)) kindOfPiece.set(x, k);
});
const verbsK = kinds.find((k) => k.core.includes('swims'));
if (verbsK) say(`  "and" in the verbs' core: ${verbsK.core.includes('and') ? 'yes' : 'no'}; in all its members: ${verbsK.all.includes('and') ? 'yes' : 'no'}`);
if (ARM === 'sharpened') {
  // intercomparing a kind's members with each other: each member's context (the two letters either side of every
  // occurrence) against the context of the kind as a whole; members whose context doesn't overlap leave the core
  const ctxOf = (p) => { const c = new Map(); for (const i of m.occurrences(p)) { for (const g of ['L' + text.slice(Math.max(0, i - 2), i), 'R' + text.slice(i + p.length, i + p.length + 2)]) c.set(g, (c.get(g) || 0) + 1); } const t = [...c.values()].reduce((a, b) => a + b, 0) || 1; for (const [g, v] of c) c.set(g, v / t); return c; };
  const inter = (a, b) => { let s2 = 0; for (const [g, v] of a) s2 += Math.min(v, b.get(g) || 0); return s2; };
  say(); say(`Sharpening each kind by intercomparing its members' contexts (overlap with the kind's own context ≥ ${SHARP})`);
  for (const k of kinds) {
    if (k.core.length < 2) continue;
    const ctxs = new Map(k.core.map((x) => [x, ctxOf(x)]));
    const kc = new Map(); for (const c of ctxs.values()) for (const [g, v] of c) kc.set(g, (kc.get(g) || 0) + v / k.core.length);
    const before = k.core.length;
    const scored = k.core.map((x) => [x, inter(ctxs.get(x), kc)]);
    const top = Math.max(...scored.map((x) => x[1]));
    k.core = scored.filter((x) => x[1] >= SHARP * top).map((x) => x[0]);
    if (before >= 5) { const pc = purity(k.core); say(`  ${k.name}: ${before} → ${k.core.length}, ${(100 * pc.share).toFixed(0)}% ${pc.top}: ${k.core.join(' ')}`); }
  }
  kindOfPiece.clear(); for (const k of kinds) for (const x of k.core) if (!kindOfPiece.has(x)) kindOfPiece.set(x, k);
}
if (ARM === 'oracle') {
  // CRUTCH, declared: the kinds are given by hand, from the grammar, to test level 2 on its own
  kinds.length = 0; kindOfPiece.clear();
  for (const t of Object.keys(W)) { const k = { name: t.toUpperCase(), core: [...W[t]], all: [...W[t]], cats: 0, cues: [] }; kinds.push(k); for (const x of k.core) kindOfPiece.set(x, k); }
  for (const x of [...W.animal, ...Object.values(W).flat(), 'the', 'a', 'and']) if (!pieces.has(x)) pieces.set(x, { text: x });
  say(); say('ORACLE: level-1 kinds given by hand from the grammar (animal, adj, verb, prep, place); "the", "a", "and" as themselves');
}
kinds.forEach((k) => { const p = purity(k.core); k.type = ARM === 'oracle' ? k.name.toLowerCase() : p.share >= 0.6 ? p.top : 'mixed'; k.label = ARM === 'oracle' ? k.name : `${k.name}~${k.type === 'run or fragment' ? 'runs' : k.type}`; });

// ── Re-reading the ledger in kinds ───────────────────────────────────────────
const inCats = ARM === 'oracle' ? new Set([...Object.values(W).flat(), 'the', 'a', 'and']) : new Set(cats.flat());
const coreSet = new Set(kindOfPiece.keys());
const cand = [...inCats].sort((a, b) => b.length - a.length);
const best = new Array(text.length + 1).fill(Infinity), via = new Array(text.length + 1).fill(null);
best[0] = 0;
for (let i = 1; i <= text.length; i++) {
  best[i] = best[i - 1] + PRICE.letter;
  for (const p of cand) {
    if (p.length > i || !text.startsWith(p, i - p.length)) continue;
    const c = best[i - p.length] + (coreSet.has(p) ? PRICE.core : PRICE.member);
    if (c < best[i]) { best[i] = c; via[i] = p; }
  }
}
const reading = [];
for (let i = text.length; i > 0;) { const p = via[i]; if (p) { reading.push({ at: i - p.length, piece: p }); i -= p.length; } else { reading.push({ at: i - 1, piece: text[i - 1] }); i--; } }
reading.reverse();
const tokens = reading.map((r) => (kindOfPiece.has(r.piece) ? kindOfPiece.get(r.piece).label : r.piece));
const tokenAt = reading.map((r) => r.at);
const asKind = tokens.filter((t, i) => kindOfPiece.has(reading[i].piece)).length;
say(); say(`Re-read in kinds: ${tokens.length} tokens, ${asKind} of them kinds (${(100 * asKind / tokens.length).toFixed(0)}%), ${tokens.filter((t) => t.length === 1).length} loose letters`);
say(`  the first sentences: ${tokens.slice(0, 22).join(' ')}`);
say(`  for comparison:      ${sentences.slice(0, 4).map((s) => s.words.join(' ')).join(' / ')}`);

// ── Level 2: the same procedure over tokens ──────────────────────────────────
const key = (seq) => seq.join(' ');
const occ2 = (seq) => { const o = []; for (let i = 0; i + seq.length <= tokens.length; i++) { let ok = true; for (let j = 0; j < seq.length && ok; j++) ok = tokens[i + j] === seq[j]; if (ok) { o.push(i); i += seq.length - 1; } } return o; };
const p2 = new Map(), cats2 = [];
let ord = 0;
const keep2 = (seq, origin) => { if (!seq.length) return false; const k = key(seq); if (p2.has(k)) return false; p2.set(k, { seq, origin, order: ord++, processed: false }); return true; };
function intercompare2(cue, log) {
  const o = occ2(cue);
  log.push(`  cue [${key(cue)}]: ${o.length} occurrences`);
  if (o.length < 2) return;
  const L = o.map((i) => tokens.slice(Math.max(0, i - REACH2), i)), R = o.map((i) => tokens.slice(i + cue.length, i + cue.length + REACH2));
  const shared = (a, b, fromEnd) => { let n = 0; while (n < a.length && n < b.length && (fromEnd ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++; return fromEnd ? a.slice(a.length - n) : a.slice(0, n); };
  const ctx = { left: new Map(), right: new Map() };
  for (const [side, fs, fe] of [['left', L, true], ['right', R, false]]) for (let a = 0; a < fs.length; a++) for (let b = a + 1; b < fs.length; b++) { const r = shared(fs[a], fs[b], fe); if (r.length) ctx[side].set(key(r), r); }
  for (const side of ['left', 'right']) for (const r of ctx[side].values()) keep2(r, `context of [${key(cue)}]`);
  const sur = new Set();
  o.forEach((i, k) => { for (const l of ctx.left.values()) if (key(L[k].slice(L[k].length - l.length)) === key(l)) for (const r of ctx.right.values()) if (key(R[k].slice(0, r.length)) === key(r)) sur.add(key(l) + '||' + key(r)); });
  const found = new Map();
  for (const s of sur) {
    const [ls, rs] = s.split('||').map((x) => x.split(' '));
    for (const i of occ2(ls)) for (let n = 1; n <= MAX_FILL2; n++) {
      const j = i + ls.length + n;
      if (j + rs.length > tokens.length) break;
      let ok = true; for (let q = 0; q < rs.length && ok; q++) ok = tokens[j + q] === rs[q];
      if (!ok) continue;
      const f = tokens.slice(i + ls.length, j);
      if (key(f) !== key(cue)) found.set(key(f), (found.get(key(f)) || 0) + 1);
    }
  }
  if (found.size) {
    cats2.push({ cue: key(cue), members: new Map([[key(cue), o.length], ...found]) });
    for (const f of found.keys()) keep2(f.split(' '), `stands where [${key(cue)}] stands`);
  }
  log.push(`  stands where it stands: ${[...found].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([f, c]) => `[${f}](${c})`).join(' ') || '-'}`);
}
const cover2 = () => { const held = [...p2.values()].filter((p) => p.seq.length >= 2).map((p) => p.seq).sort((a, b) => b.length - a.length); const cv = new Array(tokens.length).fill(false); for (let i = 0; i < tokens.length;) { const h = held.find((s) => s.every((t, j) => tokens[i + j] === t)); if (h) { for (let j = 0; j < h.length; j++) cv[i + j] = true; i += h.length; } else i++; } return cv; };
const animalsK = kinds.find((k) => k.core.includes('fish')) || kinds[0];
say(); say(`Level 2: the same procedure over the tokens, from [${animalsK.label}] (given), reach ${REACH2} tokens, at most ${MAX_CUES2} cues`);
keep2([animalsK.label], 'the first level-2 cue, given');
let cue = p2.get(animalsK.label), n2 = 0;
const curve = [];
while (cue && n2 < MAX_CUES2) {
  cue.processed = true; n2++;
  const log = [`#${n2}`];
  intercompare2(cue.seq, log);
  const cv = cover2(); const h = cv.filter((c) => !c).length; curve.push(h);
  log.push(`  heat: ${h} of ${tokens.length} tokens not in a level-2 run (${(100 * h / tokens.length).toFixed(0)}%)`);
  if (n2 <= 8) log.forEach(say);
  let b = null, bh = -1;
  for (const p of [...p2.values()].sort((x, y) => x.order - y.order)) { if (p.processed) continue; let hh = 0; for (const i of occ2(p.seq)) { if (i > 0 && !cv[i - 1]) hh++; if (i + p.seq.length < tokens.length && !cv[i + p.seq.length]) hh++; } if (hh > bh) { b = p; bh = hh; } }
  cue = b;
}
say(`  … ${n2} cues processed; heat curve (tokens not in a level-2 run): ${curve.join(' ')}`);

// ── What the kinds of kinds are made of ──────────────────────────────────────
const tokType = (t) => { const k = kinds.find((x) => x.label === t); if (k) return k.type; return typeOf(t) || 'other'; };
const shape = (f) => {
  const ts = f.split(' ').map(tokType).join(' ');
  if (/^det (adj )?animal$/.test(ts)) return 'noun phrase';
  if (/^animal$/.test(ts)) return 'animal';
  if (/^det place$/.test(ts)) return 'place phrase';
  if (/^place$/.test(ts)) return 'place';
  if (/^verb( prep)?$/.test(ts)) return 'verb (+ prep)';
  if (/^prep det place$/.test(ts)) return 'prep phrase';
  return 'other: ' + ts;
};
say(); say('Kinds of kinds (level-2 categories): each member classed by what it is made of');
for (const c of cats2) {
  const tally = new Map(); for (const f of c.members.keys()) { const s = shape(f); tally.set(s, (tally.get(s) || 0) + 1); }
  say(`  [${c.cue}] (${c.members.size} members): ${[...tally].sort((a, b) => b[1] - a[1]).map(([s, k]) => `${s} ${k}`).join(', ')}`);
  say(`      e.g. ${[...c.members.keys()].slice(0, 8).map((f) => `[${f}]`).join(' ')}`);
}
// level-2 runs that recur most: candidate sentence shapes
const runs = [...p2.values()].filter((p) => p.seq.length >= 3).map((p) => [key(p.seq), occ2(p.seq).length]).sort((a, b) => b[1] - a[1]).slice(0, 10);
say(); say('Longest recurring level-2 runs (by occurrences):');
for (const [r, c] of runs) say(`  [${r}] ×${c}   (${r.split(' ').map(tokType).join(' ')})`);
console.log(out.join('\n'));

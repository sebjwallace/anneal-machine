// C192 · Substitution for edges, energy for keeping. Read hypothesis.md first.
// ARM=substitution (default) | smallest | oracle (level-1 kinds given by hand: a declared crutch). Every step is code.
'use strict';
const { world, W } = require('./world.js');
const { level } = require('./level.js');

const ARM = process.env.ARM || 'substitution';
const OVERLAP = 0.5, CORE = 0.5;
const L1 = { reach: 8, minRun: 2, maxFill: 8, maxCues: 40, eligible: ARM === 'smallest' ? 'smallest' : 'substitutable' };
const L2 = { reach: 4, minRun: 1, maxFill: 3, maxCues: 20, eligible: 'substitutable' };
const out = [];
const say = (s = '') => out.push(s);
const sentences = world();
const text = sentences.map((s) => s.words.join('')).join('');
const WORDS = new Set(sentences.flatMap((s) => s.words));
const typeOf = (w) => Object.keys(W).find((k) => W[k].includes(w)) || (['the', 'a'].includes(w) ? 'det' : w === 'and' ? 'and' : null);
const whole = (s) => s === '' || [...WORDS].some((w) => s.startsWith(w) && whole(s.slice(w.length)));
const segs = (t) => { if (t === '') return [[]]; const r = []; for (const w of WORDS) if (t.startsWith(w)) for (const rest of segs(t.slice(w.length))) r.push([w, ...rest]); return r; };
const pattern = (t) => { const sg = segs(t); return sg.length ? sg[0].map(typeOf).join(' ') : 'fragment'; };   // scoring only
const classify = (t) => (WORDS.has(t) ? 'word' : whole(t) ? 'words' : [...WORDS].some((w) => w.includes(t)) ? 'part' : 'fragment');
say(`C192 · arm: ${ARM} · ${sentences.length} sentences, ledger ${text.length} letters, no spaces, no boundaries`);

let tokens, kinds = [], kindOfPiece = new Map();
if (ARM === 'oracle') {
  // CRUTCH, declared: the token ledger built by hand from the grammar's word types
  tokens = sentences.flatMap((s) => s.words.map((w) => (['animal', 'adj', 'verb', 'prep', 'place'].includes(typeOf(w)) ? typeOf(w).toUpperCase() : w)));
  for (const t of ['animal', 'adj', 'verb', 'prep', 'place']) kinds.push({ label: t.toUpperCase(), type: t, core: W[t] });
  say('ORACLE: level-1 kinds and the token ledger given by hand (ANIMAL, ADJ, VERB, PREP, PLACE; "the", "a", "and" as themselves)');
} else {
  // ── Level 1, with energy ───────────────────────────────────────────────────
  const l1 = level([...text], [...'fish'], L1);
  const str = (seq) => seq.join('');
  const act = [...l1.pieces.values()].filter((p) => l1.active.has(l1.key(p.seq))).map((p) => str(p.seq));
  const tally = { word: [], words: [], part: [], fragment: [] }; for (const t of act) tally[classify(t)].push(t);
  say(`level 1: ${l1.pieces.size} pieces held, ${act.length} paying; ${l1.categories.length} categories; ${l1.cues} cues`);
  say(`  heat (letters spelled out): ${l1.curve.join(' ')}`);
  for (const k of Object.keys(tally)) say(`  paying ${k} (${tally[k].length}): ${tally[k].sort((a, b) => a.length - b.length || a.localeCompare(b)).slice(0, 40).join(' ')}${tally[k].length > 40 ? ' …' : ''}`);
  // kinds from paying members only
  const catsOf = () => l1.categories.map((c) => [...c.members.values()].map(str).filter((t) => l1.active.has(l1.key([...t]))));
  let cats = catsOf();
  if (!cats.some((c) => c.includes('coral'))) { l1.ask([...'coral']); cats = catsOf(); say('  "coral" had no kind: asked about once (a cue), as in C189 and C190'); }
  const parent = cats.map((_, i) => i), find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const ov = (a, b) => { const B = new Set(b); return a.filter((x) => B.has(x)).length / Math.min(a.length, b.length); };
  for (let i = 0; i < cats.length; i++) for (let j = i + 1; j < cats.length; j++) if (cats[i].length && cats[j].length && ov(cats[i], cats[j]) >= OVERLAP) parent[find(i)] = find(j);
  const groups = new Map(); cats.forEach((c, i) => { if (!c.length) return; const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); });
  const purity = (list) => { const t = new Map(); for (const x of list) { const k = pattern(x); t.set(k, (t.get(k) || 0) + 1); } const top = [...t].sort((a, b) => b[1] - a[1])[0] || ['-', 0]; return { top: top[0], share: list.length ? top[1] / list.length : 0 }; };
  for (const idx of groups.values()) {
    const count = new Map(); for (const i of idx) for (const x of cats[i]) count.set(x, (count.get(x) || 0) + 1);
    const all = [...count.keys()];
    const core = idx.length === 1 ? all : all.filter((x) => count.get(x) >= Math.max(2, Math.ceil(CORE * idx.length)));
    if (core.length >= 2) kinds.push({ cats: idx.length, core, cues: idx.map((i) => l1.categories[i].cue.replace(/·/g, '')) });
  }
  kinds.sort((a, b) => b.cats - a.cats || b.core.length - a.core.length);
  say(); say(`kinds from paying members: ${kinds.length} (categories grouped by overlap ≥ ${OVERLAP})`);
  kinds.forEach((k, n) => { const p = purity(k.core); k.type = p.share >= 0.6 ? p.top : 'mixed'; k.label = `K${n + 1}~${k.type.replace(/ /g, '+')}`; for (const x of k.core) if (!kindOfPiece.has(x)) kindOfPiece.set(x, k); say(`  ${k.label}: ${k.cats} categories; core ${k.core.length}, ${(100 * p.share).toFixed(0)}% ${p.top}: ${k.core.slice(0, 16).join(' ')}${k.core.length > 16 ? ' …' : ''}`); });
  const verbsK = kinds.find((k) => k.core.includes('swims') || k.core.includes('waits'));
  say(`  "and" in the verbs' kind: ${verbsK ? (verbsK.core.includes('and') ? 'yes' : 'no') : 'no verbs kind'}`);
  // re-read: the cheapest level-1 reading, core members replaced by their kind's token
  tokens = l1.reading.map((r) => { const t = str(r.seq); return kindOfPiece.has(t) ? kindOfPiece.get(t).label : t; });
  const asKind = l1.reading.filter((r) => kindOfPiece.has(str(r.seq))).length;
  say(); say(`re-read in kinds: ${tokens.length} tokens, ${asKind} kinds (${(100 * asKind / tokens.length).toFixed(0)}%), ${tokens.filter((t) => t.length === 1).length} spelled letters`);
  say(`  first sentences: ${tokens.slice(0, 20).join(' ')}`);
  say(`  for comparison:  ${sentences.slice(0, 4).map((s) => s.words.join(' ')).join(' / ')}`);
}

// ── Level 2, with the same energy rule ───────────────────────────────────────
const animalsK = kinds.find((k) => k.core.includes('fish')) || kinds[0];
say(); say(`level 2: the same procedure over ${tokens.length} tokens, from [${animalsK.label}] (given)`);
const l2 = level(tokens, [animalsK.label], L2);
say(`  ${l2.pieces.size} pieces held, ${[...l2.active].length} paying (2 tokens or more); ${l2.categories.length} categories; ${l2.cues} cues`);
say(`  heat (tokens spelled out): ${l2.curve.join(' ')}`);
const tokType = (t) => { const k = kinds.find((x) => x.label === t); if (k) return k.type; if (t.length === 1 && t === t.toLowerCase() && !WORDS.has(t)) return 'letter'; return ARM === 'oracle' ? typeOf(t) || t.toLowerCase() : pattern(t); };
const shape = (seq) => {
  const ts = seq.map(tokType).join(' ');
  if (/^(det )?(adj )?animal$/.test(ts) && ts !== 'animal') return 'noun phrase';
  if (/^animal$/.test(ts)) return 'animal';
  if (/^det (adj )?$/.test(ts + ' ') || /^det adj$/.test(ts) || /^det$/.test(ts)) return 'determiner';
  if (/^det place$/.test(ts)) return 'place phrase';
  if (/^verb( prep)?$/.test(ts)) return 'verb (+ prep)';
  if (/^prep det place$/.test(ts)) return 'prep phrase';
  return 'other (' + ts + ')';
};
say(); say('kinds of kinds (level-2 categories), members that take part, classed by what they are made of:');
for (const c of l2.categories) {
  const mem = [...c.members.values()].filter((s) => l2.takesPart(l2.key(s)));
  if (mem.length < 2) continue;
  const t = new Map(); for (const s of mem) { const k = shape(s); t.set(k, (t.get(k) || 0) + 1); }
  say(`  [${c.cue.replace(/·/g, ' ')}] ${mem.length}: ${[...t].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ')}`);
  say(`      ${mem.slice(0, 8).map((s) => `[${s.join(' ')}]`).join(' ')}`);
}
const runs = [...l2.pieces.values()].filter((p) => l2.active.has(l2.key(p.seq)) && p.seq.length >= 2).map((p) => [p.seq, l2.occ(p.seq).length]).sort((a, b) => b[1] - a[1]).slice(0, 12);
say(); say('paying level-2 runs, most used first:');
for (const [s, n] of runs) say(`  [${s.join(' ')}] ×${n}   (${s.map(tokType).join(' ')})`);
const edges = runs.filter(([s]) => shape(s).startsWith('other')).length;
say(`  of these 12, ${edges} are not a phrase on their own (by the shape classes above)`);
console.log(out.join('\n'));

// C189 · What the structure gives. Read hypothesis.md first.
// Builds C188's structure over a world with habits, then asks five questions of it, each scored against the truth.
// Every question is a procedure in code over strings and sets: the experimenter asking, not the memory.
'use strict';
const { learn, W, HABITS } = require('./learn.js');

const FOLLOWS_WITHIN = 20;   // letters after a piece counted as "following" it
const QUERIES = 30;          // test sentences for recall
const m = learn('fish');
const { sentences, text, pieces, categories } = m;
const occ = (t) => m.occurrences(t);
const out = [];
const say = (s = '') => out.push(s);

// kinds: everything sharing a category with a piece (no labels)
const kindOf = (p) => { const k = new Set(); for (const c of categories) if (c.members.has(p)) for (const x of c.members) if (pieces.has(x)) k.add(x); k.delete(p); return k; };
const sentenceAt = (pos) => sentences.findIndex((s) => pos >= s.from && pos < s.to);
const pct = (a, b) => (b ? (100 * a / b).toFixed(0) + '%' : '-');

say(`C189 · ${sentences.length} sentences, ledger ${text.length} letters, no spaces, no boundaries`);
say(`structure: ${pieces.size} pieces, ${categories.length} categories, ${m.cuesProcessed} cues (C188's procedure from "fish")`);
const asked = [];
for (const probe of ['fish', 'swims', 'coral']) if (kindOf(probe).size === 0) { m.ask(probe); asked.push(probe); }
if (asked.length) say(`no kind yet for ${asked.map((x) => `"${x}"`).join(', ')}: asking about it was taken as a cue, and intercomparing ran there once`);
// the probe itself belongs to its own kind when counting
const withSelf = (p) => new Set([p, ...kindOf(p)]);
const animalKind = withSelf('fish'), verbKind = withSelf('swims'), placeKind = withSelf('coral');
const show = (k) => `${k.size}: ${[...k].slice(0, 18).join(' ')}${k.size > 18 ? ' …' : ''}`;
say(`kind of "fish" (${show(animalKind)})`);
say(`kind of "swims" (${show(verbKind)})`);
say(`kind of "coral" (${show(placeKind)})`);

// ── 1. Recall across kinds ───────────────────────────────────────────────────
say(); say('1 · Recall across kinds: other episodes like "A V P the L", the animal left free');
const qs = sentences.map((s, i) => ({ s, i })).filter((x) => x.s.roles.shape === 0).slice(0, QUERIES);
let otherTruth = 0, otherFound = 0, litFound = 0, kindFound = 0, kindHits = 0, kindMatches = 0, truthTotal = 0, litHits = 0, litMatches = 0;
const examples = [];
for (const { s, i } of qs) {
  const r = s.roles, tail = r.verb + r.prep + 'the' + r.place;
  const truth = new Set(sentences.map((t, j) => ({ t, j })).filter((x) => x.j !== i && x.t.roles.shape === 0 && x.t.roles.verb === r.verb && x.t.roles.prep === r.prep && x.t.roles.place === r.place).map((x) => x.j));
  truthTotal += truth.size;
  const found = (stretches) => { const hit = new Set(), all = new Set(); for (const st of stretches) for (const pos of occ(st)) { const j = sentenceAt(pos); if (j === i) continue; all.add(j); if (truth.has(j)) hit.add(j); } return { hit, all }; };
  const lit = found([r.animal + tail]);
  const kin = found([r.animal + tail, ...[...kindOf(r.animal)].map((x) => x + tail)]);
  const others = [...truth].filter((j) => sentences[j].roles.animal !== r.animal);
  otherTruth += others.length; otherFound += others.filter((j) => kin.hit.has(j)).length;
  litHits += lit.hit.size; litMatches += lit.all.size; kindHits += kin.hit.size; kindMatches += kin.all.size;
  if (examples.length < 4) examples.push(`  "${s.words.join(' ')}": truth ${truth.size}, literal ${lit.hit.size}, through kinds ${kin.hit.size} (of ${kin.all.size} found)`);
}
examples.forEach(say);
say(`  literal: recall ${pct(litHits, truthTotal)} (${litHits} of ${truthTotal}), precision ${pct(litHits, litMatches)}`);
say(`  episodes with a different animal: ${otherTruth} in truth; literal finds none by construction; through kinds ${otherFound} (${pct(otherFound, otherTruth)})`);
say(`  through kinds: recall ${pct(kindHits, truthTotal)} (${kindHits} of ${truthTotal}), precision ${pct(kindHits, kindMatches)}`);

// ── 2. Telling the animals apart ─────────────────────────────────────────────
say(); say(`2 · Habits: what most often follows each animal within ${FOLLOWS_WITHIN} letters`);
const following = (a, kind) => {
  const counts = new Map();
  for (const pos of occ(a)) {
    const win = text.slice(pos + a.length, pos + a.length + FOLLOWS_WITHIN);
    for (const x of kind) if (win.includes(x)) counts.set(x, (counts.get(x) || 0) + 1);
  }
  return [...counts].sort((p, q) => q[1] - p[1] || p[0].length - q[0].length);
};
let verbStrict = 0, verbLoose = 0, placeStrict = 0, placeLoose = 0;
const profile = {};
for (const a of W.animal) {
  const v = following(a, verbKind), l = following(a, placeKind);
  profile[a] = { v, l };
  const [hv, , hl] = HABITS[a];
  const tv = v[0] ? v[0][0] : '-', tl = l[0] ? l[0][0] : '-';
  if (tv === hv) verbStrict++; if (tv.includes(hv)) verbLoose++;
  if (tl === hl) placeStrict++; if (tl.includes(hl)) placeLoose++;
  say(`  ${a}: verbs ${v.slice(0, 3).map((x) => `${x[0]}(${x[1]})`).join(' ')}; places ${l.slice(0, 3).map((x) => `${x[0]}(${x[1]})`).join(' ')}   [habit: ${hv}, ${hl}]`);
}
say(`  preferred verb right: ${verbStrict} of 6 exactly, ${verbLoose} of 6 within a run; preferred place: ${placeStrict} of 6 exactly, ${placeLoose} of 6 within a run`);

// ── 3. Chains: turtle → its places → the animals seen before those places ───
say(); say('3 · Chains: turtle → its places → who else is there');
const preceding = (p, kind) => {
  const counts = new Map();
  for (const pos of occ(p)) {
    const win = text.slice(Math.max(0, pos - FOLLOWS_WITHIN), pos);
    for (const x of kind) if (win.includes(x)) counts.set(x, (counts.get(x) || 0) + 1);
  }
  return [...counts].sort((p2, q) => q[1] - p2[1] || p2[0].length - q[0].length);
};
const turtlePlaces = profile.turtle.l.filter((x) => W.place.includes(x[0])).slice(0, 2).map((x) => x[0]);
for (const pl of turtlePlaces) {
  const who = preceding(pl, animalKind).filter((x) => W.animal.includes(x[0])).slice(0, 3);
  const truth = W.animal.map((a) => [a, sentences.filter((s) => s.roles.place === pl && s.roles.animal === a).length]).sort((p, q) => q[1] - p[1]).slice(0, 3);
  say(`  turtle → ${pl} → ${who.map((x) => `${x[0]}(${x[1]})`).join(' ')}   [truth: ${truth.map((x) => `${x[0]}(${x[1]})`).join(' ')}]`);
}

// ── 4. Expectation and heat ──────────────────────────────────────────────────
say(); say('4 · Expectation: new stretches, never in the ledger, read with what is held');
const inKinds = new Set(); for (const c of categories) for (const x of c.members) if (pieces.has(x)) inKinds.add(x);
const held = [...inKinds].sort((a, b) => b.length - a.length);   // read with what the memory holds as members of kinds
say(`  (read with the ${held.length} pieces that belong to some kind)`);
const readOf = (s) => { const r = []; for (let i = 0; i < s.length;) { const h = held.find((p) => s.startsWith(p, i)); if (h) { r.push(h); i += h.length; } else { r.push(s[i]); i++; } } return r; };
const ledgerReading = readOf(text);
const pairs = new Set(); for (let i = 0; i + 1 < ledgerReading.length; i++) pairs.add(ledgerReading[i] + '|' + ledgerReading[i + 1]);
const kindPairSeen = (x, y) => { const kx = new Set([x, ...kindOf(x)]), ky = new Set([y, ...kindOf(y)]); for (const a of kx) for (const b of ky) if (pairs.has(a + '|' + b)) return true; return false; };
const habitOf = (a, pl) => { const n = occ(a).length; let k = 0; for (const pos of occ(a)) if (text.slice(pos + a.length, pos + a.length + FOLLOWS_WITHIN).includes(pl)) k++; return n ? k / n : 0; };
const probes = [
  ['habitual', 'the crab hides under the sand', 'crab', 'sand'], ['habitual', 'the old turtle rests in the weed', 'turtle', 'weed'],
  ['habitual', 'the big shark waits near the reef', 'shark', 'reef'], ['habitual', 'the small eel hides under the rocks', 'eel', 'rocks'],
  ['against habit', 'the crab swims near the reef', 'crab', 'reef'], ['against habit', 'the old turtle waits by the coral', 'turtle', 'coral'],
  ['against habit', 'the big shark rests in the weed', 'shark', 'weed'], ['against habit', 'the small eel eats by the sand', 'eel', 'sand'],
  ['ill formed', 'the coral swims by the crab', 'crab', 'coral'], ['ill formed', 'the reef hides under the turtle', 'turtle', 'reef'],
  ['ill formed', 'swims the crab by the sand', 'crab', 'sand'], ['ill formed', 'the under shark reef the waits', 'shark', 'reef'],
];
for (const [group, words, a, pl] of probes) {
  const st = words.replace(/ /g, '');
  const inLedger = text.includes(st);
  const r = readOf(st);
  let unseen = 0; for (let i = 0; i + 1 < r.length; i++) if (!kindPairSeen(r[i], r[i + 1])) unseen++;
  const loose = r.filter((x) => x.length === 1).length;
  say(`  ${group.padEnd(13)} "${words}"${inLedger ? ' (IN LEDGER)' : ''}: read ${r.map((x) => `[${x}]`).join('')}; unseen kind pairs ${unseen} of ${r.length - 1}, loose letters ${loose}; habit ${a}→${pl} ${(100 * habitOf(a, pl)).toFixed(0)}%`);
}

// ── 5. Completion ────────────────────────────────────────────────────────────
say(); say('5 · Completion: "the shark … near the reef", the verb missing');
const verbsOnly = [...verbKind];
const rankBy = (f) => verbsOnly.map((v) => [v, f(v)]).filter((x) => x[1] > 0).sort((p, q) => q[1] - p[1]).slice(0, 4);
say(`  by what follows "shark": ${rankBy((v) => occ('shark' + v).length).map((x) => `${x[0]}(${x[1]})`).join(' ')}`);
say(`  by "shark … near": ${rankBy((v) => occ('shark' + v + 'near').length).map((x) => `${x[0]}(${x[1]})`).join(' ')}`);
say(`  [habit: waits]`);
console.log(out.join('\n'));

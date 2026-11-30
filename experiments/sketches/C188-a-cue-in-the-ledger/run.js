// C188 · A cue in the ledger. Read hypothesis.md first.
// A toy test of the procedure, not of the engine: a ledger of letter-cells with no boundaries, one cue, fields around
// each occurrence, intercomparing for context and for alternatives, differentiation, and heat choosing the next cue.
// Usage: node run.js <start cue> <field reach>     e.g. node run.js fish 8
'use strict';

// ── Named constants (every hand-set number) ──────────────────────────────────
const START = process.argv[2] || 'fish';
const REACH = +(process.argv[3] || 8);      // field reach, in entries, either side
const MIN_RUN = 2;                           // shortest shared run kept
const MAX_FILL = 8;                          // longest filler searched for in a frame
const MAX_CUES = 40;                         // safeguard: cues processed at most
const CELLS_PER_LETTER = 4;                  // encoder: declared labels, four cells each
const SENTENCES = 80;
// Added after the first runs (see findings): ENERGY=1 reads the ledger by its cheapest description instead of greedily,
// and lets a piece take part only while it pays for itself in that reading. One currency: bits. A spelled letter costs
// log2(26); using a piece costs how surprising it is, log2(all uses / its uses) ("cost as surprise", checkpoint 13);
// storing a piece costs spelling it once. Pieces that don't pay are not removed (nothing breaks), only left out.
const ENERGY = process.env.ENERGY === '1';
const LETTER_BITS = Math.log2(26);
const ENERGY_ROUNDS = 6;                     // safeguard: re-pricing rounds per reading

// ── The world: a small reef grammar, deterministic ───────────────────────────
const W = {
  animal: ['fish', 'shark', 'crab', 'turtle', 'eel', 'ray'],
  adj: ['red', 'blue', 'small', 'big', 'old'],
  verb: ['swims', 'hides', 'eats', 'rests', 'waits'],
  prep: ['by', 'under', 'near', 'in'],
  place: ['coral', 'reef', 'sand', 'rocks', 'weed'],
};
let seed = 12345;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (a) => a[Math.floor(rnd() * a.length)];
const np = () => (rnd() < 0.4 ? ['the', pick(W.adj), pick(W.animal)] : ['the', pick(W.animal)]);
const shapes = [
  () => [...np(), pick(W.verb), pick(W.prep), 'the', pick(W.place)],
  () => ['a', pick(W.animal), pick(W.verb)],
  () => ['near', 'the', pick(W.place), ...np(), pick(W.verb)],
  () => [...np(), 'and', ...np(), pick(W.verb)],
];
const sentences = Array.from({ length: SENTENCES }, () => pick(shapes)());
const WORDS = new Set(sentences.flat());

// ── The encoder: letters only, no spaces, no full stops, one continuous stream ─
const text = sentences.map((s) => s.join('')).join('');
const ALPHA = 'abcdefghijklmnopqrstuvwxyz';
const cellsOf = (ch) => { const k = ALPHA.indexOf(ch); return Array.from({ length: CELLS_PER_LETTER }, (_, i) => k * CELLS_PER_LETTER + i + 1); };
const ledger = [...text].map((ch) => ({ cells: cellsOf(ch) }));   // the ledger: entries of cells, in order
const sameCells = (a, b) => a.length === b.length && a.every((c, i) => c === b[i]);
// Reading an entry back as a letter is only for printing and scoring; the procedure compares cells.
const letterOf = (e) => ALPHA[(e.cells[0] - 1) / CELLS_PER_LETTER];
const encode = (s) => [...s].map((ch) => cellsOf(ch));

// ── Literal content addressing: every place a cue occurs ─────────────────────
function occurrences(cue) {
  const out = [];
  for (let i = 0; i + cue.length <= ledger.length; i++) {
    let ok = true;
    for (let j = 0; j < cue.length && ok; j++) ok = sameCells(ledger[i + j].cells, cue[j]);
    if (ok) { out.push(i); i += cue.length - 1; }
  }
  return out;
}
const span = (i, n) => ledger.slice(Math.max(0, i), Math.max(0, i + n));
const str = (entries) => entries.map(letterOf).join('');

// ── Memory: pieces (with where they came from) and categories ────────────────
const pieces = new Map();     // text -> { text, origin, order, processed }
const categories = [];        // { frame: [left, right], members: Set }
let order = 0;
function keep(t, origin) {
  if (t.length < MIN_RUN || pieces.has(t)) return false;
  pieces.set(t, { text: t, origin, order: order++, processed: false });
  return true;
}

// ── Heat: what held pieces leave unexplained, by greedy longest reading ──────
function read() {
  const held = [...pieces.keys()].sort((a, b) => b.length - a.length);
  const cover = new Array(ledger.length).fill(false);
  let i = 0;
  while (i < ledger.length) {
    let hit = null;
    for (const p of held) {
      if (i + p.length > ledger.length) continue;
      let ok = true;
      const cue = encode(p);
      for (let j = 0; j < p.length && ok; j++) ok = sameCells(ledger[i + j].cells, cue[j]);
      if (ok) { hit = p; break; }
    }
    if (hit) { for (let j = 0; j < hit.length; j++) cover[i + j] = true; i += hit.length; } else i++;
  }
  return cover;
}
// ENERGY: the cheapest reading, with competition between pieces for the same letters (dynamic programming)
const active = new Set();
function cheapest() {
  let held = [...pieces.keys()];
  let uses = new Map(held.map((p) => [p, Math.max(1, occurrences(encode(p)).length)]));
  let cover = null;
  for (let round = 0; round < ENERGY_ROUNDS; round++) {
    const total = [...uses.values()].reduce((a, b) => a + b, 0) || 1;
    const price = new Map(held.map((p) => [p, Math.log2(total / uses.get(p))]));
    const best = new Array(text.length + 1).fill(Infinity), via = new Array(text.length + 1).fill(null);
    best[0] = 0;
    for (let i = 1; i <= text.length; i++) {
      best[i] = best[i - 1] + LETTER_BITS; via[i] = null;
      for (const p of held) {
        if (p.length > i || text.startsWith(p, i - p.length) === false) continue;
        const c = best[i - p.length] + price.get(p);
        if (c < best[i]) { best[i] = c; via[i] = p; }
      }
    }
    const used = new Map();
    cover = new Array(text.length).fill(false);
    for (let i = text.length; i > 0;) { const p = via[i]; if (p) { used.set(p, (used.get(p) || 0) + 1); for (let j = i - p.length; j < i; j++) cover[j] = true; i -= p.length; } else i--; }
    // a piece pays if its uses save more than storing it costs
    const pays = held.filter((p) => { const u = used.get(p) || 0; return u > 0 && u * (p.length * LETTER_BITS - price.get(p)) > p.length * LETTER_BITS; });
    const next = new Map(pays.map((p) => [p, used.get(p)]));
    const same = pays.length === held.length;
    held = pays; uses = next;
    if (same) break;
  }
  active.clear(); for (const p of held) active.add(p);
  return cover;
}
const readNow = () => (ENERGY ? cheapest() : read());
const heatOf = (cover) => cover.filter((c) => !c).length;

// ── One cue: fields, context, alternatives, differentiation ──────────────────
function intercompare(cueText, log) {
  const cue = encode(cueText);
  const occ = occurrences(cue);
  log.push(`cue "${cueText}": ${occ.length} occurrences`);
  if (occ.length < 2) { log.push('  fewer than two: nothing to compare'); return; }
  const lefts = occ.map((i) => str(span(i - REACH, Math.min(REACH, i))));           // read outward from the cue: reversed below
  const rights = occ.map((i) => str(span(i + cue.length, REACH)));
  const sharedOutward = (a, b, fromEnd) => {
    let n = 0;
    while (n < a.length && n < b.length && (fromEnd ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++;
    return fromEnd ? a.slice(a.length - n) : a.slice(0, n);
  };
  // context: runs shared next to the cue, by pairwise comparison of fields
  const ctx = { left: new Map(), right: new Map() };
  for (const [side, fields, fromEnd] of [['left', lefts, true], ['right', rights, false]]) {
    for (let a = 0; a < fields.length; a++) for (let b = a + 1; b < fields.length; b++) {
      const run = sharedOutward(fields[a], fields[b], fromEnd);
      if (run.length >= MIN_RUN) ctx[side].set(run, 0);
    }
    for (const run of ctx[side].keys()) ctx[side].set(run, fields.filter((f) => (fromEnd ? f.endsWith(run) : f.startsWith(run))).length);
  }
  const fmt = (m) => [...m].sort((x, y) => y[1] - x[1] || x[0].length - y[0].length).slice(0, 8).map(([r, s]) => `${r}(${s})`).join(' ');
  log.push(`  context before: ${fmt(ctx.left) || '-'}`);
  log.push(`  context after:  ${fmt(ctx.right) || '-'}`);
  const formed = [];
  for (const side of ['left', 'right']) for (const run of ctx[side].keys()) if (keep(run, `context ${side === 'left' ? 'before' : 'after'} "${cueText}"`)) formed.push(run);
  // alternatives: the same frame, something else in the middle
  const frames = new Set();
  occ.forEach((i, k) => {
    for (const L of ctx.left.keys()) if (lefts[k].endsWith(L)) for (const R of ctx.right.keys()) if (rights[k].startsWith(R)) frames.add(L + '|' + R);
  });
  const found = new Map();   // filler -> frames it was found in
  for (const fr of frames) {
    const [L, R] = fr.split('|');
    const eL = encode(L), eR = encode(R);
    for (const i of occurrences(eL)) {
      for (let n = 1; n <= MAX_FILL; n++) {
        const at = i + L.length + n;
        if (at + R.length > ledger.length) break;
        let ok = true;
        for (let j = 0; j < R.length && ok; j++) ok = sameCells(ledger[at + j].cells, eR[j]);
        if (!ok) continue;
        const filler = str(span(i + L.length, n));
        if (filler === cueText) continue;
        if (!found.has(filler)) found.set(filler, new Set());
        found.get(filler).add(fr);
      }
    }
  }
  if (found.size) {
    // one category per cue: the cue and everything that stood in its frames
    const members = new Set([cueText, ...found.keys()]);
    categories.push({ cue: cueText, frames: [...frames].slice(0, 4), members });
    log.push(`  alternatives (${found.size}): ${[...found].sort((a, b) => b[1].size - a[1].size).slice(0, 12).map(([f, s]) => `${f}(${s.size})`).join(' ')}`);
    for (const f of found.keys()) if (keep(f, `stands where "${cueText}" stands`)) formed.push(f);
  } else log.push('  alternatives: none');
  // differentiation: what varies around a held piece inside a filler
  for (const f of found.keys()) for (const p of [...pieces.keys()]) {
    if (p === f || p.length >= f.length) continue;
    const at = f.indexOf(p);
    if (at < 0) continue;
    for (const rest of [f.slice(0, at), f.slice(at + p.length)]) if (keep(rest, `"${f}" differs from "${p}"`)) formed.push(rest);
  }
  log.push(`  formed ${formed.length}: ${formed.slice(0, 14).join(' ')}${formed.length > 14 ? ' …' : ''}`);
}

// ── Heat chooses the next cue: the most unexplained ledger at a piece's edges ─
function nextCue(cover) {
  let best = null, bestHeat = -1;
  for (const p of [...pieces.values()].sort((a, b) => a.order - b.order)) {
    if (p.processed) continue;
    if (ENERGY && !active.has(p.text)) continue;
    let h = 0;
    for (const i of occurrences(encode(p.text))) { if (i > 0 && !cover[i - 1]) h++; if (i + p.text.length < ledger.length && !cover[i + p.text.length]) h++; }
    if (h > bestHeat) { best = p; bestHeat = h; }
  }
  return best ? { piece: best, heat: bestHeat } : null;
}

// ── Scoring, for the report only ─────────────────────────────────────────────
function classify(t) {
  if (WORDS.has(t)) return 'word';
  // a run of whole words?
  const whole = (s) => s === '' || [...WORDS].some((w) => s.startsWith(w) && whole(s.slice(w.length)));
  if (whole(t)) return 'words';
  if ([...WORDS].some((w) => w.includes(t))) return 'part';
  return 'fragment';
}

// ── Run ──────────────────────────────────────────────────────────────────────
const log = [];
log.push(`C188 · ${ENERGY ? 'ENERGY (cheapest reading), ' : ''}start cue "${START}", field reach ${REACH}; ledger ${ledger.length} entries (${SENTENCES} sentences, no spaces, no boundaries)`);
log.push(`ledger begins: ${text.slice(0, 90)}…`);
keep(START, 'the first cue, given');
const curve = [];
let cover = readNow();
curve.push(heatOf(cover));
let processed = 0, cue = pieces.get(START), limitReached = false;
while (cue) {
  if (processed >= MAX_CUES) { limitReached = true; break; }
  cue.processed = true; processed++;
  log.push('');
  log.push(`#${processed}`);
  intercompare(cue.text, log);
  cover = readNow();
  curve.push(heatOf(cover));
  log.push(`  heat: ${heatOf(cover)} of ${ledger.length} letters unexplained (${(100 * heatOf(cover) / ledger.length).toFixed(1)}%)`);
  const n = nextCue(cover);
  if (!n) break;
  log.push(`  next: "${n.piece.text}" (${n.heat} unexplained letters at its edges)`);
  cue = n.piece;
}
log.push('');
log.push(`stopped: ${limitReached ? `limit of ${MAX_CUES} cues reached` : 'no unprocessed piece left'} after ${processed} cues`);
log.push(`heat curve (unexplained letters after each cue): ${curve.join(' ')}`);
const kinds = { word: [], words: [], part: [], fragment: [] };
for (const t of pieces.keys()) kinds[classify(t)].push(t);
log.push(`pieces held: ${pieces.size}${ENERGY ? `, of which taking part (paying their way): ${active.size}` : ''}`);
if (ENERGY) { const k2 = { word: [], words: [], part: [], fragment: [] }; for (const t of active) k2[classify(t)].push(t); for (const k of Object.keys(k2)) log.push(`  taking part, ${k} (${k2[k].length}): ${k2[k].sort((a, b) => a.length - b.length || a.localeCompare(b)).join(' ')}`); }
for (const k of Object.keys(kinds)) log.push(`  ${k} (${kinds[k].length}): ${kinds[k].sort((a, b) => a.length - b.length || a.localeCompare(b)).join(' ')}`);
const wordsFound = [...WORDS].filter((w) => pieces.has(w));
log.push(`grammar words held as pieces: ${wordsFound.length} of ${WORDS.size}: ${wordsFound.join(' ')}`);
log.push(`grammar words not held: ${[...WORDS].filter((w) => !pieces.has(w)).join(' ')}`);
log.push('categories (cue: members):');
for (const c of categories) {
  const m = [...c.members];
  const byKind = (k) => m.filter((x) => W[k].includes(x)).length;
  const best = Object.keys(W).map((k) => [k, byKind(k)]).sort((a, b) => b[1] - a[1])[0];
  log.push(`  ${c.cue}: ${m.length} members, ${best[1]} of them ${best[0]}s; ${m.slice(0, 16).join(' ')}${m.length > 16 ? ' …' : ''}`);
}
// a sample of how the ledger reads at the end
const cv = cover;
const shownHeld = [...pieces.keys()].filter((p) => !ENERGY || active.has(p)).sort((a, b) => b.length - a.length);
let i = 0, shown = [];
while (i < 140) {
  const hit = shownHeld.find((p) => text.startsWith(p, i));
  if (hit) { shown.push(`[${hit}]`); i += hit.length; } else { shown.push(text[i]); i++; }
}
log.push(`reading of the first sentences: ${shown.join('')}`);
log.push(`first sentences, for comparison: ${sentences.slice(0, 6).map((s) => s.join(' ')).join(' / ')}`);
console.log(log.join('\n'));

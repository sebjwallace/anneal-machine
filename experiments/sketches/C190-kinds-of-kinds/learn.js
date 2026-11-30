// C189 · learn.js: C188's procedure (default variant, no energy), as a module, over a world with habits.
// Unchanged from C188's run.js in what it does: literal occurrences, fields, context, alternatives, differentiation,
// greedy reading for heat, heat choosing the next cue. Only the world and the packaging differ.
'use strict';

const REACH = 8, MIN_RUN = 2, MAX_FILL = 8, MAX_CUES = 40, CELLS_PER_LETTER = 4, SENTENCES = 160, HABIT = 0.7;

const W = {
  animal: ['fish', 'shark', 'crab', 'turtle', 'eel', 'ray'],
  adj: ['red', 'blue', 'small', 'big', 'old'],
  verb: ['swims', 'hides', 'eats', 'rests', 'waits'],
  prep: ['by', 'under', 'near', 'in'],
  place: ['coral', 'reef', 'sand', 'rocks', 'weed'],
};
// each animal's habits: verb, preposition, place (taken 70% of the time each)
const HABITS = {
  fish: ['swims', 'by', 'coral'], shark: ['waits', 'near', 'reef'], crab: ['hides', 'under', 'sand'],
  turtle: ['rests', 'in', 'weed'], eel: ['hides', 'under', 'rocks'], ray: ['rests', 'by', 'sand'],
};

function world(seed0 = 24680) {
  let seed = seed0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const habit = (animal, k, list) => (rnd() < HABIT ? HABITS[animal][k] : pick(list));
  const np = (animal) => (rnd() < 0.4 ? ['the', pick(W.adj), animal] : ['the', animal]);
  const sentences = [];
  for (let n = 0; n < SENTENCES; n++) {
    const a = pick(W.animal), b = pick(W.animal), shape = Math.floor(rnd() * 4);
    let words, roles;
    if (shape === 0) { const v = habit(a, 0, W.verb), p = habit(a, 1, W.prep), l = habit(a, 2, W.place); words = [...np(a), v, p, 'the', l]; roles = { animal: a, verb: v, prep: p, place: l, shape }; }
    else if (shape === 1) { const v = habit(a, 0, W.verb); words = ['a', a, v]; roles = { animal: a, verb: v, shape }; }
    else if (shape === 2) { const l = habit(a, 2, W.place), v = habit(a, 0, W.verb); words = ['near', 'the', l, ...np(a), v]; roles = { animal: a, verb: v, place: l, shape }; }
    else { const v = habit(a, 0, W.verb); words = [...np(a), 'and', ...np(b), v]; roles = { animal: a, animal2: b, verb: v, shape }; }
    sentences.push({ words, roles });
  }
  return sentences;
}

function learn(start = 'fish') {
  const sentences = world();
  const text = sentences.map((s) => s.words.join('')).join('');
  // where each sentence sits in the ledger: for scoring only
  let at = 0;
  for (const s of sentences) { s.from = at; at += s.words.join('').length; s.to = at; }
  const ALPHA = 'abcdefghijklmnopqrstuvwxyz';
  const cellsOf = (ch) => { const k = ALPHA.indexOf(ch); return Array.from({ length: CELLS_PER_LETTER }, (_, i) => k * CELLS_PER_LETTER + i + 1); };
  const ledger = [...text].map((ch) => ({ cells: cellsOf(ch) }));
  const same = (a, b) => a.length === b.length && a.every((c, i) => c === b[i]);
  const letterOf = (e) => ALPHA[(e.cells[0] - 1) / CELLS_PER_LETTER];
  const encode = (s) => [...s].map(cellsOf);
  const occurrences = (cue) => {
    const out = [];
    for (let i = 0; i + cue.length <= ledger.length; i++) {
      let ok = true;
      for (let j = 0; j < cue.length && ok; j++) ok = same(ledger[i + j].cells, cue[j]);
      if (ok) { out.push(i); i += cue.length - 1; }
    }
    return out;
  };
  const span = (i, n) => ledger.slice(Math.max(0, i), Math.max(0, i + n));
  const str = (es) => es.map(letterOf).join('');
  const pieces = new Map(), categories = [];
  let order = 0;
  const keep = (t, origin) => { if (t.length < MIN_RUN || pieces.has(t)) return false; pieces.set(t, { text: t, origin, order: order++, processed: false }); return true; };
  const read = () => {
    const held = [...pieces.keys()].sort((a, b) => b.length - a.length);
    const cover = new Array(ledger.length).fill(false);
    for (let i = 0; i < ledger.length;) {
      const hit = held.find((p) => text.startsWith(p, i));
      if (hit) { for (let j = 0; j < hit.length; j++) cover[i + j] = true; i += hit.length; } else i++;
    }
    return cover;
  };
  function intercompare(cueText) {
    const cue = encode(cueText), occ = occurrences(cue);
    if (occ.length < 2) return;
    const lefts = occ.map((i) => str(span(i - REACH, Math.min(REACH, i)))), rights = occ.map((i) => str(span(i + cue.length, REACH)));
    const out = (a, b, fromEnd) => { let n = 0; while (n < a.length && n < b.length && (fromEnd ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++; return fromEnd ? a.slice(a.length - n) : a.slice(0, n); };
    const ctx = { left: new Set(), right: new Set() };
    for (const [side, fields, fromEnd] of [['left', lefts, true], ['right', rights, false]])
      for (let a = 0; a < fields.length; a++) for (let b = a + 1; b < fields.length; b++) { const r = out(fields[a], fields[b], fromEnd); if (r.length >= MIN_RUN) ctx[side].add(r); }
    for (const side of ['left', 'right']) for (const r of ctx[side]) keep(r, `context of "${cueText}"`);
    const surrounds = new Set();
    occ.forEach((i, k) => { for (const L of ctx.left) if (lefts[k].endsWith(L)) for (const R of ctx.right) if (rights[k].startsWith(R)) surrounds.add(L + '|' + R); });
    const found = new Set();
    for (const s of surrounds) {
      const [L, R] = s.split('|');
      for (const i of occurrences(encode(L))) for (let n = 1; n <= MAX_FILL; n++) {
        const j = i + L.length + n;
        if (j + R.length > text.length) break;
        if (!text.startsWith(R, j)) continue;
        const f = text.slice(i + L.length, j);
        if (f !== cueText) found.add(f);
      }
    }
    if (found.size) { categories.push({ cue: cueText, members: new Set([cueText, ...found]) }); for (const f of found) keep(f, `stands where "${cueText}" stands`); }
    for (const f of found) for (const p of [...pieces.keys()]) {
      if (p === f || p.length >= f.length) continue;
      const k = f.indexOf(p); if (k < 0) continue;
      for (const rest of [f.slice(0, k), f.slice(k + p.length)]) keep(rest, `"${f}" differs from "${p}"`);
    }
  }
  keep(start, 'the first cue, given');
  let cover = read(), cue = pieces.get(start), n = 0;
  while (cue && n < MAX_CUES) {
    cue.processed = true; n++;
    intercompare(cue.text);
    cover = read();
    let best = null, bh = -1;
    for (const p of [...pieces.values()].sort((a, b) => a.order - b.order)) {
      if (p.processed) continue;
      let h = 0;
      for (const i of occurrences(encode(p.text))) { if (i > 0 && !cover[i - 1]) h++; if (i + p.text.length < text.length && !cover[i + p.text.length]) h++; }
      if (h > bh) { best = p; bh = h; }
    }
    cue = best;
  }
  // asking about something with no kind yet is a cue: it starts intercomparing there, as C188's first cue did
  const ask = (t) => { keep(t, 'asked about'); const p = pieces.get(t); if (!p.processed) { p.processed = true; intercompare(t); } };
  return { sentences, text, pieces, categories, cuesProcessed: n, W, HABITS, ask, occurrences: (t) => occurrences(encode(t)) };
}

module.exports = { learn, W, HABITS };

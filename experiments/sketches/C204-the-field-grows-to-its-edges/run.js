// C204 · The field grows to its edges. Intercomparing on the continuous ledger (no spaces, no buffers).
// A cue lines up every place it occurs. From the alignment the field grows outward a letter at a time, right and left,
// for as long as the aligned instances agree; wherever they split into different continuations is an edge, and the
// stretch from the cue to that edge is a candidate (each branch that still holds at least two instances grows on, up to
// an iteration limit of 16 letters). Keeping (checkpoint 02's rule): candidates join what is held, the ledger is read as
// cheaply as possible (cost as surprise, C191), and every held piece that does not pay for itself is discarded for good.
// The pieces that pay become the next cues (most used first). Cues are taken in batches; at most CUES cues.
// node run.js <gutenberg folder> <book> [CUES]
'use strict';
const fs = require('fs'), path = require('path');
const { read, measure } = require('../C194-weaving/weave.js');
const RETURN = process.env.RETURN === '1', BOTH = process.env.BOTH === '1', SPACES = process.env.SPACES === '1';
// SPACES arm (after the baseline, at the owner's request): a space between words is kept as an ordinary character, '_'.
// Scoring is unchanged: the reading is mapped back onto the text without spaces (each unit with its spaces removed).
const [DIR, BOOK, CUESARG = '300'] = process.argv.slice(2), MAXCUES = Number(CUESARG), BATCH = 20, DEPTH = 16;
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), T = lw.join(SPACES ? '_' : ''), U = sw.join(SPACES ? '_' : ''), N = T.length;
const UNIT = Math.log2(new Set(T).size);
say(`C204 · ${BOOK} · learnt on ${N} letters as one continuous ledger; read on the unseen last tenth (${U.length})`);
const occ = (s) => { const o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); return o; };
// intercomparing: the aligned instances of a cue, grown outward until they split
function propose(cue) {
  const o = occ(cue), out = new Set(); if (o.length < 2) return out;
  const grow = (positions, dir, prefix, depth) => {
    if (depth >= DEPTH) { out.add(prefix); return; }
    const groups = new Map();
    for (const p of positions) { const q = dir > 0 ? p + prefix.length : p - 1 - (prefix.length - cue.length); if (q < 0 || q >= N) continue; const c = T[q]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
    const big = [...groups].filter(([, g]) => g.length >= 2);
    if (big.length === 1 && big[0][1].length === positions.length) { const c = big[0][0]; grow(positions, dir, dir > 0 ? prefix + c : c + prefix, depth + 1); return; } // all agree: the field grows
    if (prefix.length > cue.length) out.add(prefix);                                                                          // an edge: they split here
    for (const [c, g] of big) grow(g, dir, dir > 0 ? prefix + c : c + prefix, depth + 1);
  };
  grow(o, 1, cue, 0); grow(o, -1, cue, 0);
  if (!BOTH) return out;
  // both edges (arm): a candidate must be where the aligned instances fan out on both sides: at least two different
  // continuations, each held by at least two instances, just before it and just after it
  const fans = (q, side) => { const g = new Map(); for (const i of occ(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
  const closed = new Set(); for (const q of out) if (fans(q, 1) && fans(q, -1)) closed.add(q);
  if (fans(cue, 1) && fans(cue, -1) && cue.length > 1) closed.add(cue);
  return closed;
}
// keeping: the cheapest reading with what is held; discard what does not pay
let held = new Map(); // piece -> uses in the last reading
const rejected = new Set();
function settle() {
  for (let round = 0; round < 8; round++) {
    const keys = [...held.keys()], total = keys.reduce((a, k) => a + held.get(k), 0) || 1;
    const price = new Map(keys.map((k) => [k, Math.log2(total / held.get(k))]));
    const byLast = new Map(); for (const k of keys) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
    const best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
    for (let i = 1; i <= N; i++) { best[i] = best[i - 1] + UNIT; for (const k of byLast.get(T[i - 1]) || []) { const L = k.length; if (L > i || !T.startsWith(k, i - L)) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } } }
    const used = new Map(); for (let i = N; i > 0;) { const k = via[i]; if (k) { used.set(k, (used.get(k) || 0) + 1); i -= k.length; } else i--; }
    let dropped = 0; const next = new Map();
    for (const k of keys) { const u = used.get(k) || 0; if (u > 0 && u * (k.length * UNIT - price.get(k)) > k.length * UNIT) next.set(k, u); else { rejected.add(k); dropped++; } }
    held = next;
    if (!dropped) return best[N];
  }
}
const t0 = Date.now(), processed = new Set();
let queue = [...new Set(T)].sort((a, b) => occ(b).length - occ(a).length), cues = 0, proposedTotal = 0;
while (cues < MAXCUES && queue.length) {
  const batch = queue.splice(0, BATCH);
  for (const c of batch) { processed.add(c); cues++; for (const p of propose(c)) if ((RETURN || !rejected.has(p)) && !held.has(p)) { held.set(p, Math.max(1, occ(p).length)); proposedTotal++; } }
  settle();
  queue = [...held].filter(([k]) => !processed.has(k)).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  if (cues % 100 < BATCH) say(`  ${cues} cues: ${proposedTotal} candidates proposed so far, ${held.size} held (paying), ${rejected.size} discarded · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
say(`learning: ${cues} cues, ${((Date.now() - t0) / 1000).toFixed(0)} s; ${held.size} pieces held, ${rejected.size} discarded`);
for (let [name, text, ws] of [['unseen last tenth (the yardstick)', U, sw], ['the learnt nine tenths', T, lw]]) {
  let { units } = read(text, held, new Set(T).size);
  if (SPACES) { units = units.map((x) => x.replace(/_/g, '')).filter((x) => x.length); text = ws.join(''); }
  const m = measure(text, ws, units);
  say(`\n${name}:\n  clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
  say(`  "the" read inside a piece ${pct(m.the)}; mean piece length ${m.meanLen.toFixed(1)}`);
  say(`  most read: ${[...m.used].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([p, n]) => `${p}(${n})`).join(' ')}`);
  if (name.startsWith('unseen')) { let a = 0; const s = []; for (const x of units) { s.push(x.length > 1 ? `[${x}]` : x); a += x.length; if (a > 300) break; } say(`  reads: ${s.join('')}`); }
}

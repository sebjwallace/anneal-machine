// C194 · weave.js: the weaving. Read hypothesis.md first.
// From every letter as a cue, its neighbours left and right, tallied over every occurrence in the ledger; each
// neighbour recurring at least twice forms a compound that becomes a cue in turn. Tallies are kept as strength (a
// declared shorthand). A compound closes on a side where what lies beyond it becomes more varied than it was one letter
// shorter; a core is closed on both sides.
'use strict';
const MIN = 2, LIMIT = 14;   // the owner's recurrence limit; an iteration limit (safeguard), reported if reached
function weave(T) {
  const tally = new Map([['', T.length]]);
  // the frontier grows one letter at a time: compounds of length n come only from compounds of length n-1 that
  // recurred; a compound and its neighbour, retrieved from every place the compound occurs
  let frontier = new Map();
  for (const c of T) frontier.set(c, (frontier.get(c) || 0) + 1);
  for (const [k, v] of frontier) tally.set(k, v);
  let reached = 0;
  for (let n = 1; n < LIMIT && frontier.size; n++) {
    const next = new Map();
    for (let i = 0; i + n < T.length; i++) {
      const left = T.slice(i, i + n);
      if (!frontier.has(left) || frontier.get(left) < MIN) continue;   // the cue: a compound that recurred
      const s = T.slice(i, i + n + 1);
      if (!frontier.has(T.slice(i + 1, i + n + 1))) continue;          // both of its shorter parts recurred
      next.set(s, (next.get(s) || 0) + 1);
    }
    for (const [k, v] of next) if (v >= MIN) tally.set(k, v);
    frontier = new Map([...next].filter(([, v]) => v >= MIN));
    if (n + 1 === LIMIT && frontier.size) reached = frontier.size;
  }
  // the spread of what lies beyond a compound, on each side, from the tallies of the compounds one letter longer
  const right = new Map(), left = new Map();
  for (const [k, v] of tally) if (k.length >= 1) {
    const a = k.slice(0, -1), b = k.slice(1);
    if (!right.has(a)) right.set(a, []); right.get(a).push(v);
    if (!left.has(b)) left.set(b, []); left.get(b).push(v);
  }
  const H = (counts, total) => { if (!counts) return 0; let h = 0, seen = 0; for (const c of counts) { const p = c / total; h -= p * Math.log2(p); seen += c; } const rest = total - seen; if (rest > 0) h += (rest / total) * Math.log2(total); return h; };
  // the part of what follows that never recurred is counted as maximally varied (each once): what never binds is blur
  const Hr = (k) => H(right.get(k), tally.get(k)), Hl = (k) => H(left.get(k), tally.get(k));
  const cores = new Map();
  for (const [k, v] of tally) {
    if (k.length < 2 || v < MIN) continue;
    const closedRight = Hr(k) > Hr(k.slice(0, -1)), closedLeft = Hl(k) > Hl(k.slice(1));
    if (closedRight && closedLeft) cores.set(k, v);
  }
  const fringe = (k, side, n = 8) => [...tally].filter(([x]) => x.length === k.length + 1 && (side === 'right' ? x.startsWith(k) : x.endsWith(k))).sort((a, b) => b[1] - a[1]).slice(0, n).map(([x, v]) => `${side === 'right' ? x.slice(-1) : x[0]}${v}`);
  return { tally, cores, Hr, Hl, fringe, reached };
}
// the yardstick's reading (C193's): cheapest description with the cores, each priced by its tally
function read(text, cores, alphabet) {
  const UNIT = Math.log2(alphabet), total = [...cores.values()].reduce((a, b) => a + b, 0);
  const price = new Map([...cores].map(([k, v]) => [k, Math.log2(total / v)]));
  const byLast = new Map(); for (const k of cores.keys()) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
  const N = text.length, best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
  for (let i = 1; i <= N; i++) { best[i] = best[i - 1] + UNIT; for (const k of byLast.get(text[i - 1]) || []) { const L = k.length; if (L > i || !text.startsWith(k, i - L)) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } } }
  const units = []; for (let i = N; i > 0;) { const k = via[i]; if (k) { units.push(k); i -= k.length; } else { units.push(text[i - 1]); i--; } }
  return { units: units.reverse(), cost: best[N] };
}
// C136's yardsticks (as C193)
function measure(text, ws, units) {
  const wb = new Set(); let at = 0; for (let w = 0; w < ws.length - 1; w++) { at += ws[w].length; wb.add(at); }
  let positions = 0, bpos = 0; for (let p = 1; p < text.length; p++) { positions++; if (wb.has(p)) bpos++; }
  let cuts = 0, atWord = 0, pieces = 0, clean = 0, pieceLetters = 0; const starts = new Map(), used = new Map();
  at = 0; units.forEach((p, j) => { starts.set(at, p); if (j > 0) { cuts++; if (wb.has(at)) atWord++; } if (p.length > 1) { pieces++; pieceLetters += p.length; if (wb.has(at) && wb.has(at + p.length)) clean++; used.set(p, (used.get(p) || 0) + 1); } at += p.length; });
  let whole = 0; at = 0; for (const w of ws) { if (starts.get(at) === w) whole++; at += w.length; }
  let theN = 0, theIn = 0; { const pa = []; let a = 0; for (const p of units) { for (let q = 0; q < p.length; q++) pa.push(p.length > 1 ? a : -1); a += p.length; } let b = 0; for (const w of ws) { if (w === 'the') { theN++; if (pa[b] >= 0 && pa[b] === pa[b + 2]) theIn++; } b += w.length; } }
  return { clean: clean / pieces, coverage: pieceLetters / text.length, whole: whole / ws.length, precision: atWord / cuts, chance: bpos / positions, the: theN ? theIn / theN : NaN, used, meanLen: pieceLetters / pieces };
}
module.exports = { weave, read, measure, MIN, LIMIT };

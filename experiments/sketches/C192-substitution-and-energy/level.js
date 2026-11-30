// C192 · level.js (C191's, with opt.eligible: 'all' | 'substitutable' | 'smallest'): one procedure for any level. The units are letters at level 1 and tokens at level 2; nothing else
// differs. C188's cue, fields, context, alternatives and differentiation, with C188's energy variant made the rule:
// the cheapest reading, cost as surprise, and a piece taking part only while it pays. Heat is what that reading spells
// out; the next cue is the paying piece with the most heat at its edges.
'use strict';

function level(units, start, opt) {
  const { reach, minRun, maxFill, maxCues, rounds = 6, eligible = 'all' } = opt;
  const N = units.length;
  const key = (seq) => seq.join('·');
  const UNIT_BITS = Math.log2(new Set(units).size);
  const occCache = new Map();
  const occCount = (k) => { if (!occCache.has(k)) occCache.set(k, occ(k.split('\u00b7')).length); return occCache.get(k); };
  const occ = (seq) => { const o = []; for (let i = 0; i + seq.length <= N; i++) { let ok = true; for (let j = 0; j < seq.length && ok; j++) ok = units[i + j] === seq[j]; if (ok) { o.push(i); i += seq.length - 1; } } return o; };
  const pieces = new Map(), categories = [];
  let order = 0;
  const keep = (seq, origin) => { if (seq.length < minRun) return false; const k = key(seq); if (pieces.has(k)) return false; pieces.set(k, { seq, origin, order: order++, processed: false }); return true; };
  // the cheapest reading, with pieces competing for the same units (dynamic programming), re-priced until stable
  let active = new Set(), reading = [], cover = new Array(N).fill(false);
  function cheapest() {
    // which runs may take part: substitution decides what is a unit (C192)
    const inCat = new Map();
    for (const c of categories) { const present = [...c.members.keys()].filter((k) => occCount(k) > 0); for (const k of c.members.keys()) { if (!inCat.has(k)) inCat.set(k, 0); inCat.set(k, Math.max(inCat.get(k), present.filter((x) => x !== k).length)); } }
    const substitutable = (seq) => (inCat.get(key(seq)) || 0) > 0;
    const composition = (seq) => { for (let s = 1; s < seq.length; s++) { const a = seq.slice(0, s), b = seq.slice(s); if (a.length >= minRun && b.length >= minRun && pieces.has(key(a)) && pieces.has(key(b)) && substitutable(a) && substitutable(b)) return true; } return false; };
    const ok = (p) => eligible === 'all' || (eligible === 'substitutable' && substitutable(p.seq)) || (eligible === 'smallest' && substitutable(p.seq) && !composition(p.seq));
    let held = [...pieces.values()].filter((p) => p.seq.length >= 2 && ok(p));
    let uses = new Map(held.map((p) => [key(p.seq), Math.max(1, occ(p.seq).length)]));
    for (let r = 0; r < rounds; r++) {
      const total = [...uses.values()].reduce((a, b) => a + b, 0) || 1;
      const price = new Map(held.map((p) => [key(p.seq), Math.log2(total / uses.get(key(p.seq)))]));
      const byLast = new Map(); for (const p of held) { const l = p.seq[p.seq.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(p); }
      const best = new Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
      for (let i = 1; i <= N; i++) {
        best[i] = best[i - 1] + UNIT_BITS;
        for (const p of byLast.get(units[i - 1]) || []) {
          const L = p.seq.length; if (L > i) continue;
          let ok = true; for (let j = 0; j < L && ok; j++) ok = units[i - L + j] === p.seq[j];
          if (!ok) continue;
          const c = best[i - L] + price.get(key(p.seq));
          if (c < best[i]) { best[i] = c; via[i] = p; }
        }
      }
      const used = new Map(); reading = []; cover = new Array(N).fill(false);
      for (let i = N; i > 0;) { const p = via[i]; if (p) { const k = key(p.seq); used.set(k, (used.get(k) || 0) + 1); reading.push({ at: i - p.seq.length, seq: p.seq }); for (let j = i - p.seq.length; j < i; j++) cover[j] = true; i -= p.seq.length; } else { reading.push({ at: i - 1, seq: [units[i - 1]] }); i--; } }
      reading.reverse();
      const pays = held.filter((p) => { const k = key(p.seq), u = used.get(k) || 0; return u > 0 && u * (p.seq.length * UNIT_BITS - price.get(k)) > p.seq.length * UNIT_BITS; });
      const same = pays.length === held.length;
      held = pays; uses = new Map(pays.map((p) => [key(p.seq), used.get(key(p.seq))]));
      if (same) break;
    }
    active = new Set(held.map((p) => key(p.seq)));
  }
  const takesPart = (k) => active.has(k) || (pieces.get(k) && pieces.get(k).seq.length === 1);
  function intercompare(cue) {
    const o = occ(cue);
    if (o.length < 2) return 0;
    const L = o.map((i) => units.slice(Math.max(0, i - reach), i)), R = o.map((i) => units.slice(i + cue.length, i + cue.length + reach));
    const shared = (a, b, fe) => { let n = 0; while (n < a.length && n < b.length && (fe ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++; return fe ? a.slice(a.length - n) : a.slice(0, n); };
    const ctx = { left: new Map(), right: new Map() };
    for (const [side, fs, fe] of [['left', L, true], ['right', R, false]]) for (let a = 0; a < fs.length; a++) for (let b = a + 1; b < fs.length; b++) { const r = shared(fs[a], fs[b], fe); if (r.length >= Math.max(1, minRun)) ctx[side].set(key(r), r); }
    for (const side of ['left', 'right']) for (const r of ctx[side].values()) keep(r, `context of [${key(cue)}]`);
    const sur = new Set();
    o.forEach((i, k) => { for (const l of ctx.left.values()) if (key(L[k].slice(L[k].length - l.length)) === key(l)) for (const r of ctx.right.values()) if (key(R[k].slice(0, r.length)) === key(r)) sur.add(key(l) + '||' + key(r)); });
    const found = new Map();
    for (const s of sur) {
      const [ls, rs] = s.split('||').map((x) => x.split('·'));
      for (const i of occ(ls)) for (let n = 1; n <= maxFill; n++) {
        const j = i + ls.length + n; if (j + rs.length > N) break;
        let ok = true; for (let q = 0; q < rs.length && ok; q++) ok = units[j + q] === rs[q];
        if (!ok) continue;
        const f = units.slice(i + ls.length, j);
        if (key(f) !== key(cue)) found.set(key(f), f);
      }
    }
    if (found.size) {
      categories.push({ cue: key(cue), members: new Map([[key(cue), cue], ...found]) });
      for (const f of found.values()) keep(f, `stands where [${key(cue)}] stands`);
    }
    for (const f of found.values()) for (const p of [...pieces.values()]) {
      if (p.seq.length >= f.length) continue;
      const k = key(f).indexOf(key(p.seq)); if (k < 0) continue;
      for (let a = 0; a + p.seq.length <= f.length; a++) if (key(f.slice(a, a + p.seq.length)) === key(p.seq)) { keep(f.slice(0, a), `[${key(f)}] differs from [${key(p.seq)}]`); keep(f.slice(a + p.seq.length), `[${key(f)}] differs from [${key(p.seq)}]`); break; }
    }
    return found.size;
  }
  const curve = [];
  const heat = () => cover.filter((c) => !c).length;
  keep(start, 'the first cue, given');
  cheapest(); curve.push(heat());
  let cue = pieces.get(key(start)), n = 0;
  while (cue && n < maxCues) {
    cue.processed = true; n++;
    intercompare(cue.seq);
    cheapest(); curve.push(heat());
    let best = null, bh = -1;
    for (const p of [...pieces.values()].sort((a, b) => a.order - b.order)) {
      // C191: only pieces that take part could be cues. Under substitution a run becomes a unit only after it has been
      // compared around, so any piece not yet compared may be the next cue (changed after C192's first run)
      if (p.processed || (eligible === 'all' && !takesPart(key(p.seq)))) continue;
      let h = 0; for (const i of occ(p.seq)) { if (i > 0 && !cover[i - 1]) h++; if (i + p.seq.length < N && !cover[i + p.seq.length]) h++; }
      if (h > bh) { best = p; bh = h; }
    }
    cue = best;
  }
  const ask = (seq) => { keep(seq, 'asked about'); const p = pieces.get(key(seq)); if (p && !p.processed) { p.processed = true; intercompare(seq); cheapest(); } };
  return { pieces, categories, get active() { return active; }, get reading() { return reading; }, takesPart, curve, cues: n, key, occ, ask, N };
}

module.exports = { level };

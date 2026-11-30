// C193 · level.js: C191's level procedure, unchanged in what it does, made fast enough for a book.
//
// Every step is C191's (cue, fields, context, alternatives, differentiation, the cheapest reading with cost as
// surprise, a piece taking part only while it pays, the next cue the paying piece with most heat at its edges). Only
// the bookkeeping is faster, and every change keeps C191's order of discovery exactly, so the result is identical:
//   - units are coded as one character each, so a run of units is a string and comparing runs is comparing strings;
//   - where each run occurs is worked out once and remembered (the units never change);
//   - a field's matching contexts are found by looking up its own ends, not by trying every context;
//   - fills are found per left context, and put back in C191's order of discovery afterwards;
//   - differentiation looks up the pieces inside each alternative, not every piece against every alternative.
// Check: `node check.js` runs C191's toy world through both versions and compares everything they hold.
'use strict';

function level(units, start, opt) {
  const { reach, minRun, maxFill, maxCues, rounds = 6 } = opt;
  const N = units.length;
  const key = (seq) => seq.join('·');
  const UNIT_BITS = Math.log2(new Set(units).size);
  const ids = new Map();
  const code = (u) => { if (!ids.has(u)) ids.set(u, String.fromCharCode(48 + ids.size)); return ids.get(u); };
  const enc = (seq) => seq.map(code).join('');
  const T = enc(units);
  const occMemo = new Map();
  const occE = (e) => { let o = occMemo.get(e); if (o) return o; o = []; for (let i = T.indexOf(e); i >= 0; i = T.indexOf(e, i + e.length)) o.push(i); occMemo.set(e, o); return o; };
  const occ = (seq) => occE(enc(seq));
  const pieces = new Map(), byEnc = new Map(), categories = [];
  let order = 0;
  const keep = (seq, origin) => { if (seq.length < minRun) return false; const k = key(seq); if (pieces.has(k)) return false; const p = { seq, origin, order: order++, processed: false, e: enc(seq) }; pieces.set(k, p); byEnc.set(p.e, p); return true; };
  let active = new Set(), reading = [], cover = new Array(N).fill(false);
  function cheapest() {
    let held = [...pieces.values()].filter((p) => p.seq.length >= 2);
    let uses = new Map(held.map((p) => [p.e, Math.max(1, occE(p.e).length)]));
    for (let r = 0; r < rounds; r++) {
      const total = [...uses.values()].reduce((a, b) => a + b, 0) || 1;
      const price = new Map(held.map((p) => [p.e, Math.log2(total / uses.get(p.e))]));
      const byLast = new Map(); for (const p of held) { const l = p.e[p.e.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(p); }
      const best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
      for (let i = 1; i <= N; i++) {
        best[i] = best[i - 1] + UNIT_BITS;
        for (const p of byLast.get(T[i - 1]) || []) {
          const L = p.e.length; if (L > i) continue;
          if (!T.startsWith(p.e, i - L)) continue;
          const c = best[i - L] + price.get(p.e);
          if (c < best[i]) { best[i] = c; via[i] = p; }
        }
      }
      const used = new Map(); reading = []; cover = new Array(N).fill(false);
      for (let i = N; i > 0;) { const p = via[i]; if (p) { used.set(p.e, (used.get(p.e) || 0) + 1); reading.push({ at: i - p.seq.length, seq: p.seq }); for (let j = i - p.seq.length; j < i; j++) cover[j] = true; i -= p.seq.length; } else { reading.push({ at: i - 1, seq: [units[i - 1]] }); i--; } }
      reading.reverse();
      const pays = held.filter((p) => { const u = used.get(p.e) || 0; return u > 0 && u * (p.seq.length * UNIT_BITS - price.get(p.e)) > p.seq.length * UNIT_BITS; });
      const same = pays.length === held.length;
      held = pays; uses = new Map(pays.map((p) => [p.e, used.get(p.e)]));
      if (same) break;
    }
    active = new Set(held.map((p) => key(p.seq)));
  }
  const takesPart = (k) => active.has(k) || (pieces.get(k) && pieces.get(k).seq.length === 1);
  const dec = (e, i, n) => units.slice(i, i + n);   // a run of the ledger as units, from its position
  function intercompare(cue) {
    const ce = enc(cue), o = occE(ce);
    if (o.length < 2) return 0;
    const L = o.map((i) => T.slice(Math.max(0, i - reach), i)), R = o.map((i) => T.slice(i + ce.length, i + ce.length + reach));
    const Lat = o.map((i) => Math.max(0, i - reach)), Rat = o.map((i) => i + ce.length);
    const need = Math.max(1, minRun);
    // context: the shared runs between every pair of fields, in C191's order (pair by pair)
    const ctx = { left: new Map(), right: new Map() };   // coded run -> [seq, index in order]
    for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) {
      const x = L[a], y = L[b]; let n = 0; while (n < x.length && n < y.length && x[x.length - 1 - n] === y[y.length - 1 - n]) n++;
      if (n >= need) { const e = x.slice(x.length - n); if (!ctx.left.has(e)) ctx.left.set(e, [dec(e, Lat[a] + x.length - n, n), ctx.left.size]); }
    }
    for (let a = 0; a < R.length; a++) for (let b = a + 1; b < R.length; b++) {
      const x = R[a], y = R[b]; let n = 0; while (n < x.length && n < y.length && x[n] === y[n]) n++;
      if (n >= need) { const e = x.slice(0, n); if (!ctx.right.has(e)) ctx.right.set(e, [dec(e, Rat[a], n), ctx.right.size]); }
    }
    for (const side of ['left', 'right']) for (const [, [r]] of ctx[side]) keep(r, `context of [${key(cue)}]`);
    // surroundings: each field's (left context, right context) pairs, in C191's order
    const sur = new Map();   // "le|re" -> [le, re, index]
    o.forEach((_, k) => {
      const ls = [], rs = [];
      for (let n = 1; n <= L[k].length; n++) { const c = ctx.left.get(L[k].slice(L[k].length - n)); if (c) ls.push([L[k].slice(L[k].length - n), c[1]]); }
      for (let n = 1; n <= R[k].length; n++) { const c = ctx.right.get(R[k].slice(0, n)); if (c) rs.push([R[k].slice(0, n), c[1]]); }
      ls.sort((a, b) => a[1] - b[1]); rs.sort((a, b) => a[1] - b[1]);
      for (const [le] of ls) for (const [re] of rs) { const s = le + '|' + re; if (!sur.has(s)) sur.set(s, [le, re, sur.size]); }
    });
    // alternatives: what stands between a surrounding's two contexts anywhere in the ledger. Found per left context,
    // then put back in C191's order of discovery (surrounding, then position, then length).
    const byLeft = new Map(); for (const [le, re, idx] of sur.values()) { if (!byLeft.has(le)) byLeft.set(le, []); byLeft.get(le).push([re, idx]); }
    const first = new Map();   // coded fill -> [surrounding index, position rank, length, start]
    for (const [le, rlist] of byLeft) {
      const rights = new Map(); for (const [re, idx] of rlist) rights.set(re, rights.has(re) ? Math.min(rights.get(re), idx) : idx);
      const lens = [...new Set([...rights.keys()].map((r) => r.length))];
      const oc = occE(le);
      oc.forEach((i, rank) => {
        for (let n = 1; n <= maxFill; n++) {
          const j = i + le.length + n; let any = false;
          for (const len of lens) {
            if (j + len > N) continue; any = true;
            const idx = rights.get(T.slice(j, j + len)); if (idx === undefined) continue;
            const f = T.slice(i + le.length, j); if (f === ce) continue;
            const cand = [idx, rank, n, i + le.length], was = first.get(f);
            if (!was || cand[0] < was[0] || (cand[0] === was[0] && (cand[1] < was[1] || (cand[1] === was[1] && cand[2] < was[2])))) first.set(f, cand);
          }
          if (!any) break;
        }
      });
    }
    const found = new Map([...first].sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1] || a[1][2] - b[1][2]).map(([f, c]) => [key(dec(f, c[3], f.length)), dec(f, c[3], f.length)]));
    if (found.size) {
      categories.push({ cue: key(cue), members: new Map([[key(cue), cue], ...found]) });
      for (const f of found.values()) keep(f, `stands where [${key(cue)}] stands`);
    }
    // differentiation: each alternative split by each held piece inside it (first place it occurs), in pieces' order
    for (const f of found.values()) {
      const fe = enc(f), inside = new Map();
      for (let a = 0; a < fe.length; a++) for (let b = a + 1; b <= fe.length && b - a < fe.length; b++) { const p = byEnc.get(fe.slice(a, b)); if (p && !inside.has(p.e)) inside.set(p.e, [p, a]); }
      for (const [p, a] of [...inside.values()].sort((x, y) => x[0].order - y[0].order)) {
        keep(f.slice(0, a), `[${key(f)}] differs from [${key(p.seq)}]`); keep(f.slice(a + p.seq.length), `[${key(f)}] differs from [${key(p.seq)}]`);
      }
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
    if (opt.onCue) opt.onCue(n, pieces.size, active.size, heat());
    let best = null, bh = -1;
    for (const p of [...pieces.values()].sort((a, b) => a.order - b.order)) {
      if (p.processed || !takesPart(key(p.seq))) continue;
      let h = 0; for (const i of occE(p.e)) { if (i > 0 && !cover[i - 1]) h++; if (i + p.seq.length < N && !cover[i + p.seq.length]) h++; }
      if (h > bh) { best = p; bh = h; }
    }
    cue = best;
  }
  const ask = (seq) => { keep(seq, 'asked about'); const p = pieces.get(key(seq)); if (p && !p.processed) { p.processed = true; intercompare(seq); cheapest(); } };
  return { pieces, categories, get active() { return active; }, get reading() { return reading; }, takesPart, curve, cues: n, key, occ, ask, N };
}

module.exports = { level };

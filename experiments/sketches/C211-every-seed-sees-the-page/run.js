// C211 · Every seed sees the page. C210's phases and one currency, but each random assembly gets C204's reach: after
// melting (C206), its largest solid stretch is lined up at every place it occurs on the page; growing outward, where the
// places disagree they split into groups by what comes next, and each group of at least two places grows on as its own
// assembly; a stretch is a candidate where its places fan out on both sides (C204's both-edges test). Growth is capped
// by the phase (largest 2 to 7 letters... see LIMIT). Assemblies that pay (the one currency) are kept, and are re-grown
// as seeds in the next phase. Nothing else counted.
// node run.js <gutenberg folder> <book> [new per phase]
'use strict';
const fs = require('fs'), path = require('path');
const { read, measure } = require('../C194-weaving/weave.js');
const [DIR, BOOK, PER = '600'] = process.argv.slice(2);
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), T = lw.join(''), U = sw.join(''), N = T.length;
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const isRun = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return true; if (m.has(i)) return m.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (W.has(s.slice(i, j))) ok = f(j); m.set(i, ok); return ok; }; return f(0); };
const kind = (t) => (W.has(t) ? 'word' : isRun(t) ? 'run' : 'frag');
const memo = new Map(); const occ = (s) => { let o = memo.get(s); if (o) return o; o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); if (memo.size < 300000) memo.set(s, o); return o; };
const fans = (q, side) => { const g = new Map(); for (const i of occ(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
// C204's growing from a stretch, capped at `limit` letters: every both-edged stretch reached is a candidate
function propose(cue, limit) {
  const o = occ(cue), out = new Set(); if (o.length < 2) return out;
  const grow = (positions, dir, prefix) => {
    if (prefix.length >= limit) { out.add(prefix); return; }
    const groups = new Map();
    for (const p of positions) { const q = dir > 0 ? p + prefix.length : p - 1 - (prefix.length - cue.length); if (q < 0 || q >= N) continue; const c = T[q]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
    const big = [...groups].filter(([, g]) => g.length >= 2);
    if (big.length === 1 && big[0][1].length === positions.length) { const c = big[0][0]; grow(positions, dir, dir > 0 ? prefix + c : c + prefix); return; }
    out.add(prefix);
    for (const [c, g] of big) grow(g, dir, dir > 0 ? prefix + c : c + prefix);
  };
  grow(o, 1, cue); grow(o, -1, cue);
  const closed = new Set(); for (const q of out) if (q.length >= 2 && fans(q, 1) && fans(q, -1)) closed.add(q);
  if (cue.length >= 2 && fans(cue, 1) && fans(cue, -1)) closed.add(cue);
  return closed;
}
// C206's random seed and melting, returning the seed's largest solid stretch
function seedStretch(limit) {
  const span = 2 * limit + 2, own = Math.floor(rnd() * (N - span)), size = 2 + Math.floor(rnd() * (limit - 1)), offs = new Set(); while (offs.size < size) offs.add(Math.floor(rnd() * span));
  let members = [...offs].sort((x, y) => x - y).map((o) => [o, T[own + o]]);
  const matchesAt = (p) => members.filter(([o, c]) => p + o >= 0 && p + o < N && T[p + o] === c);
  for (let guard = 0; guard < 12 && members.length >= 2; guard++) {
    let best = -1, bp = -1; for (const [o0, c0] of members) for (let i = T.indexOf(c0); i >= 0; i = T.indexOf(c0, i + 1)) { const p = i - o0; if (p === own) continue; const n = matchesAt(p).length; if (n > best) { best = n; bp = p; } }
    const keep = matchesAt(bp); if (keep.length === members.length) break; members = keep;
  }
  if (members.length < 2) return null;
  // the largest run of members on consecutive cells
  let bestRun = [], run = [members[0]]; for (let j = 1; j < members.length; j++) { if (members[j][0] === members[j - 1][0] + 1) run.push(members[j]); else { if (run.length > bestRun.length) bestRun = run; run = [members[j]]; } } if (run.length > bestRun.length) bestRun = run;
  return bestRun.length >= 2 ? bestRun.map(([, c]) => c).join('') : null;
}
const UNIT = Math.log2(new Set(T).size);
function paying(texts) {
  let held = new Map(texts.map((t) => [t, Math.max(1, occ(t).length)]));
  for (let round = 0; round < 8; round++) {
    const keys = [...held.keys()], total = keys.reduce((a, k) => a + held.get(k), 0) || 1, price = new Map(keys.map((k) => [k, Math.log2(total / held.get(k))]));
    const byLast = new Map(); for (const k of keys) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
    const best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
    for (let i = 1; i <= N; i++) { best[i] = best[i - 1] + UNIT; for (const k of byLast.get(T[i - 1]) || []) { const L = k.length; if (L > i || !T.startsWith(k, i - L)) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } } }
    const used = new Map(); for (let i = N; i > 0;) { const k = via[i]; if (k) { used.set(k, (used.get(k) || 0) + 1); i -= k.length; } else i--; }
    const next = new Map(); let dropped = 0; for (const k of keys) { const u = used.get(k) || 0; if (u > 0 && u * (k.length * UNIT - price.get(k)) > k.length * UNIT) next.set(k, u); else dropped++; }
    held = next; if (!dropped) break;
  }
  return held;
}
say(`C211 · ${BOOK} · ${PER} random seeds per phase, each grown across the whole page (C204's reach), kept by the one currency`);
let paid = new Map();
// phases: the longest an assembly may grow, in letters, rises with the phase (the owner's 2 to 7, then 10 and 16 to see
// whether longer words come once reach is not the limit)
for (const limit of [2, 3, 4, 5, 6, 7, 10, 16]) {
  const cands = new Set(paid.keys());
  for (const t of paid.keys()) for (const p of propose(t, limit)) cands.add(p);          // last phase's assemblies re-grow
  for (let i = 0; i < Number(PER); i++) { const s = seedStretch(Math.min(limit, 7)); if (s) for (const p of propose(s.slice(0, limit), limit)) cands.add(p); }
  paid = paying([...cands]);
  const { units } = read(U, paid, new Set(T).size), m = measure(U, sw, units);
  const k = { word: 0, run: 0, frag: 0 }; for (const t of paid.keys()) k[kind(t)]++;
  say(`growth up to ${limit} letters: ${cands.size} candidates, ${paid.size} pay (words ${k.word}, runs ${k.run}, fragments ${k.frag}) · unseen: words whole ${pct(m.whole)}, cuts at a gap ${pct(m.precision)}, coverage ${pct(m.coverage)}`);
  say(`    most used: ${[...paid].sort((a, b) => b[1] - a[1]).slice(0, 28).map(([t]) => t).join(' ')}`);
}

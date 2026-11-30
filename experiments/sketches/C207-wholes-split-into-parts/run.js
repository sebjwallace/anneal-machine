// C207 · Wholes split into parts: C206, then the settled assemblies are compared with each other at rest.
// (C206's header follows.) C206 · Assemblies settle themselves. No head, no levels, no counting. The owner's idea (2026-11-30): seed many random
// assemblies on the page (here the continuous ledger, no spaces), and let them settle by one rule.
// An assembly: members = cells, each a letter at an offset from the assembly's own place.
// Fit: a member fits if it matches at the assembly's partner places (other places on the page where the assembly
// matches). Intercomparing, not counting: one partner is enough; with more, all are compared, and any one
// disagreement counts against the member.
// Melting (bonds breaking): with no partner for the whole assembly, find the other place that matches the most members;
// the members that do not match there melt away. Repeat until it has a partner, or fewer than two members remain.
// Forming (bonds made): at the assembly's own place and all its partners, look one cell beyond each edge (and at any
// hole inside it): if the cell is the same everywhere, it bonds in; where they disagree is an edge. Grow until both
// edges are found (iteration limit 24 cells).
// Competition: assemblies that settle to the same pattern are one assembly. Nothing is counted at any point.
// node run.js <gutenberg folder> <book> [assemblies] [seed]
'use strict';
const fs = require('fs'), path = require('path');
const { read, measure } = require('../C194-weaving/weave.js');
const [DIR, BOOK, MARG = '300', SEED = '7'] = process.argv.slice(2), M = Number(MARG);
let seed = Number(SEED); const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), T = lw.join(''), U = sw.join(''), N = T.length;
// where a pattern (members: [offset, letter]) matches on the page, other than at `own`
function places(members, own) {
  const [o0, c0] = members[0], out = [];
  for (let i = T.indexOf(c0); i >= 0; i = T.indexOf(c0, i + 1)) { const p = i - o0; if (p === own) continue; let ok = true; for (const [o, c] of members) { const q = p + o; if (q < 0 || q >= N || T[q] !== c) { ok = false; break; } } if (ok) out.push(p); }
  return out;
}
const key = (ms) => { const lo = Math.min(...ms.map(([o]) => o)); return ms.map(([o, c]) => [o - lo, c]).sort((a, b) => a[0] - b[0]).map(([o, c]) => o + c).join(','); };
const text = (ms) => { const lo = Math.min(...ms.map(([o]) => o)), hi = Math.max(...ms.map(([o]) => o)); let s = ''; const m = new Map(ms); for (let o = lo; o <= hi; o++) s += m.has(o) ? m.get(o) : '·'; return s; };
const log = { seeded: 0, dissolved: 0, settled: 0, melted: 0, bonded: 0 };
const settled = new Map(); // pattern key -> { text, partners, members }
for (let a = 0; a < M; a++) {
  // a random assembly: a random place, a random size (2 to 12 members), members scattered within a span of 16 cells
  const own = Math.floor(rnd() * (N - 16)), size = 2 + Math.floor(rnd() * 11), offs = new Set(); while (offs.size < size) offs.add(Math.floor(rnd() * 16));
  let members = [...offs].sort((x, y) => x - y).map((o) => [o, T[own + o]]); log.seeded++;
  // melting
  let partners = places(members, own);
  while (!partners.length && members.length >= 2) {
    // the other place that matches the most members (a comparison with the best partner, not a count over the page)
    let best = -1, bp = -1;
    for (let i = T.indexOf(members[0][1]); i >= 0 && best < members.length; i = T.indexOf(members[0][1], i + 1)) { const p = i - members[0][0]; if (p === own) continue; let n = 0; for (const [o, c] of members) if (p + o >= 0 && p + o < N && T[p + o] === c) n++; if (n > best) { best = n; bp = p; } }
    // also try aligning on each other member, so the first member is not privileged
    for (const [o0, c0] of members.slice(1)) for (let i = T.indexOf(c0); i >= 0; i = T.indexOf(c0, i + 1)) { const p = i - o0; if (p === own) continue; let n = 0; for (const [o, c] of members) if (p + o >= 0 && p + o < N && T[p + o] === c) n++; if (n > best) { best = n; bp = p; } }
    const keep = members.filter(([o, c]) => bp + o >= 0 && bp + o < N && T[bp + o] === c); log.melted += members.length - keep.length; members = keep;
    if (members.length < 2) break;
    partners = places(members, own);
  }
  if (members.length < 2 || !partners.length) { log.dissolved++; continue; }
  // forming: holes and edges, compared across the own place and every partner
  const all = [own, ...partners];
  const at = (p, o) => (p + o >= 0 && p + o < N ? T[p + o] : null);
  const agree = (o) => { const c = at(own, o); if (!c) return null; for (const p of partners) if (at(p, o) !== c) return null; return c; };
  let lo = Math.min(...members.map(([o]) => o)), hi = Math.max(...members.map(([o]) => o)); const have = new Map(members);
  for (let o = lo; o <= hi; o++) if (!have.has(o)) { const c = agree(o); if (c) { have.set(o, c); log.bonded++; } }
  for (let g = 0; g < 24; g++) { const c = agree(hi + 1); if (!c) break; have.set(++hi, c); log.bonded++; }
  for (let g = 0; g < 24; g++) { const c = agree(lo - 1); if (!c) break; have.set(--lo, c); log.bonded++; }
  members = [...have].sort((x, y) => x[0] - y[0]);
  const k = key(members);
  if (!settled.has(k)) settled.set(k, { text: text(members), partners: all.length, members });
  log.settled++;
}

// ── C207: at rest, settled assemblies are compared with each other (checkpoint 01's pulling apart). Wherever two share a
// stretch (their longest common stretch, at least 2 letters), that stretch becomes an assembly, and each of the two
// becomes it plus what is left. Declared: a split is allowed only if every leftover piece is at least 2 letters (no loose
// letters are made). Holes: an assembly with holes first breaks into its solid stretches (each at least 2 letters).
// Repeat until nothing splits (iteration limit 30 rounds). Still nothing is counted.
let vocab = new Set();
for (const s of settled.values()) for (const piece of s.text.split('·')) if (piece.length >= 2) vocab.add(piece);
const startSize = vocab.size;
const lcs = (a, b) => { let best = 0, end = 0; const prev = new Uint16Array(b.length + 1), cur = new Uint16Array(b.length + 1); for (let i = 1; i <= a.length; i++) { for (let j = 1; j <= b.length; j++) { cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : 0; if (cur[j] > best) { best = cur[j]; end = i; } } prev.set(cur); cur.fill(0); } return a.slice(end - best, end); };
const STRICT = process.env.STRICT === '1';
// STRICT (second run, after the first over-split; disclosed): a leftover piece must also have a life of its own: it must
// occur inside some other piece of the vocabulary, not only inside the one being split
let current = null;
const elsewhere = (x, a, b) => { for (const v of current) if (v !== a && v !== b && v.includes(x)) return true; return false; };
const splitBy = (w, p, other) => { const i = w.indexOf(p); const L = w.slice(0, i), R = w.slice(i + p.length); if ((L.length && L.length < 2) || (R.length && R.length < 2)) return null; if (STRICT && ((L.length && !elsewhere(L, w, other)) || (R.length && !elsewhere(R, w, other)))) return null; return [L, p, R].filter((x) => x.length); };
let rounds = 0, splits = 0;
for (; rounds < 30; rounds++) {
  const list = [...vocab].sort((a, b) => b.length - a.length || (a < b ? -1 : 1)), next = new Set(list); let changed = false; current = list;
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j]; if (!next.has(a) && !next.has(b)) continue;
    const p = lcs(a, b); if (p.length < 2) continue;
    const sa = a === p ? [a] : splitBy(a, p, b), sb = b === p ? [b] : splitBy(b, p, a); if (!sa || !sb) continue;
    if (sa.length === 1 && sb.length === 1) continue;
    for (const [w, parts] of [[a, sa], [b, sb]]) if (parts.length > 1) { next.delete(w); for (const q of parts) next.add(q); splits++; changed = true; }
  }
  vocab = next; if (!changed) break;
}
say(`C207 · ${BOOK} · ${M} random assemblies seeded; ${settled.size} settled; at rest: ${startSize} solid pieces → ${vocab.size} after ${splits} splits in ${rounds + 1} rounds`);
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const isRun = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return true; if (m.has(i)) return m.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (W.has(s.slice(i, j))) ok = f(j); m.set(i, ok); return ok; }; return f(0); };
const V = [...vocab].sort((a, b) => b.length - a.length);
const kind = (t) => (W.has(t) ? 'a word' : isRun(t) ? 'a run of words' : 'a part or fragment');
for (const kd of ['a word', 'a run of words', 'a part or fragment']) { const l = V.filter((t) => kind(t) === kd); say(`  ${kd}: ${l.length} (${pct(l.length / V.length)}): ${l.slice(0, 50).join(' ')}`); }
// the yardstick, read two ways: every piece priced the same (no counts at all), and C193's reader priced by partner places
// is not available here (pieces are new), so only the first
const held = new Map(V.map((t) => [t, 1]));
const { units } = read(U, held, new Set(T).size), m = measure(U, sw, units);
say(`\nunseen last tenth, read with the pieces (all priced alike; nothing counted): clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
let a2 = 0; const s2 = []; for (const x of units) { s2.push(x.length > 1 ? `[${x}]` : x); a2 += x.length; if (a2 > 300) break; } say(`  reads: ${s2.join('')}`);

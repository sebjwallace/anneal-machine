// C208 · The two directions meet (C206's settling, twice, then meeting). (C206's header follows.)
// C206 · Assemblies settle themselves. No head, no levels, no counting. The owner's idea (2026-11-30): seed many random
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
// arm (2026-11-30, the owner's request): SMALL=1 seeds 2 to 4 members (about 3, near short-term memory's limit of about
// four) and caps every assembly at 7 members, however far it could grow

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
function settle(M, MINS, SPAN, CAP) {
const log = { seeded: 0, dissolved: 0, settled: 0, melted: 0, bonded: 0 };
const settled = new Map(); // pattern key -> { text, partners, members }
for (let a = 0; a < M; a++) {
  // a random assembly: a random place, a random size (2 to 12 members), members scattered within a span of 16 cells
  const own = Math.floor(rnd() * (N - 16)), size = MINS + Math.floor(rnd() * SPAN), offs = new Set(); while (offs.size < size) offs.add(Math.floor(rnd() * 16));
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
  for (let o = lo; o <= hi && have.size < CAP; o++) if (!have.has(o)) { const c = agree(o); if (c) { have.set(o, c); log.bonded++; } }
  for (let g = 0; g < 24 && have.size < CAP; g++) { const c = agree(hi + 1); if (!c) break; have.set(++hi, c); log.bonded++; }
  for (let g = 0; g < 24 && have.size < CAP; g++) { const c = agree(lo - 1); if (!c) break; have.set(--lo, c); log.bonded++; }
  members = [...have].sort((x, y) => x[0] - y[0]);
  const k = key(members);
  if (!settled.has(k)) settled.set(k, { text: text(members), partners: all.length, members });
  log.settled++;
}
  return [...settled.values()];
}

// ── C208: the two directions meet ──
// Top down: large random assemblies (2 to 12 members, as C206) settle onto phrases. Bottom up: small ones (2 to 4, capped
// at 7, as C206's small arm) settle onto word pieces. Meeting: each small solid piece that lies inside a phrase grows
// within that phrase, a letter at a time, to the smallest stretch around it that is CLOSED on the page: at every place
// the stretch occurs, the letters just before it and just after it fan out (at least two different letters, each at
// least twice: C204's both-edges test). Each phrase is then cut into its closed stretches. Nothing else is counted.
const big = settle(M, 2, 11, Infinity);
seed = Number(SEED) + 1000;
const small = settle(M, 2, 3, 7);
const occ = new Map(); const occOf = (s) => { let o = occ.get(s); if (o) return o; o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); occ.set(s, o); return o; };
const fans = (s, side) => { const g = new Map(); for (const i of occOf(s)) { const j = side > 0 ? i + s.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
const closed = (s) => s.length >= 2 && fans(s, 1) && fans(s, -1);
const phrases = new Set(); for (const s of big) for (const piece of s.text.split('·')) if (piece.length >= 4) phrases.add(piece);
const pieces = new Set(); for (const s of small) for (const piece of s.text.split('·')) if (piece.length >= 2) pieces.add(piece);
const vocab = new Set(); let met = 0, tried = 0;
for (const ph of phrases) {
  for (const pc of pieces) {
    for (let at = ph.indexOf(pc); at >= 0; at = ph.indexOf(pc, at + 1)) {
      tried++;
      // the smallest closed stretch of the phrase containing the piece: grow outward, shortest first
      let found = null;
      for (let len = pc.length; len <= ph.length && !found; len++) for (let lo = Math.max(0, at + pc.length - len); lo <= at && lo + len <= ph.length; lo++) { const s = ph.slice(lo, lo + len); if (closed(s)) { found = s; break; } }
      if (found) { vocab.add(found); met++; }
    }
  }
}
say(`C208 · ${BOOK} · ${M} large and ${M} small random assemblies; ${phrases.size} phrases (top down), ${pieces.size} pieces (bottom up); ${met} of ${tried} pieces-in-phrases met a closed stretch; ${vocab.size} different stretches where the two directions met`);
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const isRun = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return true; if (m.has(i)) return m.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (W.has(s.slice(i, j))) ok = f(j); m.set(i, ok); return ok; }; return f(0); };
const V = [...vocab].sort((x, y) => occOf(y).length - occOf(x).length);
const kind = (t) => (W.has(t) ? 'a word' : isRun(t) ? 'a run of words' : 'a part or fragment');
for (const kd of ['a word', 'a run of words', 'a part or fragment']) { const l = V.filter((t) => kind(t) === kd); say(`  ${kd}: ${l.length} (${pct(l.length / V.length)}): ${l.slice(0, 45).join(' ')}`); }
const held = new Map(V.map((t) => [t, 1]));
const { units } = read(U, held, new Set(T).size), m = measure(U, sw, units);
say(`\nunseen last tenth, read with the stretches (all priced alike; nothing counted): clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
let a2 = 0; const s2 = []; for (const x of units) { s2.push(x.length > 1 ? `[${x}]` : x); a2 += x.length; if (a2 > 300) break; } say(`  reads: ${s2.join('')}`);

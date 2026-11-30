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
const SMALL = process.env.SMALL === '1', MINS = SMALL ? 2 : 2, SPAN = SMALL ? 3 : 11, CAP = SMALL ? 7 : Infinity;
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
const S = [...settled.values()];
{ const sz = S.map((s) => s.members.length).sort((a, b) => a - b), sp = S.map((s) => s.text.length).sort((a, b) => a - b), q = (a, f) => a[Math.floor(f * (a.length - 1))]; console.log(`  sizes after settling: median ${q(sz, 0.5)} members (quarter ${q(sz, 0.25)} to ${q(sz, 0.75)}, max ${sz[sz.length - 1]}); median span ${q(sp, 0.5)} cells`); }
const holes = S.filter((s) => s.text.includes('·')).length;
say(`C206 · ${BOOK} · ${M} random assemblies seeded on the learnt ledger (${N} letters, no spaces)`);
say(`  ${log.dissolved} melted away entirely; ${log.settled} settled into ${S.length} different assemblies (${M - log.dissolved - S.length} were the same as another); ${log.melted} members melted, ${log.bonded} bonds formed; ${holes} settled with a hole (a slot where their places differ)`);
// what they are (scoring only, against the book's words)
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const isRun = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return true; if (m.has(i)) return m.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (W.has(s.slice(i, j))) ok = f(j); m.set(i, ok); return ok; }; return f(0); };
const solid = S.filter((s) => !s.text.includes('·'));
const kind = (t) => (W.has(t) ? 'a word' : isRun(t) ? 'a run of words' : 'a part or fragment');
for (const kd of ['a word', 'a run of words', 'a part or fragment']) { const l = solid.filter((s) => kind(s.text) === kd); say(`  solid assemblies that are ${kd}: ${l.length}: ${l.slice(0, 40).map((s) => s.text).join(' ')}`); }
say(`  with holes: ${S.filter((s) => s.text.includes('·')).slice(0, 30).map((s) => s.text).join(' ')}`);
// nesting: solid assemblies that contain other solid assemblies
const nested = solid.filter((s) => solid.some((t) => t !== s && t.text.length < s.text.length && s.text.includes(t.text)));
say(`  nesting: ${nested.length} of ${solid.length} solid assemblies contain another; e.g. ${nested.slice(0, 12).map((s) => `${s.text} ⊃ ${solid.filter((t) => t !== s && t.text.length < s.text.length && s.text.includes(t.text)).map((t) => t.text).join('/')}`).join(' · ')}`);
// the yardstick (C193/C194's reader; its prices come from the number of partner places, a disclosed use of counts in the READER only)
const held = new Map(solid.filter((s) => s.text.length > 1).map((s) => [s.text, s.partners]));
const { units } = read(U, held, new Set(T).size), m = measure(U, sw, units);
say(`\nunseen last tenth, read with the solid assemblies: clean ${pct(m.clean)}  coverage ${pct(m.coverage)}  words whole ${pct(m.whole)}  cuts at a word boundary ${pct(m.precision)} (chance ${pct(m.chance)})`);
let a2 = 0; const s2 = []; for (const x of units) { s2.push(x.length > 1 ? `[${x}]` : x); a2 += x.length; if (a2 > 260) break; } say(`  reads: ${s2.join('')}`);

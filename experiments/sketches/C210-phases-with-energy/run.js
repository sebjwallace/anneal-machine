// C210 · C209 with checkpoint 02's one currency: after each phase, and after the derived assemblies, the learnt ledger is
// read as cheaply as possible with the solid assemblies (cost as surprise, C191/C204), and every assembly that does not
// pay for itself melts away, whatever its size. The price of a piece comes from how much of the reading it explains.
// (C209's header follows.)
// C209 · Growing in phases, then assemblies from assemblies. The owner's two ideas (2026-11-30).
// Part 1, phases: the largest an assembly may be rises from 2 to 7 members, one phase at a time. In each phase the
// assemblies from earlier phases stay and may grow to the new limit (bonding holes and edges that agree at all their
// partner places, as C206), and new random assemblies are seeded at sizes up to the limit and settle by C206's rule
// (melting against the best partner place, bonding where all places agree). Nothing is counted.
// Part 2, assemblies from assemblies: the solid assemblies from part 1 are fixed. New random assemblies are seeded whose
// members are fixed assemblies (two or three of those that occur near a random place, at their relative offsets). They
// settle by the same rule, one level removed from the input: partner places are where the same assemblies occur in the
// same arrangement; members that don't match there melt; a fixed assembly that sits right against the edge at the own
// place and at every partner place bonds in (up to 7 members).
// node run.js <gutenberg folder> <book> [new per phase] [derived]
'use strict';
const fs = require('fs'), path = require('path');
const { read, measure } = require('../C194-weaving/weave.js');
const [DIR, BOOK, PER = '600', DER = '3000'] = process.argv.slice(2);
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), T = lw.join(''), U = sw.join(''), N = T.length;
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const isRun = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return true; if (m.has(i)) return m.get(i); let ok = false; for (let j = i + 1; j <= s.length && !ok; j++) if (W.has(s.slice(i, j))) ok = f(j); m.set(i, ok); return ok; }; return f(0); };
const kind = (t) => (W.has(t) ? 'word' : isRun(t) ? 'run' : 'frag');
// ── letters level (C206's rule) ──
function placesOf(members, own) {
  let best = null; for (const [o, c] of members) { const list = []; for (let i = T.indexOf(c); i >= 0; i = T.indexOf(c, i + 1)) list.push(i - o); if (!best || list.length < best.length) best = list; }
  const out = []; for (const p of best) { if (p === own) continue; let ok = true; for (const [o, c] of members) { const q = p + o; if (q < 0 || q >= N || T[q] !== c) { ok = false; break; } } if (ok) out.push(p); } return out;
}
const textOf = (ms) => { const lo = Math.min(...ms.map(([o]) => o)), hi = Math.max(...ms.map(([o]) => o)); let s = ''; const m = new Map(ms); for (let o = lo; o <= hi; o++) s += m.has(o) ? m.get(o) : '·'; return s; };
function grow(a, cap) {
  if (a.members.length >= cap) return;
  const at = (p, o) => (p + o >= 0 && p + o < N ? T[p + o] : null);
  const agree = (o) => { const c = at(a.own, o); if (!c) return null; for (const p of a.partners) if (at(p, o) !== c) return null; return c; };
  const have = new Map(a.members); let lo = Math.min(...have.keys()), hi = Math.max(...have.keys());
  for (let o = lo; o <= hi && have.size < cap; o++) if (!have.has(o)) { const c = agree(o); if (c) have.set(o, c); }
  for (let g = 0; g < 24 && have.size < cap; g++) { const c = agree(hi + 1); if (!c) break; have.set(++hi, c); }
  for (let g = 0; g < 24 && have.size < cap; g++) { const c = agree(lo - 1); if (!c) break; have.set(--lo, c); }
  a.members = [...have].sort((x, y) => x[0] - y[0]);
  a.partners = placesOf(a.members, a.own);
}
function seedOne(cap) {
  const span = 2 * cap + 2, own = Math.floor(rnd() * (N - span)), size = 2 + Math.floor(rnd() * (cap - 1)), offs = new Set();
  while (offs.size < size) offs.add(Math.floor(rnd() * span));
  let members = [...offs].sort((x, y) => x - y).map((o) => [o, T[own + o]]), partners = placesOf(members, own);
  while (!partners.length && members.length >= 2) {
    let best = -1, bp = -1;
    for (const [o0, c0] of members) for (let i = T.indexOf(c0); i >= 0; i = T.indexOf(c0, i + 1)) { const p = i - o0; if (p === own) continue; let n = 0; for (const [o, c] of members) if (p + o >= 0 && p + o < N && T[p + o] === c) n++; if (n > best) { best = n; bp = p; } }
    members = members.filter(([o, c]) => bp + o >= 0 && bp + o < N && T[bp + o] === c); if (members.length < 2) break; partners = placesOf(members, own);
  }
  if (members.length < 2 || !partners.length) return null;
  const a = { own, members, partners }; grow(a, cap); return a;
}
const keyOf = (a) => textOf(a.members);

// ── the one currency (C204's settle): keep what pays ──
const UNIT = Math.log2(new Set(T).size);
function paying(texts) {
  let held = new Map(texts.map((t) => { let n = 0; for (let i = T.indexOf(t); i >= 0; i = T.indexOf(t, i + 1)) n++; return [t, Math.max(1, n)]; }));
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
let paid = new Map();
let pool = new Map();
const solidOf = () => [...new Set([...pool.values()].map((a) => keyOf(a)).filter((t) => !t.includes('·') && t.length >= 2))];
function report(label) {
  const S = solidOf(), holes = [...pool.values()].filter((a) => keyOf(a).includes('·')).length;
  const sizes = [...pool.values()].map((a) => a.members.length).sort((x, y) => x - y), med = sizes[Math.floor(sizes.length / 2)];
  const k = { word: [], run: [], frag: [] }; for (const t of S) k[kind(t)].push(t); const pk = { word: 0, run: 0, frag: 0 }; for (const t of paid.keys()) pk[kind(t)]++; say(`    of those that pay: words ${pk.word}, runs ${pk.run}, fragments ${pk.frag}`);
  const nested = S.filter((s) => S.some((t) => t !== s && t.length < s.length && s.includes(t))).length;
  const { units } = read(U, paid, new Set(T).size), m = measure(U, sw, units);
  say(`${label}: ${paid.size} solid assemblies pay, of ${S.length} solid; ${pool.size} assemblies (median ${med} members; ${holes} with holes); ${S.length} solid: words ${k.word.length}, runs ${k.run.length}, fragments ${k.frag.length}; ${nested} contain another · unseen: words whole ${pct(m.whole)}, cuts at a gap ${pct(m.precision)}, coverage ${pct(m.coverage)}`);
  say(`    longest solid: ${S.sort((a, b) => b.length - a.length).slice(0, 14).join(' ')}`);
  say(`    words: ${k.word.sort((a, b) => b.length - a.length).slice(0, 24).join(' ')}`);
}
say(`C209 · ${BOOK} · learnt ledger ${N} letters, no spaces · ${PER} new random assemblies per phase`);
for (let cap = 2; cap <= 7; cap++) {
  for (const a of pool.values()) grow(a, cap);
  for (let i = 0; i < Number(PER); i++) { const a = seedOne(cap); if (a) { const k = keyOf(a); if (!pool.has(k)) pool.set(k, a); } }
  // assemblies that grew onto the same pattern are one
  const merged = new Map(); for (const a of pool.values()) { const k = keyOf(a); if (!merged.has(k)) merged.set(k, a); } pool = merged;
  paid = paying(solidOf()); for (const [k, a] of pool) { const t = keyOf(a); if (!t.includes('·') && t.length >= 2 && !paid.has(t)) pool.delete(k); }
  report(`phase ${cap - 1}, at most ${cap} members`);
}
// ── part 2: assemblies from assemblies ──
const fixed = solidOf(); const fid = new Map(fixed.map((t, i) => [t, i]));
const starts = fixed.map((t) => { const s = new Set(); for (let i = T.indexOf(t); i >= 0; i = T.indexOf(t, i + 1)) s.add(i); return s; });
const at = new Map(); fixed.forEach((t, id) => { for (const i of starts[id]) { if (!at.has(i)) at.set(i, []); at.get(i).push(id); } });
const endAt = new Map(); fixed.forEach((t, id) => { for (const i of starts[id]) { const e = i + t.length; if (!endAt.has(e)) endAt.set(e, []); endAt.get(e).push(id); } });
// a derived member: [offset from the assembly's own place, fixed id]
const occursAt = (p, [o, id]) => starts[id].has(p + o);
function dplaces(ms, own) { let base = ms[0]; for (const m of ms) if (starts[m[1]].size < starts[base[1]].size) base = m; const out = []; for (const s of starts[base[1]]) { const p = s - base[0]; if (p === own) continue; if (ms.every((m) => occursAt(p, m))) out.push(p); } return out; }
const render = (ms) => ms.slice().sort((a, b) => a[0] - b[0]).map(([o, id], j, arr) => (j && o > arr[j - 1][0] + fixed[arr[j - 1][1]].length ? ' … ' : j ? ' | ' : '') + fixed[id]).join('');
const derived = new Map(); let dissolved = 0;
seed = 4242;
for (let d = 0; d < Number(DER); d++) {
  const own = Math.floor(rnd() * (N - 30)), near = []; for (let i = own; i < own + 24; i++) for (const id of at.get(i) || []) near.push([i - own, id]);
  if (near.length < 2) { dissolved++; continue; }
  const size = 2 + Math.floor(rnd() * 2), pick = new Set(); while (pick.size < Math.min(size, near.length)) pick.add(Math.floor(rnd() * near.length));
  let ms = [...pick].map((j) => near[j]), partners = dplaces(ms, own);
  while (!partners.length && ms.length >= 2) {
    let best = -1, bp = -1; for (const [o0, id0] of ms) for (const s of starts[id0]) { const p = s - o0; if (p === own) continue; const n = ms.filter((m) => occursAt(p, m)).length; if (n > best) { best = n; bp = p; } }
    ms = ms.filter((m) => occursAt(bp, m)); if (ms.length < 2) break; partners = dplaces(ms, own);
  }
  if (ms.length < 2 || !partners.length) { dissolved++; continue; }
  // bonding: a fixed assembly that sits right against the edge, at the own place and at every partner place
  for (let g = 0; g < 7 && ms.length < 7; g++) {
    const hiEnd = Math.max(...ms.map(([o, id]) => o + fixed[id].length)), loStart = Math.min(...ms.map(([o]) => o)); let added = false;
    for (const id of at.get(own + hiEnd) || []) { const m = [hiEnd, id]; if (partners.every((p) => occursAt(p, m)) && !ms.some((x) => x[0] === m[0] && x[1] === id)) { ms.push(m); added = true; break; } }
    for (const id of endAt.get(own + loStart) || []) { const m = [loStart - fixed[id].length, id]; if (partners.every((p) => occursAt(p, m)) && !ms.some((x) => x[0] === m[0] && x[1] === id)) { ms.push(m); added = true; break; } }
    if (!added) break; partners = dplaces(ms, own);
  }
  const k = render(ms); if (!derived.has(k)) derived.set(k, { ms, partners: partners.length + 1 });
}
const D = [...derived.keys()];
const flat = []; for (const { ms } of derived.values()) { const s = ms.slice().sort((a, b) => a[0] - b[0]); let ok = true, txt = ''; for (let j = 0; j < s.length; j++) { if (j && s[j][0] !== s[j - 1][0] + fixed[s[j - 1][1]].length) { ok = false; break; } txt += fixed[s[j][1]]; } if (ok && s.length >= 2) flat.push(txt); }
const before = paid.size; paid = paying([...new Set([...fixed, ...flat])]);
const fromDerived = [...paid.keys()].filter((t) => !fid.has(t));
{ const { units } = read(U, paid, new Set(T).size), m = measure(U, sw, units); const pk = { word: 0, run: 0, frag: 0 }; for (const t of paid.keys()) pk[kind(t)]++;
  say(`\nwith the derived assemblies (${flat.length} contiguous ones joined the competition): ${paid.size} pay (${fromDerived.length} of them derived; before ${before}); words ${pk.word}, runs ${pk.run}, fragments ${pk.frag} · unseen: words whole ${pct(m.whole)}, cuts at a gap ${pct(m.precision)}, coverage ${pct(m.coverage)}`);
  say(`    derived ones that pay: ${fromDerived.sort((a, b) => paid.get(b) - paid.get(a)).slice(0, 40).join(' ')}`); }
const allWords = (k) => k.split(/ \| | … /).every((t) => W.has(t));
const contiguous = D.filter((k) => !k.includes('…'));
say(`\nassemblies from assemblies: ${DER} seeded from ${fixed.length} fixed assemblies; ${dissolved} melted away; ${D.length} different derived assemblies; ${contiguous.length} with no gap between members; ${D.filter(allWords).length} made only of members that are words`);
say(`  largest: ${D.sort((a, b) => b.split(/ \| | … /).length - a.split(/ \| | … /).length).slice(0, 20).join('   ·   ')}`);
say(`  made of words: ${D.filter(allWords).slice(0, 20).join('   ·   ')}`);

// C212 · The next level in phases. Level 1: C211 with growth up to 6 letters (inside the owner's 2 to 7). Level 2: the
// same process over level 1's reading of the ledger: random seeds over pieces, melted, lined up at every place on the page,
// grown in phases of 2 to 7 pieces, both edges, kept by the one currency. What level 1 left unexplained (loose letters) is
// a gap level 2 cannot build across (C205). Arm A: over pieces exactly. Arm B: over kinds (C205's slot kinds). Judged as
// C205: where level 2 cuts the unseen tenth, inside noun phrases against at punctuation (tags: scoring only).
// node run.js <gutenberg folder> <book> <tags json>
'use strict';
const fs = require('fs'), path = require('path');
const [DIR, BOOK, TAGS] = process.argv.slice(2);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
// ── C211 as one function over any string of one-character symbols; GAP symbols are never inside a piece ──
function anneal(T, { phases, per = 600, gap = null, seed: s0 = 7 }) {
  let seed = s0; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const N = T.length, memo = new Map();
  const occ = (s) => { let o = memo.get(s); if (o) return o; o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); if (memo.size < 300000) memo.set(s, o); return o; };
  const fans = (q, side) => { const g = new Map(); for (const i of occ(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
  const ok = (q) => !gap || !q.includes(gap);
  function propose(cue, limit) {
    const o = occ(cue), out = new Set(); if (o.length < 2 || !ok(cue)) return out;
    const grow = (positions, dir, prefix) => {
      if (prefix.length >= limit) { out.add(prefix); return; }
      const groups = new Map();
      for (const p of positions) { const q = dir > 0 ? p + prefix.length : p - 1 - (prefix.length - cue.length); if (q < 0 || q >= N) continue; const c = T[q]; if (c === gap) continue; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
      const big = [...groups].filter(([, g]) => g.length >= 2);
      if (big.length === 1 && big[0][1].length === positions.length) { const c = big[0][0]; grow(positions, dir, dir > 0 ? prefix + c : c + prefix); return; }
      out.add(prefix);
      for (const [c, g] of big) grow(g, dir, dir > 0 ? prefix + c : c + prefix);
    };
    grow(o, 1, cue); grow(o, -1, cue);
    const closed = new Set(); for (const q of out) if (q.length >= 2 && ok(q) && fans(q, 1) && fans(q, -1)) closed.add(q);
    if (cue.length >= 2 && fans(cue, 1) && fans(cue, -1)) closed.add(cue);
    return closed;
  }
  function seedStretch(limit) {
    const span = 2 * limit + 2, own = Math.floor(rnd() * Math.max(1, N - span)), size = 2 + Math.floor(rnd() * (limit - 1)), offs = new Set(); while (offs.size < size) offs.add(Math.floor(rnd() * span));
    let members = [...offs].sort((x, y) => x - y).map((o) => [o, T[own + o]]).filter(([, c]) => c !== undefined && c !== gap);
    const matchesAt = (p) => members.filter(([o, c]) => p + o >= 0 && p + o < N && T[p + o] === c);
    for (let guard = 0; guard < 12 && members.length >= 2; guard++) {
      let best = -1, bp = -1; for (const [o0, c0] of members) for (const i of occ(c0)) { const p = i - o0; if (p === own) continue; const n = matchesAt(p).length; if (n > best) { best = n; bp = p; } }
      const keep = matchesAt(bp); if (keep.length === members.length) break; members = keep;
    }
    if (members.length < 2) return null;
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
  let paid = new Map(); const trace = [];
  for (const limit of phases) {
    const cands = new Set(paid.keys());
    for (const t of paid.keys()) for (const p of propose(t, limit)) cands.add(p);
    for (let i = 0; i < per; i++) { const s = seedStretch(Math.min(limit, 7)); if (s) for (const p of propose(s.slice(0, limit), limit)) cands.add(p); }
    paid = paying([...cands]); trace.push([limit, cands.size, paid.size]);
  }
  return { paid, trace };
}
function readWith(T, held, alphabet) {
  const UNIT = Math.log2(alphabet), total = [...held.values()].reduce((a, b) => a + b, 0) || 1, price = new Map([...held].map(([k, v]) => [k, Math.log2(total / v)]));
  const byLast = new Map(); for (const k of held.keys()) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
  const N = T.length, best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
  for (let i = 1; i <= N; i++) { best[i] = best[i - 1] + UNIT; for (const k of byLast.get(T[i - 1]) || []) { const L = k.length; if (L > i || !T.startsWith(k, i - L)) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } } }
  const u = []; for (let i = N; i > 0;) { const k = via[i]; if (k) { u.push(k); i -= k.length; } else { u.push(T[i - 1]); i--; } } return u.reverse();
}
// ── the book ──
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const { tags, punct } = JSON.parse(fs.readFileSync(TAGS, 'utf8'));
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), TL = lw.join(''), TU = sw.join('');
const L1 = anneal(TL, { phases: [2, 3, 4, 5, 6] });
const tokL = readWith(TL, L1.paid, new Set(TL).size), tokU = readWith(TU, L1.paid, new Set(TL).size);
say(`C212 · ${BOOK} · level 1 (C211, growth up to 6 letters): ${L1.paid.size} pieces; the learnt ledger reads as ${tokL.length} tokens, ${pct(tokL.filter((t) => t.length === 1).length / tokL.length)} of them loose letters`);
const GAP = '~';
const collapse = (toks) => { const out = [], lens = []; for (const t of toks) { if (t.length === 1) { if (out.length && out[out.length - 1] === GAP) lens[lens.length - 1] += 1; else { out.push(GAP); lens.push(1); } } else { out.push(t); lens.push(t.length); } } return { out, lens }; };
const cL = collapse(tokL), cU = collapse(tokU), TK = cL.out, TKU = cU.out;
// kinds (C205): tokens that fill the same slots beside the same neighbours; gaps are not neighbours
const count = new Map(); for (const t of TK) if (t !== GAP) count.set(t, (count.get(t) || 0) + 1);
const types = [...count].filter(([, v]) => v >= 10).sort((a, b) => b[1] - a[1]).map(([k]) => k), idx = new Map(types.map((t, i) => [t, i]));
const fr = types.map(() => new Map());
for (let i = 0; i < TK.length; i++) { const j = idx.get(TK[i]); if (j === undefined) continue; if (i > 0 && TK[i - 1] !== GAP) { const k = 'L' + TK[i - 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } if (i + 1 < TK.length && TK[i + 1] !== GAP) { const k = 'R' + TK[i + 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } }
const norm = fr.map((f) => Math.sqrt([...f.values()].reduce((a, b) => a + b * b, 0))), n = types.length, S = Array.from({ length: n }, () => new Float64Array(n));
for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { let d = 0; const [x, y] = fr[a].size < fr[b].size ? [fr[a], fr[b]] : [fr[b], fr[a]]; for (const [k, v] of x) { const w = y.get(k); if (w) d += v * w; } S[a][b] = S[b][a] = d / (norm[a] * norm[b]); }
const size = new Array(n).fill(1), alive = new Array(n).fill(true), members = types.map((t) => [t]);
for (;;) { let best = -1, ba = -1, bb = -1; for (let a = 0; a < n; a++) if (alive[a]) for (let b = a + 1; b < n; b++) if (alive[b] && S[a][b] > best) { best = S[a][b]; ba = a; bb = b; } if (best < 0.3) break; for (let k = 0; k < n; k++) if (alive[k] && k !== ba && k !== bb) S[ba][k] = S[k][ba] = (size[ba] * S[ba][k] + size[bb] * S[bb][k]) / (size[ba] + size[bb]); size[ba] += size[bb]; alive[bb] = false; members[ba].push(...members[bb]); }
const kinds = members.filter((_, i) => alive[i] && members[i].length > 1).sort((a, b) => b.reduce((s, t) => s + count.get(t), 0) - a.reduce((s, t) => s + count.get(t), 0));
const kindOf = new Map(); kinds.forEach((ms, i) => ms.forEach((t) => kindOf.set(t, 'K' + i)));
say(`kinds: ${kinds.length}; the largest: ${kinds.slice(0, 6).map((k) => `{${k.slice(0, 6).join(' ')}${k.length > 6 ? ' …' : ''}}`).join(' ')}`);
// gap types on the unseen tenth (scoring only)
const gapInfo = []; { let a = 0; const ends = new Map(); sw.forEach((w, i) => { a += w.length; ends.set(a, i); }); let at = 0; for (let k = 0; k + 1 < TKU.length; k++) { at += cU.lens[k]; const i = ends.get(at); if (i === undefined || i + 1 >= sw.length) { gapInfo.push(null); continue; } const tl = tags[cutW + i], tr = tags[cutW + i + 1]; gapInfo.push({ np: (tl === 'DET' && (tr === 'NOUN' || tr === 'ADJ')) || (tl === 'ADJ' && tr === 'NOUN'), punct: punct[cutW + i] }); } }
for (const [arm, map] of [['A · over pieces exactly', (t) => t], ['B · over kinds', (t) => kindOf.get(t) || t]]) {
  const ids = new Map([[GAP, GAP]]), code = (s) => { if (!ids.has(s)) ids.set(s, String.fromCharCode(0x4e00 + ids.size)); return ids.get(s); };
  const SL = TK.map((t) => (t === GAP ? GAP : code(map(t)))).join(''), SU = TKU.map((t) => (t === GAP ? GAP : code(map(t)))).join(''), dec = new Map([...ids].map(([s, c]) => [c, s]));
  const t0 = Date.now(), L2 = anneal(SL, { phases: [2, 3, 4, 5, 6, 7], gap: GAP, per: 600 });
  const unitsU = readWith(SU, L2.paid, ids.size), cutAfter = new Set(); { let k = 0; for (const u of unitsU) { k += u.length; cutAfter.add(k); } }
  let all = 0, cut = 0, np = 0, cnp = 0, pu = 0, cpu = 0; gapInfo.forEach((g, k) => { if (!g) return; const c = cutAfter.has(k + 1); all++; if (c) cut++; if (g.np) { np++; if (c) cnp++; } if (g.punct) { pu++; if (c) cpu++; } });
  const show = (p) => [...p].map((c) => { const s = dec.get(c); return s && s.startsWith('K') && kinds[+s.slice(1)] ? `{${kinds[+s.slice(1)].slice(0, 3).join('/')}}` : s; }).join(' + ');
  say(`\n${arm}: phases ${L2.trace.map(([l, c, p]) => `${l}:${p}`).join(' ')} (largest : pieces that pay); ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  say(`  unseen tenth: level 2 cuts ${pct(cut / all)} of word gaps · inside a noun phrase ${pct(cnp / np)} (${np}) · at punctuation ${pct(cpu / pu)} (${pu})`);
  say(`  most used level-2 pieces: ${[...L2.paid].sort((a, b) => b[1] - a[1]).slice(0, 18).map(([p, u]) => `${show(p)} (${u})`).join(' · ')}`);
  let a = 0; const s = []; for (const u of unitsU) { const toks = [...u].map((c) => (c === GAP ? '~' : '?')); s.push(u.length > 1 ? `[${u.length}]` : '.'); a += 1; if (a > 60) break; }
}

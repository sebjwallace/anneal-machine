// C205 · The next level up. Level 1: C204 with both edges, on letters. Level 2: the same comparison over tokens (the
// level-1 reading of the ledger), with agreement judged on KINDS: tokens that fill the same slots beside the same
// neighbours bind into a kind (C196's fringe overlap, average linkage, similarity at least 0.3; units seen at least 10
// times). Arm A: level 2 over raw tokens. Arm B: level 2 over kinds. Scoring only: parts of speech and punctuation.
// node run.js <gutenberg folder> <book> <tags json>
'use strict';
const fs = require('fs'), path = require('path');
const [DIR, BOOK, TAGS] = process.argv.slice(2);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
// ── C204's comparison and keeping, as one function over any string of one-character symbols ──
function level(T, { cues: MAXCUES = 1000, depth: DEPTH = 16, batch: BATCH = 20, gap: GAPC = null } = {}) {
  const N = T.length, UNIT = Math.log2(new Set(T).size), memo = new Map();
  const occ = (s) => { let o = memo.get(s); if (o) return o; o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); if (memo.size < 200000) memo.set(s, o); return o; };
  const fans = (q, side) => { const g = new Map(); for (const i of occ(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
  function propose(cue) {
    const o = occ(cue), out = new Set(); if (o.length < 2) return out;
    const grow = (positions, dir, prefix, depth) => {
      if (depth >= DEPTH) { out.add(prefix); return; }
      const groups = new Map();
      for (const p of positions) { const q = dir > 0 ? p + prefix.length : p - 1 - (prefix.length - cue.length); if (q < 0 || q >= N) continue; const c = T[q]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
      const big = [...groups].filter(([, g]) => g.length >= 2);
      if (big.length === 1 && big[0][1].length === positions.length) { const c = big[0][0]; grow(positions, dir, dir > 0 ? prefix + c : c + prefix, depth + 1); return; }
      if (prefix.length > cue.length) out.add(prefix);
      for (const [c, g] of big) grow(g, dir, dir > 0 ? prefix + c : c + prefix, depth + 1);
    };
    grow(o, 1, cue, 0); grow(o, -1, cue, 0);
    const closed = new Set(); for (const q of out) if ((!GAPC || !q.includes(GAPC)) && fans(q, 1) && fans(q, -1)) closed.add(q);
    if (cue.length > 1 && fans(cue, 1) && fans(cue, -1)) closed.add(cue);
    return closed;
  }
  let held = new Map(); const rejected = new Set();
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
      held = next; if (!dropped) return;
    }
  }
  const processed = new Set(); let queue = [...new Set(T)].filter((c) => c !== GAPC).sort((a, b) => occ(b).length - occ(a).length), cues = 0;
  while (cues < MAXCUES && queue.length) {
    const b = queue.splice(0, BATCH);
    for (const c of b) { processed.add(c); cues++; for (const p of propose(c)) if (!rejected.has(p) && !held.has(p)) held.set(p, Math.max(1, occ(p).length)); }
    settle();
    queue = [...held].filter(([k]) => !processed.has(k)).sort((x, y) => y[1] - x[1]).map(([k]) => k);
  }
  return { held, cues, rejected: rejected.size, UNIT };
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
const { tags, punct } = JSON.parse(fs.readFileSync(TAGS, 'utf8'));   // SCORING ONLY
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), TL = lw.join(''), TU = sw.join('');
const t0 = Date.now();
const L1 = level(TL);
const tokL = readWith(TL, L1.held, new Set(TL).size), tokU = readWith(TU, L1.held, new Set(TL).size);
// what level 1 could not explain (loose letters) is heat, not a unit: each run of loose letters becomes one gap token
// that level 2 cannot build across, and kinds form only from level-1 pieces (fixed after the first run, disclosed)
const GAP = '~';
const collapse = (toks) => { const out = [], lens = []; for (const t of toks) { if (t.length === 1) { if (out.length && out[out.length - 1] === GAP) lens[lens.length - 1] += 1; else { out.push(GAP); lens.push(1); } } else { out.push(t); lens.push(t.length); } } return { out, lens }; };
const cL = collapse(tokL), cU = collapse(tokU);
say(`  loose letters: ${pct(tokL.filter((t) => t.length === 1).length / tokL.length)} of level-1 tokens in the learnt ledger, ${pct(tokU.filter((t) => t.length === 1).reduce((a) => a + 1, 0) / TU.length)} of unseen letters`);
say(`C205 · ${BOOK} · level 1 (C204, both edges): ${L1.held.size} pieces, ${L1.cues} cues, ${((Date.now() - t0) / 1000).toFixed(0)} s; the learnt ledger reads as ${tokL.length} tokens`);
// ── kinds from slots ──
const TK = cL.out, TKU = cU.out;
const count = new Map(); for (const t of TK) if (t !== GAP) count.set(t, (count.get(t) || 0) + 1);
const types = [...count].filter(([, v]) => v >= 10).sort((a, b) => b[1] - a[1]).map(([k]) => k), idx = new Map(types.map((t, i) => [t, i]));
const fr = types.map(() => new Map());
for (let i = 0; i < TK.length; i++) { const j = idx.get(TK[i]); if (j === undefined) continue; if (i > 0 && TK[i - 1] !== GAP) { const k = 'L' + TK[i - 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } if (i + 1 < TK.length && TK[i + 1] !== GAP) { const k = 'R' + TK[i + 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } } // gaps are not neighbours (fixed after the second run)
const norm = fr.map((f) => Math.sqrt([...f.values()].reduce((a, b) => a + b * b, 0))), n = types.length, S = Array.from({ length: n }, () => new Float64Array(n));
for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { let d = 0; const [x, y] = fr[a].size < fr[b].size ? [fr[a], fr[b]] : [fr[b], fr[a]]; for (const [k, v] of x) { const w = y.get(k); if (w) d += v * w; } S[a][b] = S[b][a] = d / (norm[a] * norm[b]); }
const size = new Array(n).fill(1), alive = new Array(n).fill(true), members = types.map((t) => [t]);
for (;;) { let best = -1, ba = -1, bb = -1; for (let a = 0; a < n; a++) if (alive[a]) for (let b = a + 1; b < n; b++) if (alive[b] && S[a][b] > best) { best = S[a][b]; ba = a; bb = b; } if (best < 0.3) break; for (let k = 0; k < n; k++) if (alive[k] && k !== ba && k !== bb) S[ba][k] = S[k][ba] = (size[ba] * S[ba][k] + size[bb] * S[bb][k]) / (size[ba] + size[bb]); size[ba] += size[bb]; alive[bb] = false; members[ba].push(...members[bb]); }
const kinds = members.filter((_, i) => alive[i] && members[i].length > 1).sort((a, b) => b.reduce((s, t) => s + count.get(t), 0) - a.reduce((s, t) => s + count.get(t), 0));
const kindOf = new Map(); kinds.forEach((ms, i) => ms.forEach((t) => kindOf.set(t, 'K' + i)));
// scoring kinds by part of speech
const wordAt = (ws, tg) => { const m = new Map(); let a = 0; ws.forEach((w, i) => { m.set(a, [w, tg[i]]); a += w.length; }); return m; };
const stL = wordAt(lw, tags.slice(0, cutW)); const posL = []; { let a = 0; TK.forEach((t, q) => { const w = stL.get(a); posL.push(t !== GAP && w && w[0] === t ? w[1] : null); a += cL.lens[q]; }); }
const tagT = new Map(); TK.forEach((t, i) => { if (!posL[i]) return; if (!tagT.has(t)) tagT.set(t, new Map()); const m = tagT.get(t); m.set(posL[i], (m.get(posL[i]) || 0) + 1); });
let pure = 0, scored = 0; const kindTag = kinds.map((ms) => { const tt = new Map(); for (const t of ms) for (const [p, v] of tagT.get(t) || []) tt.set(p, (tt.get(p) || 0) + v); const tot = [...tt.values()].reduce((a, b) => a + b, 0), top = [...tt].sort((a, b) => b[1] - a[1])[0]; if (tot) { pure += top[1]; scored += tot; } return top ? `${top[0]} ${pct(top[1] / tot)}` : '-'; });
say(`kinds: ${kinds.length}, from ${kinds.reduce((a, k) => a + k.length, 0)} of ${types.length} frequent tokens; purity by part of speech ${pct(pure / scored)} (scoring only)`);
kinds.slice(0, 12).forEach((ms, i) => say(`  K${i} (${kindTag[i]}): ${ms.slice(0, 14).join(' ')}${ms.length > 14 ? ` … ${ms.length}` : ''}`));
// ── level 2: both arms ──
const gap = []; { let a = 0; const ends = new Map(); sw.forEach((w, i) => { a += w.length; ends.set(a, i); }); let at = 0; for (let k = 0; k + 1 < TKU.length; k++) { at += cU.lens[k]; const i = ends.get(at); if (i === undefined || i + 1 >= sw.length) { gap.push(null); continue; } const tl = tags[cutW + i], tr = tags[cutW + i + 1]; gap.push({ np: (tl === 'DET' && (tr === 'NOUN' || tr === 'ADJ')) || (tl === 'ADJ' && tr === 'NOUN'), punct: punct[cutW + i] }); } }
for (const [arm, map] of [['A · over raw tokens', (t) => t], ['B · over kinds', (t) => kindOf.get(t) || t]]) {
  const symL = TK.map((t) => (t === GAP ? GAP : map(t))), symU = TKU.map((t) => (t === GAP ? GAP : map(t))), ids = new Map([[GAP, GAP]]), code = (s) => { if (!ids.has(s)) ids.set(s, String.fromCharCode(0x4e00 + ids.size)); return ids.get(s); };
  const SL = symL.map(code).join(''), SU = symU.map(code).join(''), dec = new Map([...ids].map(([s, c]) => [c, s]));
  const t1 = Date.now(), L2 = level(SL, { cues: 1000, depth: 8, gap: GAP });
  const unitsU = readWith(SU, L2.held, ids.size), cutAfter = new Set(); { let k = 0; for (const u of unitsU) { k += u.length; cutAfter.add(k); } }
  let all = 0, cut = 0, np = 0, cnp = 0, pu = 0, cpu = 0; gap.forEach((g, k) => { if (!g) return; const c = cutAfter.has(k + 1); all++; if (c) cut++; if (g.np) { np++; if (c) cnp++; } if (g.punct) { pu++; if (c) cpu++; } });
  say(`\n${arm}: ${L2.held.size} level-2 pieces held, ${L2.rejected} discarded, ${((Date.now() - t1) / 1000).toFixed(0)} s`);
  say(`  unseen tenth: level 2 cuts ${pct(cut / all)} of word gaps · inside a noun phrase ${pct(cnp / np)} (${np}) · at punctuation ${pct(cpu / pu)} (${pu})`);
  const show = (p) => [...p].map((c) => { const s = dec.get(c); return s.startsWith('K') && kinds[+s.slice(1)] ? `{${kinds[+s.slice(1)].slice(0, 3).join('/')}}` : s; }).join(' + ');
  say(`  most used level-2 pieces: ${[...L2.held].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([p, u]) => `${show(p)} (${u})`).join(' · ')}`);
  let a = 0; const s = []; for (const u of unitsU) { s.push([...u].map((c) => tokU.length && dec.get(c)).join(' ')); a += u.length; if (a > 40) break; }
}

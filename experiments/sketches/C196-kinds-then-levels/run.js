// C196 · run.js. node run.js <gutenberg folder> <book> <tags json> ; env SIM=0.3
'use strict';
const fs = require('fs'), path = require('path');
const { learn, bondsOf, edges, cut } = require('../C195-strength-on-every-association/bonds.js');
const { read } = require('../C194-weaving/weave.js');
const [DIR, BOOK, TAGS] = process.argv.slice(2), SIM = Number(process.env.SIM || 0.3), MINOCC = 10, R2 = 2;
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const { tags, punct } = JSON.parse(fs.readFileSync(TAGS, 'utf8'));   // SCORING ONLY
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW);
const learnT = lw.join(''), unseen = sw.join('');
say(`C196 · ${BOOK} · level 1 as C195; kinds by fringe overlap (average linkage, similarity at least ${SIM}); level 2 reach ${R2}`);

// ── level 1 (C195) ──
const m1 = learn(learnT, 3);
const occ = new Map(); for (const u of cut(learnT, edges(learnT, bondsOf(learnT, m1)))) occ.set(u, (occ.get(u) || 0) + 1);
const cores = new Map([...occ].filter(([k, v]) => v >= 2 && k.length >= 2));
const A = new Set(learnT).size;
const tokL = read(learnT, cores, A).units, tokU = read(unseen, cores, A).units;

// ── kinds: fringes, overlap, average linkage ──
const count = new Map(); for (const t of tokL) count.set(t, (count.get(t) || 0) + 1);
const types = [...count].filter(([, v]) => v >= MINOCC).sort((a, b) => b[1] - a[1]).map(([k]) => k);
const idx = new Map(types.map((t, i) => [t, i]));
const fr = types.map(() => new Map());
for (let i = 0; i < tokL.length; i++) { const j = idx.get(tokL[i]); if (j === undefined) continue; if (i > 0) { const k = 'L' + tokL[i - 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } if (i + 1 < tokL.length) { const k = 'R' + tokL[i + 1]; fr[j].set(k, (fr[j].get(k) || 0) + 1); } }
const norm = fr.map((f) => Math.sqrt([...f.values()].reduce((a, b) => a + b * b, 0)));
const n = types.length, S = Array.from({ length: n }, () => new Float64Array(n));
for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { let d = 0; const [x, y] = fr[a].size < fr[b].size ? [fr[a], fr[b]] : [fr[b], fr[a]]; for (const [k, v] of x) { const w = y.get(k); if (w) d += v * w; } S[a][b] = S[b][a] = d / (norm[a] * norm[b]); }
const size = new Array(n).fill(1), alive = new Array(n).fill(true), members = types.map((t) => [t]);
for (;;) {
  let best = -1, ba = -1, bb = -1;
  for (let a = 0; a < n; a++) if (alive[a]) for (let b = a + 1; b < n; b++) if (alive[b] && S[a][b] > best) { best = S[a][b]; ba = a; bb = b; }
  if (best < SIM) break;
  for (let k = 0; k < n; k++) if (alive[k] && k !== ba && k !== bb) S[ba][k] = S[k][ba] = (size[ba] * S[ba][k] + size[bb] * S[bb][k]) / (size[ba] + size[bb]);
  size[ba] += size[bb]; alive[bb] = false; members[ba].push(...members[bb]);
}
const kinds = members.filter((_, i) => alive[i] && members[i].length > 1);
const kindOf = new Map(); kinds.forEach((ms, i) => ms.forEach((t) => kindOf.set(t, `K${i}`)));

// scoring: the part of speech of a unit occurrence when it is exactly one word
const wordAt = (ws, tg) => { const m = new Map(); let a = 0; ws.forEach((w, i) => { m.set(a, [w, tg[i], i]); a += w.length; }); return m; };
const startsL = wordAt(lw, tags.slice(0, cutW)), startsU = wordAt(sw, tags.slice(cutW));
const posOf = (toks, starts) => { const out = []; let a = 0; for (const t of toks) { const w = starts.get(a); out.push(w && w[0] === t ? w[1] : null); a += t.length; } return out; };
const posL = posOf(tokL, startsL);
const tagTally = new Map(); tokL.forEach((t, i) => { if (!posL[i]) return; if (!tagTally.has(t)) tagTally.set(t, new Map()); const m = tagTally.get(t); m.set(posL[i], (m.get(posL[i]) || 0) + 1); });
let pure = 0, scored = 0;
const describe = [];
kinds.forEach((ms, i) => { const tt = new Map(); for (const t of ms) for (const [p, v] of tagTally.get(t) || []) tt.set(p, (tt.get(p) || 0) + v); const tot = [...tt.values()].reduce((a, b) => a + b, 0), top = [...tt].sort((a, b) => b[1] - a[1])[0]; if (tot) { pure += top[1]; scored += tot; } describe.push({ i, n: ms.reduce((a, t) => a + count.get(t), 0), tag: top ? top[0] : '-', purity: tot ? top[1] / tot : 0, ms }); });
say(`level 1: ${cores.size} cores; ${types.length} units occur at least ${MINOCC} times; ${kinds.length} kinds formed from ${kinds.reduce((a, k) => a + k.length, 0)} of them`);
say(`kinds' purity by part of speech (scoring only), over occurrences that are whole words: ${pct(pure / scored)}`);
for (const d of describe.sort((a, b) => b.n - a.n).slice(0, 18)) say(`  K${d.i} (${d.n} uses; mostly ${d.tag} ${pct(d.purity)}): ${d.ms.slice(0, 16).join(' ')}${d.ms.length > 16 ? ` … ${d.ms.length} members` : ''}`);

// ── level 2, both arms ──
function level2(symL, symU) {
  const ids = new Map(), code = (s) => { if (!ids.has(s)) ids.set(s, String.fromCharCode(0x4e00 + ids.size)); return ids.get(s); };
  const TL = symL.map(code).join(''), TU = symU.map(code).join('');
  const m = learn(TL, R2), eL = edges(TL, bondsOf(TL, m)), eU = edges(TU, bondsOf(TU, m));
  const stretches = cut(TL, eL), dec = new Map([...ids].map(([s, c]) => [c, s]));
  const rec = new Map(); for (const s of stretches) rec.set(s, (rec.get(s) || 0) + 1);
  return { eU: new Set(eU), rec, dec };
}
// gap types in the unseen tenth, at token gaps that are word gaps
const gapInfo = []; { let a = 0; const ends = new Map(); sw.forEach((w, i) => { a += w.length; ends.set(a, i); }); let at = 0; for (let k = 0; k + 1 < tokU.length; k++) { at += tokU[k].length; const i = ends.get(at); if (i === undefined || i + 1 >= sw.length) { gapInfo.push(null); continue; } const tl = tags[cutW + i], tr = tags[cutW + i + 1]; gapInfo.push({ np: (tl === 'DET' && (tr === 'NOUN' || tr === 'ADJ')) || (tl === 'ADJ' && tr === 'NOUN'), punct: punct[cutW + i] }); } }
for (const [arm, symL, symU] of [['A, plain recursion over units', tokL, tokU], ['B, over kinds', tokL.map((t) => kindOf.get(t) || t), tokU.map((t) => kindOf.get(t) || t)]]) {
  const r = level2(symL, symU);
  let all = 0, cutAll = 0, np = 0, cutNp = 0, pu = 0, cutPu = 0;
  gapInfo.forEach((g, k) => { if (!g) return; const c = r.eU.has(k + 1); all++; if (c) cutAll++; if (g.np) { np++; if (c) cutNp++; } if (g.punct) { pu++; if (c) cutPu++; } });
  say(`\narm ${arm}:`);
  say(`  unseen tenth: cuts ${pct(cutAll / all)} of all word gaps · inside a noun phrase ${pct(cutNp / np)} (${np} gaps) · at punctuation ${pct(cutPu / pu)} (${pu} gaps)`);
  const rows = [...r.rec].filter(([s, v]) => v >= 2 && s.length >= 2).sort((a, b) => b[1] - a[1]);
  say(`  level-2 cores (stretches of at least two recurring at least twice): ${rows.length}; mean length ${(rows.reduce((a, [s]) => a + s.length, 0) / Math.max(1, rows.length)).toFixed(1)}`);
  const show = (s) => [...s].map((c) => { const x = r.dec.get(c); return x.startsWith('K') ? `${x}{${kinds[Number(x.slice(1))].slice(0, 3).join('/')}}` : x; }).join(' + ');
  for (const [s, v] of rows.slice(0, 14)) say(`    ${show(s)}  (${v})`);
  let a = 0; const out = []; const u = tokU; const syms = symU; for (let k = 0; k < u.length && a < 260; k++) { out.push((r.eU.has(k) && k ? ' | ' : ' ') + u[k]); a += u[k].length; } say(`  reads:${out.join('')}`);
}

// C215 · A local energy rule. ENERGY=global (book-wide price, as C214) | local (every piece costs one symbol to use). On top of C214:
// C214 · Heat loosens. C213's one continuous run (random seeds, the re-read page as material) plus loosening: after every
// batch, at 200 places, the held pieces either side of a hot run are let go there, the window is compared again in
// letters (cues from the hot letters lined up at every place, grown to both edges), and pieces covering the hot letters
// at this place become candidates for the energy rule. LOOSEN=none | unexplained | warm | random (control). See hypothesis.md.
// LOOSEN=... node run.js <gutenberg folder> <book> <tags json>
'use strict';
const fs = require('fs'), path = require('path');
const { read, measure } = require('../C194-weaving/weave.js');
const [DIR, BOOK, TAGS] = process.argv.slice(2);
const ENERGY = process.env.ENERGY || 'global', HEAT = 0, RUN = 'tokens', LOOSEN = process.env.LOOSEN || 'none', PLACES = 200, WARM = 0.5;
const PHASES = [2, 3, 4, 5, 6, 7, 7, 7, 7, 7], BATCHES = 3, PER_BATCH = 200;
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const words = fs.readFileSync(path.join(DIR, BOOK), 'latin1').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(' ').filter(Boolean);
const { tags, punct } = JSON.parse(fs.readFileSync(TAGS, 'utf8'));
const cutW = Math.floor(words.length * 0.9), lw = words.slice(0, cutW), sw = words.slice(cutW), T = lw.join(''), U = sw.join(''), N = T.length;
const ALPHA = new Set(T).size, UNIT = Math.log2(ALPHA);
const W = new Set(words.filter((w) => w.length > 1 || w === 'a' || w === 'i'));
const WC = new Map(); for (const w of words) WC.set(w, (WC.get(w) || 0) + 1);
const splitWords = (s) => { const best = [[0, []]]; for (let j = 1; j <= s.length; j++) { best[j] = null; for (let i = Math.max(0, j - 20); i < j; i++) { const w = s.slice(i, j); if (best[i] && W.has(w)) { const sc = best[i][0] + Math.log((WC.get(w) || 1) / words.length); if (!best[j] || sc > best[j][0]) best[j] = [sc, [...best[i][1], w]]; } } } return best[s.length] ? best[s.length][1] : null; }; // most common words (display fix)
const splitWordsOld = (s) => { const m = new Map(); const f = (i) => { if (i === s.length) return []; if (m.has(i)) return m.get(i); let r = null; for (let j = s.length; j > i && !r; j--) if (W.has(s.slice(i, j))) { const t = f(j); if (t) r = [s.slice(i, j), ...t]; } m.set(i, r); return r; }; return f(0); };
const isPhrase = (s) => !W.has(s) && !!splitWords(s);

// ── the letters (fixed) and the one currency over them ──
const lmemo = new Map(); const locc = (s) => { let o = lmemo.get(s); if (o) return o; o = []; for (let i = T.indexOf(s); i >= 0; i = T.indexOf(s, i + 1)) o.push(i); if (lmemo.size < 400000) lmemo.set(s, o); return o; };
function cheapest(held) { // the cheapest reading of the learnt page: tokens, and what each letter costs (heat)
  const keys = [...held.keys()], total = keys.reduce((a, k) => a + held.get(k), 0) || 1, price = new Map(keys.map((k) => [k, ENERGY === 'local' ? UNIT : Math.log2(total / held.get(k))]));
  const byLast = new Map(); for (const k of keys) { const l = k[k.length - 1]; if (!byLast.has(l)) byLast.set(l, []); byLast.get(l).push(k); }
  const best = new Float64Array(N + 1).fill(Infinity), via = new Array(N + 1).fill(null); best[0] = 0;
  for (let i = 1; i <= N; i++) { best[i] = best[i - 1] + UNIT; for (const k of byLast.get(T[i - 1]) || []) { const L = k.length; if (L > i || !T.startsWith(k, i - L)) continue; const c = best[i - L] + price.get(k); if (c < best[i]) { best[i] = c; via[i] = k; } } }
  const toks = [], heat = new Float64Array(N); for (let i = N; i > 0;) { const k = via[i]; if (k) { toks.push(k); const h = price.get(k) / k.length; for (let q = i - k.length; q < i; q++) heat[q] = h; i -= k.length; } else { toks.push(T[i - 1]); heat[i - 1] = UNIT; i--; } }
  return { toks: toks.reverse(), heat, price };
}
function paying(texts) {
  let held = new Map(texts.map((t) => [t, Math.max(1, locc(t).length)]));
  for (let round = 0; round < 8; round++) {
    const { toks, price } = cheapest(held), used = new Map(); for (const k of toks) if (held.has(k) && k.length > 1) used.set(k, (used.get(k) || 0) + 1);
    const next = new Map(); let dropped = 0; for (const k of held.keys()) { const u = used.get(k) || 0; if (u > 0 && u * (k.length * UNIT - price.get(k)) > k.length * UNIT) next.set(k, u); else dropped++; }
    held = next; if (!dropped) break;
  }
  return held;
}

// ── the material the seeds work on: letters (RUN=letters) or the re-read page (RUN=tokens) ──
let S, dec, letterToSym, symOf; // S: one character per symbol; dec: symbol char -> letters; letterToSym: letter position -> symbol index
function setMaterial(toks) {
  const ids = new Map(); dec = new Map(); symOf = (t) => { if (!ids.has(t)) { const c = String.fromCharCode(0x4e00 + ids.size); ids.set(t, c); dec.set(c, t); } return ids.get(t); };
  S = toks.map(symOf).join(''); letterToSym = new Int32Array(N); let a = 0; toks.forEach((t, j) => { for (let q = 0; q < t.length; q++) letterToSym[a + q] = j; a += t.length; });
  smemo.clear();
}
const smemo = new Map(); const occ = (s) => { let o = smemo.get(s); if (o) return o; o = []; for (let i = S.indexOf(s); i >= 0; i = S.indexOf(s, i + 1)) o.push(i); if (smemo.size < 300000) smemo.set(s, o); return o; };
const letters = (s) => [...s].map((c) => dec.get(c)).join('');
const fans = (q, side) => { const g = new Map(), M = S.length; for (const i of occ(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= M) continue; g.set(S[j], (g.get(S[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
function propose(cue, limit) { // C204/C211: line the cue up at every place, grow until the places split, keep both-edged stretches
  const o = occ(cue), out = new Set(), M = S.length; if (o.length < 2) return out;
  const grow = (positions, dir, prefix) => {
    if (prefix.length >= limit) { out.add(prefix); return; }
    const groups = new Map();
    for (const p of positions) { const q = dir > 0 ? p + prefix.length : p - 1 - (prefix.length - cue.length); if (q < 0 || q >= M) continue; const c = S[q]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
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
function seedStretch(limit, own) { // C206's random assembly around `own`, melted against its best partner; its largest solid stretch
  const M = S.length, span = 2 * limit + 2; own = Math.max(0, Math.min(own, M - span - 1));
  const size = 2 + Math.floor(rnd() * (limit - 1)), offs = new Set(); while (offs.size < size) offs.add(Math.floor(rnd() * span));
  let members = [...offs].sort((x, y) => x - y).map((o) => [o, S[own + o]]);
  const matchesAt = (p) => members.filter(([o, c]) => p + o >= 0 && p + o < M && S[p + o] === c);
  for (let guard = 0; guard < 12 && members.length >= 2; guard++) {
    let best = -1, bp = -1; for (const [o0, c0] of members) for (const i of occ(c0)) { const p = i - o0; if (p === own) continue; const n = matchesAt(p).length; if (n > best) { best = n; bp = p; } }
    const keep = matchesAt(bp); if (keep.length === members.length) break; members = keep;
  }
  if (members.length < 2) return null;
  let bestRun = [], run = [members[0]]; for (let j = 1; j < members.length; j++) { if (members[j][0] === members[j - 1][0] + 1) run.push(members[j]); else { if (run.length > bestRun.length) bestRun = run; run = [members[j]]; } } if (run.length > bestRun.length) bestRun = run;
  return bestRun.length >= 2 ? bestRun.map(([, c]) => c).join('') : null;
}
function home(heat) { // where a seed lands: anywhere (random) or drawn in proportion to heat
  if (!HEAT) return RUN === 'tokens' ? Math.floor(rnd() * S.length) : Math.floor(rnd() * N);
  const cum = home.cum; const x = rnd() * cum[N - 1]; let lo = 0, hi = N - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < x) lo = m + 1; else hi = m; }
  return RUN === 'tokens' ? letterToSym[lo] : lo;
}

// ── loosening: heat's second job ──
const lfans = (q, side) => { const g = new Map(); for (const i of locc(q)) { const j = side > 0 ? i + q.length : i - 1; if (j < 0 || j >= N) continue; g.set(T[j], (g.get(T[j]) || 0) + 1); } return [...g.values()].filter((n) => n >= 2).length >= 2; };
function lpropose(cue, limit) { // propose() over letters, ignoring every held cut
  const o = locc(cue), out = new Set(); if (o.length < 2) return out;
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
  const closed = new Set(); for (const q of out) if (q.length >= 2 && lfans(q, 1) && lfans(q, -1)) closed.add(q);
  if (cue.length >= 2 && lfans(cue, 1) && lfans(cue, -1)) closed.add(cue);
  return closed;
}
const LIM = 16;
function loosen(toks, heat, cands) {
  const start = new Int32Array(toks.length + 1), tokAt = new Int32Array(N); { let a = 0; toks.forEach((t, j) => { start[j] = a; for (let q = 0; q < t.length; q++) tokAt[a + q] = j; a += t.length; }); start[toks.length] = N; }
  const hot = (i) => (LOOSEN === 'warm' ? heat[i] >= WARM * UNIT : heat[i] === UNIT);
  let places = [];
  if (LOOSEN === 'random') for (let k = 0; k < PLACES; k++) { const j = tokAt[Math.floor(rnd() * N)]; places.push([start[j], start[j + 1]]); }
  else { const runs = []; for (let i = 0; i < N;) { if (!hot(i)) { i++; continue; } let e = i; while (e < N && hot(e)) e++; runs.push([i, e]); i = e; } for (let k = 0; k < PLACES && runs.length; k++) { const [i, e] = runs[Math.floor(rnd() * runs.length)]; const s0 = e - i > 8 ? i + Math.floor(rnd() * (e - i - 8)) : i; places.push([s0, Math.min(e, s0 + 8)]); } } // a place stays local: at most 8 hot letters (fix after the first trial run, disclosed)
  let found = 0;
  for (const [hs, he] of places) {
    const a = start[Math.max(0, tokAt[hs] - 1)], b = start[Math.min(toks.length, tokAt[he - 1] + 2)]; // the window: hot run plus the whole symbol either side, let go
    const lim = Math.min(LIM, b - a + 4); // growth stays near the window (fix after the first trial run)
    const here = (c) => { for (let p = Math.max(a - 8, hs - c.length + 1); p < he; p++) if (p >= 0 && p + c.length <= b + 8 && T.startsWith(c, p)) return true; return false; };
    const at = new Set(); const span = Math.max(1, he - hs + 1); for (let k = 0; k < 4; k++) at.add(Math.min(N - 2, Math.max(0, hs - 1 + Math.floor((k * span) / 4))));
    for (const q of at) for (const c of lpropose(T.slice(q, q + 2), lim)) { if (!here(c)) continue; if (!cands.has(c)) found++; cands.add(c); for (const d of lpropose(c, lim)) if (here(d)) { if (!cands.has(d)) found++; cands.add(d); } }
  }
  return found;
}
function readingOf(phrase, toks) { // how the learnt page reads a known trouble spot, most common way first
  const start = []; let a = 0; for (const t of toks) { start.push(a); a += t.length; }
  const ways = new Map(); for (const p of locc(phrase).slice(0, 400)) { let lo = 0, hi = toks.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (start[m] <= p) lo = m; else hi = m - 1; } const parts = []; for (let j = lo; j < toks.length && start[j] < p + phrase.length; j++) parts.push(toks[j]); const w = parts.join(' | '); ways.set(w, (ways.get(w) || 0) + 1); }
  return [...ways].sort((x, y) => y[1] - x[1]).slice(0, 2).map(([w, n]) => `"${w}" ×${n}`).join(', ');
}

// ── scoring on the unseen tenth ──
const gapsU = []; { let a = 0; sw.forEach((w, i) => { a += w.length; if (i + 1 < sw.length) { const tl = tags[cutW + i], tr = tags[cutW + i + 1]; gapsU.push({ at: a, np: (tl === 'DET' && (tr === 'NOUN' || tr === 'ADJ')) || (tl === 'ADJ' && tr === 'NOUN'), punct: !!punct[cutW + i] }); } }); }
function score(held) {
  const { units } = read(U, held, ALPHA), m = measure(U, sw, units), cuts = new Set(); let a = 0; for (const u of units) { a += u.length; cuts.add(a); }
  let np = 0, cnp = 0, pu = 0, cpu = 0; for (const g of gapsU) { const c = cuts.has(g.at); if (g.np) { np++; if (c) cnp++; } if (g.punct) { pu++; if (c) cpu++; } }
  const wb = new Set(gapsU.map((g) => g.at)); wb.add(0); wb.add(U.length); let inPhr = 0; a = 0; for (const u of units) { if (u.length > 1 && wb.has(a) && wb.has(a + u.length) && isPhrase(u)) inPhr += u.length; a += u.length; }
  return { ...m, np: cnp / np, pu: cpu / pu, phr: inPhr / U.length };
}

// ── the run ──
say(`C215 · ${BOOK} · energy rule: ${ENERGY} · one run, random seeds · loosening: ${LOOSEN}`); let newFromLoosening = 0;
let paid = new Map(); const t0 = Date.now();
for (const [ph, limit] of PHASES.entries()) {
  for (let b = 0; b < BATCHES; b++) {
    const { toks, heat } = cheapest(paid);
    setMaterial(RUN === 'tokens' ? toks : [...T]);
    if (HEAT) { const cum = new Float64Array(N); let s = 0; for (let i = 0; i < N; i++) { s += HEAT === 2 ? (heat[i] === UNIT ? 1 : 0) : heat[i]; cum[i] = s; } if (s === 0) for (let i = 0; i < N; i++) cum[i] = i + 1; home.cum = cum; }
    const cands = new Set(paid.keys());
    if (b === 0) for (const t of paid.keys()) { const cue = RUN === 'tokens' ? symOf(t) : t; for (const p of propose(cue, limit)) cands.add(letters(p)); } // kept pieces re-grow at each phase
    for (let i = 0; i < PER_BATCH; i++) { const s = seedStretch(Math.min(limit, 7), home()); if (s) for (const p of propose(s.slice(0, limit), limit)) cands.add(letters(p)); }
    if (LOOSEN !== 'none' && paid.size) newFromLoosening += loosen(toks, heat, cands);
    paid = paying([...cands]);
  }
  const m = score(paid), k = { word: 0, phrase: 0, frag: 0 }; for (const t of paid.keys()) k[W.has(t) ? 'word' : isPhrase(t) ? 'phrase' : 'frag']++;
  const { heat } = cheapest(paid); let loose = 0; for (let i = 0; i < N; i++) if (heat[i] === UNIT) loose++;
  say(`phase ${ph + 1} (up to ${limit}): ${paid.size} kept (words ${k.word}, phrases ${k.phrase}, fragments ${k.frag}) · learnt page unexplained ${pct(loose / N)} · unseen: words whole ${pct(m.whole)}, cuts at a gap ${pct(m.precision)}, coverage ${pct(m.coverage)}, read in whole phrases ${pct(m.phr)} · word gaps cut inside a noun phrase ${pct(m.np)}, at punctuation ${pct(m.pu)} · new from loosening so far ${newFromLoosening} · ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
const top = [...paid].sort((a, b) => b[1] - a[1]);
say(`most used: ${top.slice(0, 30).map(([t]) => t).join(' ')}`);
say(`most used phrases: ${top.filter(([t]) => isPhrase(t)).slice(0, 30).map(([t, u]) => `${splitWords(t).join(' ')} (${u})`).join(' · ')}`);
say(`longest phrases: ${top.filter(([t]) => isPhrase(t)).sort((a, b) => splitWords(b[0]).length - splitWords(a[0]).length || b[1] - a[1]).slice(0, 12).map(([t, u]) => `${splitWords(t).join(' ')} (${u})`).join(' · ')}`);
const { units } = read(U, paid, ALPHA); say(`unseen, read: ${units.slice(200, 260).join(' | ')}`);
{ const { toks } = cheapest(paid); for (const ph of ['themarchhare', 'dormouse', 'temper', 'floor', 'give', 'neighbors', 'whole', 'mockturtle']) if (locc(ph).length) say(`  "${ph}" read as ${readingOf(ph, toks)} (of ${locc(ph).length})`); }

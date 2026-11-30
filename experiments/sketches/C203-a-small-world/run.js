// C202 · shared parts copied from C200 (scenes, windows, C197's local filling).
// (C200's header follows for reference.) C200 · Long threads from cores. No super-assemblies. A core is a pixel's local pattern (its 5x5 window, as C197's
// local association). From every core, threads reach out to every pixel within REACH (beyond the window), each a tally
// of what lies at that relative offset whenever that core occurs (in any scene, anywhere: relative, not placed).
// Completing: every visible pixel whose whole window is visible looks up its core's threads; each hidden pixel gathers
// the votes reaching it (log odds of dark against light, from threads seen at least twice). Hidden pixels with a clear
// vote (|log odds| > 1) are set; the rest by C197's local filling. REACH 2 = local association alone (no threads).
'use strict';
const N = 32, R = 2, CONSISTENT = process.env.CONSISTENT === '1';
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const blank = () => new Uint8Array(N * N);
const put = (im, x, y) => { if (x >= 0 && y >= 0 && x < N && y < N) im[y * N + x] = 1; };
const disc = (im, cx, cy, r) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) put(im, x, y); };
const ell = (im, cx, cy, rx, ry) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) put(im, x, y); };
const rect = (im, x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) put(im, x, y); };
const tri = (im, x0, y0, w, h, dir) => { for (let j = 0; j < h; j++) { const half = Math.round((dir === 'up' ? j : h - 1 - j) * w / (2 * h)); for (let x = -half; x <= half; x++) put(im, x0 + x, y0 + j); } };
const sand = (im, y0) => { for (let y = y0; y < N; y++) for (let x = 0; x < N; x++) if (y > y0 || (x % 4) < 2) put(im, x, y); };
// C203: a small seabed world. Every scene is built from the same few objects in different places: sand along the
// bottom (its height varies), a reef on the sand, rocks, seaweed, and one or two swimmers (sharks and fish). 24 scenes
// are learnt; 4 more, made the same way but never learnt, are the test.
let wseed = 2026; const wr = () => ((wseed = (wseed * 1103515245 + 12345) % 2147483648) / 2147483648);
const ri = (a, b) => a + Math.floor(wr() * (b - a + 1));
const shark = (im, x, y) => { ell(im, x, y, 6, 2); tri(im, x - 7, y - 2, 4, 5, 'up'); tri(im, x + 1, y - 4, 3, 2, 'up'); };
const fish = (im, x, y) => { ell(im, x, y, 3, 1); tri(im, x - 4, y - 1, 2, 3, 'up'); };
const reef = (im, x, y0, n) => { for (let k = 0; k < n; k++) disc(im, x + 4 * k, y0, 2); rect(im, x - 2, y0, 4 * n, 3); };
const rock = (im, x, y) => disc(im, x, y, 2);
const weed = (im, x, y0, h) => { for (let y = y0 - h; y < y0; y++) put(im, x + (((y >> 1) & 1) ? 1 : 0), y); };
function makeScene() {
  const im = blank(), sandTop = ri(25, 28); sand(im, sandTop);
  const parts = [];
  if (wr() < 0.8) { const n = ri(2, 4), x = ri(2, 30 - 4 * n); reef(im, x, sandTop - 3, n); parts.push('reef'); }
  for (let k = ri(0, 2); k > 0; k--) { rock(im, ri(2, 29), sandTop - 2); parts.push('rock'); }
  for (let k = ri(0, 2); k > 0; k--) { weed(im, ri(1, 30), sandTop, ri(4, 8)); parts.push('weed'); }
  const swimmers = ri(1, 2);
  for (let k = 0; k < swimmers; k++) { if (wr() < 0.5) { shark(im, ri(9, 25), ri(5, 14)); parts.push('shark'); } else { fish(im, ri(6, 27), ri(3, 17)); parts.push('fish'); } }
  return [parts.join(', '), im];
}
const scenes = []; for (let k = 0; k < 24; k++) scenes.push(makeScene());
const tests = []; for (let k = 0; k < 4; k++) tests.push(makeScene());
const win = (im, x, y, known) => { const v = []; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; v.push(X < 0 || Y < 0 || X >= N || Y >= N ? 2 : known && !known[Y * N + X] ? 3 : im[Y * N + X]); } return v; };
const learnt = []; scenes.forEach(([, im]) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) learnt.push({ w: win(im, x, y), v: im[y * N + x] }); });
function complete(cue, known, pool) {
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known);
  let left = kn.reduce((a, b) => a + (b ? 0 : 1), 0), step = 0;
  while (left > 0 && step < 200) {
    let best = -1, list = [];
    for (let i = 0; i < N * N; i++) if (!kn[i]) { const x = i % N, y = (i / N) | 0; let k = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && X >= 0 && Y >= 0 && X < N && Y < N && kn[Y * N + X]) k++; } if (k > best) { best = k; list = [i]; } else if (k === best) list.push(i); }
    for (const i of list) { const x = i % N, y = (i / N) | 0, w = win(im, x, y, kn); let bd = Infinity, cands = []; for (const p of pool) { let d = 0; for (let q = 0; q < w.length && d <= bd; q++) if (w[q] < 2 && w[q] !== p.w[q]) d++; else if (w[q] === 2 && p.w[q] !== 2) d += 0.5; if (d < bd) { bd = d; cands = [p.v]; } else if (d === bd) cands.push(p.v); } im[i] = cands[Math.floor(rnd() * cands.length)]; }
    for (const i of list) kn[i] = 1;
    left -= list.length; step++;
  }
  return im;
}

// C201 · Core-cells (the owner's centroid idea). A core is a pixel's window (3x3 or 5x5, with its own value). Any core
// seen at least twice in the four scenes gets a new cell standing for it. Level 2: threads between core-cells at
// relative offsets in steps of one core-width (8 directions and further, up to K steps), each a tally of which core-cell
// sits there; a thread counts if seen at least twice and at least 90% one way (C200's consistency). Completing: visible
// core-cells predict core-cells in the hidden part; a predicted core-cell must agree with any known pixels in its window;
// it stamps its whole pattern onto the hidden pixels, and becomes a source in turn (spreading, at most 10 rounds). Hidden
// pixels take the majority of what was stamped on them; the rest goes to C197's local filling.
const fs = require('fs');

// C202 · Recursing up. Level 1: a core is a pixel's 3x3 window; seen at least twice -> a level-1 cell; step 3. Level n+1:
// a core is the 3x3 arrangement of level-n cells at step s_n (all nine present, inside the image); seen at least twice
// -> a level-(n+1) cell; step 3*s_n. At every level, threads to the cells at offsets of 1..K of that level's steps (8
// directions and beyond), counted if seen at least twice and at least 90% one way (C200/C201). Stopping: recursion
// stops at the first level with no consistent threads, or whose cells would span more than the image.
// Completing: active cells at every level from what is visible; the highest level predicts first; each placed cell must
// agree with what is known below it, and completes downward into the level below (its nine cells, down to pixels);
// then each lower level spreads from what it has (visible + completed from above), as C201; then local filling.
const shift = (im, d) => { const o = blank(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x - d >= 0) o[y * N + x] = im[y * N + x - d]; return o; };
const K = 3, MAXLEVEL = Number(process.env.MAXLEVEL || 4);
const inb = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
// a level-1 key from pixels; known (optional) masks unknown pixels -> null
const key1 = (im, x, y, known) => { let s = ''; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (!inb(X, Y)) s += '2'; else if (known && !known[Y * N + X]) return null; else s += im[Y * N + X]; } return s; };
const keyUp = (at, x, y, s) => { const parts = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const X = x + i * s, Y = y + j * s; if (!inb(X, Y)) return null; const c = at[Y * N + X]; if (!c) return null; parts.push(c); } return parts.join('/'); };
// learning: levels
const levels = [];
{
  let ats = scenes.map(([, im]) => { const a = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) a.push(key1(im, x, y)); return a; });
  let s = 3;
  for (let L = 1; L <= MAXLEVEL; L++) {
    const count = new Map(); for (const a of ats) for (const k of a) if (k) count.set(k, (count.get(k) || 0) + 1);
    const cells = new Map([...count].filter(([, v]) => v >= 2));
    ats = ats.map((a) => a.map((k) => (k && cells.has(k) ? k : null)));
    const multi = [...cells.keys()].filter((k) => ats.filter((a) => a.includes(k)).length > 1).length;
    const thr = new Map();
    for (const a of ats) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = a[y * N + x]; if (!c) continue;
      for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) { if (!i && !j) continue; const X = x + i * s, Y = y + j * s; if (!inb(X, Y)) continue; const k = c + '|' + i + ',' + j, m = thr.get(k) || new Map(), to = a[Y * N + X] || '-'; m.set(to, (m.get(to) || 0) + 1); thr.set(k, m); } }
    const pred = new Map(); for (const [k, m] of thr) { let tot = 0, best = null, bn = 0; for (const [c, n] of m) { tot += n; if (n > bn) { bn = n; best = c; } } if (tot >= 2 && bn / tot >= 0.9 && best !== '-') pred.set(k, best); }
    const span = L === 1 ? 3 : levels[L - 2].span + 2 * levels[L - 2].step;
    levels.push({ L, step: s, span, cells, pred, multi, ats });
    console.log(`level ${L}: a cell spans ${span}x${span} pixels, steps ${s}, threads reach ${K * s} pixels; ${cells.size} cells (cores seen at least twice), ${multi} of them in more than one scene; ${pred.size} consistent threads`);
    if (!pred.size) { console.log(`  → no consistent threads: recursion stops here; level ${L} is not used`); levels.pop(); break; }
    const nextSpan = span + 2 * s; if (nextSpan > N) { console.log(`  → a level-${L + 1} cell would span ${nextSpan} pixels, more than the image: recursion stops after level ${L}`); break; }
    ats = ats.map((a) => { const b = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) b.push(keyUp(a, x, y, s)); return b; });
    s *= 3;
  }
}
// the pixels a cell stands for, at a position: returns [index, value] pairs
function pixelsOf(L, c, x, y) {
  if (L === 1) { const out = []; let q = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++, q++) { const X = x + dx, Y = y + dy; if (inb(X, Y)) out.push([Y * N + X, +c[q]]); } return out; }
  const s = levels[L - 2].step, parts = c.split('/'); let out = []; let q = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++, q++) out = out.concat(pixelsOf(L - 1, parts[q], x + i * s, y + j * s)); return out;
}
// how many of the parts c splits into at level L-1 (as [x, y, cell])
function partsOf(L, c, x, y) { const s = levels[L - 2].step, parts = c.split('/'); const out = []; let q = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++, q++) out.push([x + i * s, y + j * s, parts.slice(0).join('/') && parts[q]]); return out; }
function completeLevels(cue, known, useLevels) {
  // active cells from what is visible, at every level
  const act = []; let a = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = key1(cue, x, y, known); a.push(k && levels[0].cells.has(k) ? k : null); } act.push(a);
  for (let L = 2; L <= useLevels; L++) { const s = levels[L - 2].step, prev = act[L - 2], b = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = keyUp(prev, x, y, s); b.push(k && levels[L - 1].cells.has(k) ? k : null); } act.push(b); }
  const val = new Int8Array(N * N).fill(-1); for (let i = 0; i < N * N; i++) if (known[i]) val[i] = cue[i];
  const placedCount = new Array(useLevels).fill(0);
  // a placed cell must agree with every known pixel, and may not put an off-image mark (2) on a pixel inside the image
  // (fixed after the first run: an edge cell placed away from the edge could stamp its off-image mark onto real pixels)
  const fits = (L, c, x, y) => pixelsOf(L, c, x, y).every(([i, v]) => v !== 2 && (val[i] < 0 || val[i] === v));
  const place = (L, c, x, y) => { act[L - 1][y * N + x] = c; placedCount[L - 1]++; for (const [i, v] of pixelsOf(L, c, x, y)) if (val[i] < 0) val[i] = v;
    if (L > 1) { const s = levels[L - 2].step, parts = c.split('/'); let q = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++, q++) { const X = x + i * s, Y = y + j * s; if (!act[L - 2][Y * N + X]) act[L - 2][Y * N + X] = parts[q]; } } };
  for (let L = useLevels; L >= 1; L--) {
    const { step: s, pred } = levels[L - 1]; let sources = []; for (let p = 0; p < N * N; p++) if (act[L - 1][p]) sources.push([p % N, (p / N) | 0, act[L - 1][p]]);
    for (let round = 0; round < 10 && sources.length; round++) {
      const votes = new Map();
      for (const [x, y, c] of sources) for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) { if (!i && !j) continue; const to = pred.get(c + '|' + i + ',' + j); if (!to) continue; const X = x + i * s, Y = y + j * s; if (!inb(X, Y) || act[L - 1][Y * N + X]) continue; if (!fits(L, to, X, Y)) continue; const k = Y * N + X, m = votes.get(k) || new Map(); m.set(to, (m.get(to) || 0) + 1); votes.set(k, m); }
      sources = [];
      for (const [p, m] of votes) { const best = [...m].sort((u, v) => v[1] - u[1])[0][0]; const X = p % N, Y = (p / N) | 0; if (!fits(L, best, X, Y)) continue; place(L, best, X, Y); sources.push([X, Y, best]); }
    }
  }
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known); let set = 0;
  for (let i = 0; i < N * N; i++) if (!known[i] && val[i] >= 0) { im[i] = val[i]; kn[i] = 1; set++; }
  return { im, kn, set, placedCount };
}

const cues = [['right half hidden', (i) => (i % N) < 16], ['bottom half hidden', (i) => ((i / N) | 0) < 16]];
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const out = { levels: levels.map((l) => ({ L: l.L, span: l.span, step: l.step, cells: l.cells.size, multi: l.multi, threads: l.pred.size })), learnt: scenes.map(([n, im]) => [n, Array.from(im).join('')]), runs: [] };
const totals = {};
for (const [ti, [tname, target]] of tests.entries()) for (const [name, keep] of cues) {
  const known = blank(); for (let i = 0; i < N * N; i++) known[i] = keep(i) ? 1 : 0;
  const cue = Uint8Array.from(target).map((v, i) => (known[i] ? v : 0)), hidden = known.reduce((a, b) => a + (b ? 0 : 1), 0);
  const acc = (im) => { let ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && im[i] === target[i]) ok++; return ok / hidden; };
  // the foreground only: of the hidden pixels that are dark in the true scene, how many came out dark
  const fg = (im) => { let n = 0, ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && target[i]) { n++; if (im[i]) ok++; } return n ? ok / n : 1; };
  seed = 23; const Lc = complete(cue, known, learnt);
  const row = { test: ti, scene: tname, name, target: Array.from(target).join(''), known: Array.from(known).join(''), arms: [{ label: 'Local association alone', im: Array.from(Lc).join(''), acc: +acc(Lc).toFixed(3), fg: +fg(Lc).toFixed(3) }] };
  const parts = [`local alone ${pct(acc(Lc))} (dark parts ${pct(fg(Lc))})`];
  for (let U = 1; U <= levels.length; U++) {
    const w = completeLevels(cue, known, U); let ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && w.kn[i] && w.im[i] === target[i]) ok++;
    seed = 23; const im = complete(w.im, w.kn, learnt);
    parts.push(`levels 1-${U}: ${pct(acc(im))} (dark parts ${pct(fg(im))}; placed by level ${w.placedCount.map((n, j) => `${j + 1}:${n}`).join(' ')}; cells set ${pct(w.set / hidden)}, ${pct(w.set ? ok / w.set : 0)} right)`);
    row.arms.push({ label: `Levels 1 to ${U}`, im: Array.from(im).join(''), acc: +acc(im).toFixed(3), fg: +fg(im).toFixed(3), set: w.set, setAcc: +(w.set ? ok / w.set : 0).toFixed(3) });
  }
  row.arms.forEach((a, j) => { const k = name + '|' + j; totals[k] = totals[k] || { label: a.label, acc: 0, fg: 0, n: 0 }; totals[k].acc += a.acc; totals[k].fg += a.fg; totals[k].n++; });
  say(`\nunseen scene ${ti + 1} (${tname}), ${name}:\n  ${parts.join('\n  ')}`);
  out.runs.push(row);
}
say('\nmean over the four unseen scenes:');
for (const [k, t] of Object.entries(totals)) say(`  ${k.split('|')[0]} · ${t.label}: ${pct(t.acc / t.n)} of hidden pixels right; ${pct(t.fg / t.n)} of hidden dark parts recovered`);
fs.writeFileSync('data.json', JSON.stringify(out));

// C201 · shared parts copied from C200 (scenes, windows, C197's local filling).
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
const scenes = [];
{ const a = blank(); ell(a, 11, 7, 7, 3); tri(a, 3, 4, 6, 6, 'up'); tri(a, 13, 2, 4, 3, 'up'); for (const cx of [17, 21, 25, 29]) disc(a, cx, 22, 3); rect(a, 15, 22, 16, 5); sand(a, 27); scenes.push(['shark, reef, sand', a]); }
{ const b = blank(); disc(b, 8, 8, 5); rect(b, 20, 4, 8, 8); sand(b, 26); scenes.push(['ball, box, sand', b]); }
{ const c = blank(); ell(c, 22, 18, 7, 3); tri(c, 29, 15, 6, 6, 'up'); for (const cx of [3, 7, 11]) disc(c, cx, 10, 3); rect(c, 0, 10, 14, 4); scenes.push(['fish, ledge', c]); }
{ const d = blank(); rect(d, 4, 20, 24, 3); tri(d, 16, 3, 14, 12, 'down'); disc(d, 26, 27, 3); scenes.push(['bar, triangle, pebble', d]); }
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
const shift = (im, d) => { const o = blank(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x - d >= 0) o[y * N + x] = im[y * N + x - d]; return o; };
const keyAt = (im, x, y, r, known) => { let s = ''; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) s += '2'; else if (known && !known[Y * N + X]) return null; else s += im[Y * N + X]; } return s; };
function build(r, K) {
  const count = new Map(); for (const [, im] of scenes) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = keyAt(im, x, y, r); count.set(k, (count.get(k) || 0) + 1); }
  const cells = new Map([...count].filter(([, v]) => v >= 2));
  const step = 2 * r + 1, thr = new Map();
  for (const [, im] of scenes) {
    const at = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = keyAt(im, x, y, r); at.push(cells.has(k) ? k : null); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = at[y * N + x]; if (!c) continue;
      for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) { if (!i && !j) continue; const X = x + i * step, Y = y + j * step; if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
        const key = c + '|' + i + ',' + j, m = thr.get(key) || new Map(); const to = at[Y * N + X] || '-'; m.set(to, (m.get(to) || 0) + 1); thr.set(key, m); } }
  }
  const pred = new Map(); for (const [k, m] of thr) { let tot = 0, best = null, bn = 0; for (const [c, n] of m) { tot += n; if (n > bn) { bn = n; best = c; } } if (tot >= 2 && bn / tot >= 0.9 && best !== '-') pred.set(k, best); }
  return { r, K, step, cells, pred };
}
function withCells(cue, known, M) {
  const { r, K, step, pred } = M, stampD = new Uint16Array(N * N), stampL = new Uint16Array(N * N);
  let sources = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (!known[y * N + x]) continue; const k = keyAt(cue, x, y, r, known); if (k && M.cells.has(k)) sources.push([x, y, k]); }
  const placed = new Map(); let rounds = 0;
  while (sources.length && rounds < 10) {
    rounds++; const votes = new Map();
    for (const [x, y, c] of sources) for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) { if (!i && !j) continue; const to = pred.get(c + '|' + i + ',' + j); if (!to) continue; const X = x + i * step, Y = y + j * step; if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
      if (keyAt(cue, X, Y, r, known) !== null || placed.has(Y * N + X)) continue;
      let ok = true; for (let dy = -r, q = 0; dy <= r && ok; dy++) for (let dx = -r; dx <= r; dx++, q++) { const XX = X + dx, YY = Y + dy; const v = to[q]; if (XX < 0 || YY < 0 || XX >= N || YY >= N) { if (v !== '2') ok = false; } else if (known[YY * N + XX] && String(cue[YY * N + XX]) !== v) ok = false; else if (v === '2') ok = false; }
      if (!ok) continue; const key = Y * N + X, m = votes.get(key) || new Map(); m.set(to, (m.get(to) || 0) + 1); votes.set(key, m); }
    sources = [];
    for (const [p, m] of votes) { const best = [...m].sort((a, b) => b[1] - a[1])[0][0]; placed.set(p, best); const X = p % N, Y = (p / N) | 0; sources.push([X, Y, best]);
      for (let dy = -r, q = 0; dy <= r; dy++) for (let dx = -r; dx <= r; dx++, q++) { const XX = X + dx, YY = Y + dy; if (XX < 0 || YY < 0 || XX >= N || YY >= N || known[YY * N + XX]) continue; if (best[q] === '1') stampD[YY * N + XX]++; else stampL[YY * N + XX]++; } }
  }
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known); let set = 0;
  for (let i = 0; i < N * N; i++) if (!known[i] && stampD[i] + stampL[i] > 0 && stampD[i] !== stampL[i]) { im[i] = stampD[i] > stampL[i] ? 1 : 0; kn[i] = 1; set++; }
  return { im, kn, set, placed: placed.size, rounds };
}
const cues = [['right half hidden', (i) => (i % N) < 16, 0], ['bottom half hidden', (i) => ((i / N) | 0) < 16, 0], ['moved 2 right, right half hidden', (i) => (i % N) < 16, 2], ['moved 6 right, right half hidden', (i) => (i % N) < 16, 6]];
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const models = [[1, 3], [1, 5], [2, 2], [2, 3]].map(([r, K]) => build(r, K));
for (const M of models) say(`core ${2 * M.r + 1}x${2 * M.r + 1}: ${M.cells.size} core-cells (cores seen at least twice); step ${M.step}; reach ${M.K} steps (${M.K * M.step} pixels); ${M.pred.size} consistent threads`);
const out = { runs: [] };
for (const [name, keep, mv] of cues) {
  const target = shift(scenes[0][1], mv), known = blank(); for (let i = 0; i < N * N; i++) known[i] = keep(i) ? 1 : 0;
  const cue = Uint8Array.from(target).map((v, i) => (known[i] ? v : 0)), hidden = known.reduce((a, b) => a + (b ? 0 : 1), 0);
  const acc = (im) => { let ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && im[i] === target[i]) ok++; return ok / hidden; };
  seed = 23; const L = complete(cue, known, learnt);
  const row = { name, target: Array.from(target).join(''), known: Array.from(known).join(''), arms: [{ label: 'Local association alone', im: Array.from(L).join(''), acc: +acc(L).toFixed(3) }] };
  const parts = [`local alone ${pct(acc(L))}`];
  for (const M of models) {
    const w = withCells(cue, known, M); let ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && w.kn[i] && w.im[i] === target[i]) ok++;
    seed = 23; const im = complete(w.im, w.kn, learnt);
    const label = `core ${2 * M.r + 1}x${2 * M.r + 1}, reach ${M.K * M.step}px`;
    parts.push(`${label}: ${pct(acc(im))} (${w.placed} core-cells placed in ${w.rounds} rounds; set ${pct(w.set / hidden)} of hidden, ${pct(w.set ? ok / w.set : 0)} of those right)`);
    row.arms.push({ label, im: Array.from(im).join(''), acc: +acc(im).toFixed(3), set: w.set, setAcc: +(w.set ? ok / w.set : 0).toFixed(3), placed: w.placed, rounds: w.rounds });
  }
  say(`\n${name}:\n  ${parts.join('\n  ')}`);
  out.runs.push(row);
}
fs.writeFileSync('data.json', JSON.stringify(out));

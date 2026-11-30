// C200 · Long threads from cores. No super-assemblies. A core is a pixel's local pattern (its 5x5 window, as C197's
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
// threads: core (a pixel's own value + its window) -> for each offset within REACH, tallies of dark and light there
function learnThreads(REACH) {
  const S = 2 * REACH + 1, T = new Map();
  for (const [, im] of scenes) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = im[y * N + x] + win(im, x, y).join('');
    let t = T.get(k); if (!t) { t = new Uint16Array(2 * S * S); T.set(k, t); }
    for (let dy = -REACH; dy <= REACH; dy++) for (let dx = -REACH; dx <= REACH; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) <= R) continue;
      const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
      t[2 * ((dy + REACH) * S + dx + REACH) + im[Y * N + X]]++;
    }
  }
  return { T, REACH, S };
}
function withThreads(cue, known, th) {
  const { T, REACH, S } = th, score = new Float64Array(N * N), votes = new Uint16Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (!known[y * N + x]) continue; const w = win(cue, x, y, known); if (w.includes(3)) continue;
    const t = T.get(cue[y * N + x] + w.join('')); if (!t) continue;
    for (let dy = -REACH; dy <= REACH; dy++) for (let dx = -REACH; dx <= REACH; dx++) {
      const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N || known[Y * N + X]) continue;
      const o = 2 * ((dy + REACH) * S + dx + REACH), l = t[o], d = t[o + 1]; if (l + d < 2) continue;
      if (CONSISTENT) { if (l + d < 3 || Math.max(l, d) / (l + d) < 0.9) continue; score[Y * N + X] += d > l ? 1 : -1; }
      else score[Y * N + X] += Math.log2((d + 0.5) / (l + 0.5));
      votes[Y * N + X]++;
    }
  }
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known); let set = 0;
  for (let i = 0; i < N * N; i++) if (!known[i] && Math.abs(score[i]) > (CONSISTENT ? 0.5 : 1)) { im[i] = score[i] > 0 ? 1 : 0; kn[i] = 1; set++; }
  return { im, kn, set };
}
const shift = (im, d) => { const o = blank(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x - d >= 0) o[y * N + x] = im[y * N + x - d]; return o; };
const cues = [['right half hidden', (i) => (i % N) < 16, 0], ['bottom half hidden', (i) => ((i / N) | 0) < 16, 0], ['moved 2 right, right half hidden', (i) => (i % N) < 16, 2], ['moved 6 right, right half hidden', (i) => (i % N) < 16, 6]];
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const reaches = [2, 4, 8, 16], threads = new Map(reaches.filter((r) => r > 2).map((r) => [r, learnThreads(r)]));
const out = { runs: [] };
for (const [name, keep, mv] of cues) {
  const target = shift(scenes[0][1], mv);
  const known = blank(); for (let i = 0; i < N * N; i++) known[i] = keep(i) ? 1 : 0;
  const cue = Uint8Array.from(target).map((v, i) => (known[i] ? v : 0));
  const acc = (im) => { let h = 0, ok = 0; for (let i = 0; i < N * N; i++) if (!known[i]) { h++; if (im[i] === target[i]) ok++; } return ok / h; };
  const row = { name, target: Array.from(target).join(''), known: Array.from(known).join(''), arms: [] };
  const parts = [];
  for (const r of reaches) {
    let im, set = 0, setAcc = null;
    if (r === 2) { seed = 23; im = complete(cue, known, learnt); }
    else { const w = withThreads(cue, known, threads.get(r)); set = w.set; let ok = 0; for (let i = 0; i < N * N; i++) if (!known[i] && w.kn[i] && w.im[i] === target[i]) ok++; setAcc = set ? ok / set : 0; seed = 23; im = complete(w.im, w.kn, learnt); }
    row.arms.push({ reach: r, im: Array.from(im).join(''), acc: +acc(im).toFixed(3), set, setAcc: setAcc == null ? null : +setAcc.toFixed(3) });
    parts.push(`reach ${r}: ${pct(acc(im))}${r > 2 ? ` (threads set ${pct(set / known.reduce((a, b) => a + (b ? 0 : 1), 0))} of hidden pixels, ${pct(setAcc)} of those right)` : ' (local alone)'}`);
  }
  say(`${name}: ${parts.join(' · ')}`);
  out.runs.push(row);
}
require('fs').writeFileSync(CONSISTENT ? 'data-consistent.json' : 'data.json', JSON.stringify(out));

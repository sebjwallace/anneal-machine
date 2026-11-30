// C197 · Completing an image: local association alone, and with super-assemblies. 32x32 black and white.
// Local association: every pixel is related to its neighbours at relative positions (a 5x5 window around it). To
// fill a hidden pixel, its known neighbours are compared with every learnt pixel's neighbours, and the best match's
// value is copied (classic texture synthesis: local only). Hidden pixels are filled from the edge inwards.
// Super-assemblies: each learnt scene binds a sparse sample (15%) of its local patterns (position-free) into one
// super-assembly. The cue activates the super-assembly whose patterns it overlaps most; that primes only its scene's
// patterns, and the same local filling does the rest. Deterministic (seeded).
'use strict';
const N = 32, R = 2;
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const blank = () => new Uint8Array(N * N);
const put = (im, x, y) => { if (x >= 0 && y >= 0 && x < N && y < N) im[y * N + x] = 1; };
const disc = (im, cx, cy, r) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) put(im, x, y); };
const ell = (im, cx, cy, rx, ry) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) put(im, x, y); };
const rect = (im, x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) put(im, x, y); };
const tri = (im, x0, y0, w, h, dir) => { for (let j = 0; j < h; j++) { const half = Math.round((dir === 'up' ? j : h - 1 - j) * w / (2 * h)); for (let x = -half; x <= half; x++) put(im, x0 + x, y0 + j); } };
const sand = (im, y0) => { for (let y = y0; y < N; y++) for (let x = 0; x < N; x++) if (y > y0 || (x % 4) < 2) put(im, x, y); };
// four scenes: a shark above a reef above sand, and three others built from similar parts in other places
const scenes = [];
{ const a = blank(); ell(a, 11, 7, 7, 3); tri(a, 3, 4, 6, 6, 'up'); tri(a, 13, 2, 4, 3, 'up'); for (const cx of [17, 21, 25, 29]) disc(a, cx, 22, 3); rect(a, 15, 22, 16, 5); sand(a, 27); scenes.push(['shark, reef, sand', a]); }
{ const b = blank(); disc(b, 8, 8, 5); rect(b, 20, 4, 8, 8); sand(b, 26); scenes.push(['ball, box, sand', b]); }
{ const c = blank(); ell(c, 22, 18, 7, 3); tri(c, 29, 15, 6, 6, 'up'); for (const cx of [3, 7, 11]) disc(c, cx, 10, 3); rect(c, 0, 10, 14, 4); scenes.push(['fish, ledge', c]); }
{ const d = blank(); rect(d, 4, 20, 24, 3); tri(d, 16, 3, 14, 12, 'down'); disc(d, 26, 27, 3); scenes.push(['bar, triangle, pebble', d]); }
const win = (im, x, y, known) => { const v = []; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; v.push(X < 0 || Y < 0 || X >= N || Y >= N ? 2 : known && !known[Y * N + X] ? 3 : im[Y * N + X]); } return v; };
// learnt local patterns: every pixel of every scene with its neighbourhood (relative positions only)
const learnt = []; scenes.forEach(([, im], s) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) learnt.push({ s, w: win(im, x, y), v: im[y * N + x] }); });
// super-assemblies: a sparse sample of each scene's local patterns, position-free
const key = (w) => w.join('');
const supers = scenes.map((_, s) => { const set = new Set(); learnt.filter((p) => p.s === s).forEach((p) => { if (rnd() < 0.15) set.add(key(p.w)); }); return set; });
function complete(cue, known, pool) {
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known), frames = [];
  let left = kn.reduce((a, b) => a + (b ? 0 : 1), 0), step = 0;
  while (left > 0) {
    // the hidden pixels with the most known neighbours go first (filling from the edge inwards)
    let best = -1, list = [];
    for (let i = 0; i < N * N; i++) if (!kn[i]) { const x = i % N, y = (i / N) | 0; let k = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && X >= 0 && Y >= 0 && X < N && Y < N && kn[Y * N + X]) k++; } if (k > best) { best = k; list = [i]; } else if (k === best) list.push(i); }
    for (const i of list) {
      const x = i % N, y = (i / N) | 0, w = win(im, x, y, kn);
      let bd = Infinity, cands = [];
      for (const p of pool) { let d = 0; for (let q = 0; q < w.length && d <= bd; q++) if (w[q] < 2 && w[q] !== p.w[q]) d++; else if (w[q] === 2 && p.w[q] !== 2) d += 0.5; if (d < bd) { bd = d; cands = [p.v]; } else if (d === bd) cands.push(p.v); }
      im[i] = cands[Math.floor(rnd() * cands.length)];
    }
    for (const i of list) kn[i] = 1;
    left -= list.length; step++;
    if (step % 2 === 0 || left === 0) frames.push(Array.from(im).map((v, i) => (kn[i] ? v : 2)).join(''));
  }
  return { im, frames };
}
const shift = (im, d) => { const o = blank(); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x - d >= 0) o[y * N + x] = im[y * N + x - d]; return o; };
const cues = [
  ['right half hidden', (i) => (i % N) < 16],
  ['bottom half hidden', (i) => ((i / N) | 0) < 16],
  ['70% of pixels hidden at random', () => rnd() > 0.7],
  ['scene moved 2 pixels right, right half hidden', (i) => (i % N) < 16, 2],
];
const out = { scenes: scenes.map(([n, im]) => [n, Array.from(im).join('')]), runs: [] };
for (const [name, keep, moved] of cues) {
  const target = moved ? shift(scenes[0][1], moved) : scenes[0][1];
  seed = 11;
  const known = new Uint8Array(N * N); for (let i = 0; i < N * N; i++) known[i] = keep(i) ? 1 : 0;
  const cue = Uint8Array.from(target).map((v, i) => (known[i] ? v : 0));
  // which super-assembly does the cue activate? overlap of its visible local patterns with each sampled set
  // a sampled pattern counts as seen if some visible pixel's neighbourhood agrees with it wherever the cue is known
  const vis = []; for (let i = 0; i < N * N; i++) if (known[i]) { const x = i % N, y = (i / N) | 0; vis.push(win(cue, x, y, known)); }
  const agrees = (k) => vis.some((w) => { for (let q = 0; q < w.length; q++) if (w[q] !== 3 && String(w[q]) !== k[q]) return false; return true; });
  const overlap = supers.map((set) => [...set].filter(agrees).length / set.size);
  const pick = overlap.indexOf(Math.max(...overlap));
  seed = 23; const L = complete(cue, known, learnt);
  seed = 23; const S = complete(cue, known, learnt.filter((p) => p.s === pick));
  // comparison arm: a super-assembly that samples cells WITH their place in the image (15% of each scene's pixels);
  // the cue activates the one that agrees best on visible pixels; its cells are primed, then local filling as before
  const anchored = scenes.map(([, im]) => { const m = []; for (let i = 0; i < N * N; i++) if (rnd() < 0.15) m.push([i, im[i]]); return m; });
  const agreeA = anchored.map((m) => { let a = 0, n = 0; for (const [i, v] of m) if (known[i]) { n++; if (cue[i] === v) a++; } return a / Math.max(1, n); });
  const pickA = agreeA.indexOf(Math.max(...agreeA));
  const knownA = Uint8Array.from(known), cueA = Uint8Array.from(cue); for (const [i, v] of anchored[pickA]) if (!known[i]) { knownA[i] = 1; cueA[i] = v; }
  seed = 23; const P = complete(cueA, knownA, learnt);
  const acc = (im) => { let h = 0, ok = 0; for (let i = 0; i < N * N; i++) if (!known[i]) { h++; if (im[i] === target[i]) ok++; } return ok / h; };
  out.runs.push({ name, known: Array.from(known).join(''), overlap: overlap.map((o) => +o.toFixed(3)), pick, local: { frames: L.frames, acc: +acc(L.im).toFixed(3) }, sup: { frames: S.frames, acc: +acc(S.im).toFixed(3) }, anch: { frames: P.frames, acc: +acc(P.im).toFixed(3), pick: pickA } });
  console.log(`${name}: cue activates super-assembly of scene ${pick} (${scenes[pick][0]}); overlaps ${overlap.map((o) => o.toFixed(2)).join(' ')}; hidden pixels right: local alone ${(100 * acc(L.im)).toFixed(0)}%, with super-assembly ${(100 * acc(S.im)).toFixed(0)}%; anchored super-assembly (scene ${pickA}) ${(100 * acc(P.im)).toFixed(0)}%`);
  const show = (im) => { const r = []; for (let y = 0; y < N; y += 1) { let s = ''; for (let x = 0; x < N; x++) s += im[y * N + x] ? '#' : '.'; r.push(s); } return r; };
  const a = show(target), b = show(L.im), c = show(S.im), d = show(P.im); for (let y = 0; y < N; y += 2) console.log(`  ${a[y]}  ${b[y]}  ${c[y]}  ${d[y]}`);
}
require('fs').writeFileSync('data.json', JSON.stringify(out));

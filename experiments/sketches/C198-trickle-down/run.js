// C198 · A super-assembly per object, and one per scene over its objects: does cueing the top trickle down?
// Objects: each object's super-assembly is a sparse sample (15%) of its pixels, each with its value and place in the
// image (C197's place-holding version; position-free failed there). The empty water is an object too. A scene's
// super-assembly samples 30% of each of its objects' super-assembly cells (about 4.5% of the image), and is bound to
// those objects. Activation: a super-assembly is active when enough of its cells are active (or, from a cue, agree with
// what is visible). Trickle down: scene -> its objects -> each object primes all its cells -> local filling (C197's).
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
// the same four scenes as C197, now drawn object by object
const obj = (name, f) => { const m = blank(); f(m); return { name, m }; };
const sceneDefs = [
  ['shark, reef, sand', [obj('shark', (a) => { ell(a, 11, 7, 7, 3); tri(a, 3, 4, 6, 6, 'up'); tri(a, 13, 2, 4, 3, 'up'); }), obj('reef', (a) => { for (const cx of [17, 21, 25, 29]) disc(a, cx, 22, 3); rect(a, 15, 22, 16, 5); }), obj('sand', (a) => sand(a, 27))]],
  ['ball, box, sand', [obj('ball', (a) => disc(a, 8, 8, 5)), obj('box', (a) => rect(a, 20, 4, 8, 8)), obj('sand', (a) => sand(a, 26))]],
  ['fish, ledge', [obj('fish', (a) => { ell(a, 22, 18, 7, 3); tri(a, 29, 15, 6, 6, 'up'); }), obj('ledge', (a) => { for (const cx of [3, 7, 11]) disc(a, cx, 10, 3); rect(a, 0, 10, 14, 4); })]],
  ['bar, triangle, pebble', [obj('bar', (a) => rect(a, 4, 20, 24, 3)), obj('triangle', (a) => tri(a, 16, 3, 14, 12, 'down')), obj('pebble', (a) => disc(a, 26, 27, 3))]],
];
const scenes = sceneDefs.map(([name, objs]) => {
  const im = blank(); for (const o of objs) for (let i = 0; i < N * N; i++) if (o.m[i]) im[i] = 1;
  const water = blank(); for (let i = 0; i < N * N; i++) if (!im[i]) water[i] = 1;
  const all = [...objs.map((o) => ({ name: o.name, cells: [...o.m].map((v, i) => (v ? i : -1)).filter((i) => i >= 0), value: 1 })), { name: 'water', cells: [...water].map((v, i) => (v ? i : -1)).filter((i) => i >= 0), value: 0 }];
  return { name, im, objects: all };
});
// object super-assemblies (15% of each object's pixels, with value and place) and scene super-assemblies (30% of those)
for (const s of scenes) {
  for (const o of s.objects) o.sa = o.cells.filter(() => rnd() < 0.15).map((i) => [i, o.value]);
  s.sa = s.objects.flatMap((o, k) => o.sa.filter(() => rnd() < 0.3).map(([i, v]) => [i, v, k]));
}
const win = (im, x, y, known) => { const v = []; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; v.push(X < 0 || Y < 0 || X >= N || Y >= N ? 2 : known && !known[Y * N + X] ? 3 : im[Y * N + X]); } return v; };
const learnt = []; scenes.forEach((s) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) learnt.push({ w: win(s.im, x, y), v: s.im[y * N + x] }); });
function complete(cue, known, pool) {
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known), frames = [Array.from(im).map((v, i) => (kn[i] ? v : 2)).join('')];
  let left = kn.reduce((a, b) => a + (b ? 0 : 1), 0), step = 0;
  while (left > 0 && step < 200) {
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
    if (step % 3 === 0 || left === 0) frames.push(Array.from(im).map((v, i) => (kn[i] ? v : 2)).join(''));
  }
  return { im, frames };
}
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const target = scenes[0];
const score = (im, mask) => { let n = 0, ok = 0; for (let i = 0; i < N * N; i++) if (!mask || !mask[i]) { n++; if (im[i] === target.im[i]) ok++; } return ok / n; };
const perObject = (im) => target.objects.map((o) => `${o.name} ${pct(o.cells.filter((i) => im[i] === o.value).length / o.cells.length)}`).join(', ');
const out = { scene: Array.from(target.im).join(''), tests: [] };
const record = (test, arm, known, r, extra) => out.tests.push({ test, arm, known: Array.from(known).join(''), frames: r.frames, acc: +score(r.im, test.startsWith('Half') ? known : null).toFixed(3), extra });

// ── Test 1: cue the top-level super-assembly only; nothing of the image is shown ──
say('Test 1 · only the scene super-assembly of "shark, reef, sand" is cued; no pixel of the image is given');
{
  // arm a: the scene super-assembly's own cells, then local filling (no trickle through the objects)
  const known = blank(), cue = blank(); for (const [i, v] of target.sa) { known[i] = 1; cue[i] = v; }
  seed = 23; const a = complete(cue, known, learnt);
  say(`  a · the scene's own cells only (${target.sa.length} cells, ${pct(target.sa.length / (N * N))} of the image), then local filling: ${pct(score(a.im))} of all pixels right; ${perObject(a.im)}`);
  record('Top only', 'Scene cells only, then local filling', known, a, `${target.sa.length} cells`);
  // arm b: trickle down: which object super-assemblies do the scene's cells activate? (share of each object's cells
  // that the scene holds, against every object of every scene)
  const active = new Set(target.sa.map(([i, v]) => i + ':' + v));
  const acts = scenes.flatMap((s, si) => s.objects.map((o, k) => ({ si, k, name: `${s.name} / ${o.name}`, a: o.sa.filter(([i, v]) => active.has(i + ':' + v)).length / Math.max(1, o.sa.length), o })));
  const on = acts.filter((x) => x.a >= 0.2);
  say(`  object super-assemblies activated (at least 20% of their cells active): ${on.map((x) => `${x.name} (${pct(x.a)})`).join(', ')}`);
  const strongest = acts.filter((x) => x.a < 0.2).sort((p, q) => q.a - p.a).slice(0, 3);
  say(`  strongest of the rest: ${strongest.map((x) => `${x.name} (${pct(x.a)})`).join(', ')}`);
  const known2 = blank(), cue2 = blank(); for (const x of on) for (const [i, v] of x.o.sa) { known2[i] = 1; cue2[i] = v; }
  seed = 23; const b = complete(cue2, known2, learnt);
  say(`  b · trickled down to the objects (${known2.reduce((p, q) => p + q, 0)} cells primed), then local filling: ${pct(score(b.im))} of all pixels right; ${perObject(b.im)}`);
  record('Top only', 'Trickled down through the objects, then local filling', known2, b, on.map((x) => x.name).join(', '));
}

// ── Test 2: half the image hidden; visible objects wake the scene; the scene brings back the hidden objects ──
say('\nTest 2 · right half hidden');
{
  const known = blank(); for (let i = 0; i < N * N; i++) known[i] = (i % N) < 16 ? 1 : 0;
  const cue = Uint8Array.from(target.im).map((v, i) => (known[i] ? v : 0));
  seed = 23; const L = complete(cue, known, learnt);
  say(`  local alone: ${pct(score(L.im, known))} of hidden pixels right`);
  record('Half hidden', 'Local association alone', known, L, '');
  // bottom up: each object super-assembly, from the cells of it that are visible
  const acts = scenes.flatMap((s, si) => s.objects.map((o, k) => { const vis = o.sa.filter(([i]) => known[i]); return { si, k, name: `${s.name} / ${o.name}`, a: vis.length ? vis.filter(([i, v]) => cue[i] === v).length / vis.length : 0, n: vis.length, o }; }));
  const up = acts.filter((x) => x.n >= 3 && x.a >= 0.9);
  say(`  objects woken by what is visible (at least 3 visible cells, 90% agree): ${up.map((x) => `${x.name}`).join(', ')}`);
  // then each scene super-assembly, by how many of its objects are awake
  const sceneAct = scenes.map((s, si) => up.filter((x) => x.si === si).length / s.objects.length);
  const top = sceneAct.indexOf(Math.max(...sceneAct));
  say(`  scenes woken by their objects: ${scenes.map((s, si) => `${s.name} ${pct(sceneAct[si])}`).join(', ')} → "${scenes[top].name}"`);
  // top down: the woken scene activates all its objects, each primes its cells
  const known2 = Uint8Array.from(known), cue2 = Uint8Array.from(cue); for (const o of scenes[top].objects) for (const [i, v] of o.sa) if (!known[i]) { known2[i] = 1; cue2[i] = v; }
  seed = 23; const T = complete(cue2, known2, learnt);
  say(`  up to the scene, then down to all its objects, then local filling: ${pct(score(T.im, known))} of hidden pixels right; ${perObject(T.im)}`);
  record('Half hidden', 'Up to the scene, down to its objects, then local filling', known, T, `woke: ${up.map((x) => x.name).join(', ')}; scene: ${scenes[top].name}`);
}
require('fs').writeFileSync('data.json', JSON.stringify(out));

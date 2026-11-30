// C199 · Random super-assemblies: no objects given. Each super-assembly is a random set of 40 pixels of one scene, each
// with its value and place. They overlap only by chance. Cue one; any super-assembly with at least 10% of its cells
// active wakes and adds its cells; repeat until nothing new wakes (iteration limit 50). Where awake cells disagree about
// a pixel, the majority wins (a tie leaves it unknown). Then C197's local filling. Versions: 10, 40, 160 per scene.
'use strict';
const N = 32, R = 2, SIZE = 40, THETA = Number(process.env.THETA || 0.10);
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
  const im = Uint8Array.from(cue), kn = Uint8Array.from(known), frames = [Array.from(im).map((v, i) => (kn[i] ? v : 2)).join('')];
  let left = kn.reduce((a, b) => a + (b ? 0 : 1), 0), step = 0;
  while (left > 0 && step < 200) {
    let best = -1, list = [];
    for (let i = 0; i < N * N; i++) if (!kn[i]) { const x = i % N, y = (i / N) | 0; let k = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && X >= 0 && Y >= 0 && X < N && Y < N && kn[Y * N + X]) k++; } if (k > best) { best = k; list = [i]; } else if (k === best) list.push(i); }
    for (const i of list) { const x = i % N, y = (i / N) | 0, w = win(im, x, y, kn); let bd = Infinity, cands = []; for (const p of pool) { let d = 0; for (let q = 0; q < w.length && d <= bd; q++) if (w[q] < 2 && w[q] !== p.w[q]) d++; else if (w[q] === 2 && p.w[q] !== 2) d += 0.5; if (d < bd) { bd = d; cands = [p.v]; } else if (d === bd) cands.push(p.v); } im[i] = cands[Math.floor(rnd() * cands.length)]; }
    for (const i of list) kn[i] = 1;
    left -= list.length; step++;
  }
  frames.push(Array.from(im).join(''));
  return { im, frames };
}
const say = console.log, pct = (x) => `${(100 * x).toFixed(0)}%`;
const out = { scene: Array.from(scenes[0][1]).join(''), versions: [] };
for (const M of [10, 40, 160]) {
  seed = 101 + M;
  const sas = []; scenes.forEach(([, im], s) => { for (let k = 0; k < M; k++) { const set = new Set(); while (set.size < SIZE) set.add(Math.floor(rnd() * N * N)); sas.push({ s, cells: [...set].map((i) => [i, im[i]]) }); } });
  const own = sas.map((x, j) => j).filter((j) => sas[j].s === 0);
  const rows = [];
  for (let c = 0; c < 5; c++) {
    const start = own[c];
    const awake = new Set([start]); let rounds = 0, grew = true;
    while (grew && rounds < 50) {
      grew = false; rounds++;
      const act = new Set(); for (const j of awake) for (const [i, v] of sas[j].cells) act.add(i * 2 + v);
      for (let j = 0; j < sas.length; j++) if (!awake.has(j)) { const n = sas[j].cells.filter(([i, v]) => act.has(i * 2 + v)).length; if (n >= THETA * SIZE) { awake.add(j); grew = true; } }
    }
    const votes = new Map(); for (const j of awake) for (const [i, v] of sas[j].cells) { const t = votes.get(i) || [0, 0]; t[v]++; votes.set(i, t); }
    const known = blank(), cue = blank(); let conflicts = 0;
    for (const [i, [z, o]] of votes) { if (z && o) conflicts++; if (z !== o) { known[i] = 1; cue[i] = o > z ? 1 : 0; } }
    seed = 23 + c; const r = complete(cue, known, learnt);
    let ok = 0; for (let i = 0; i < N * N; i++) if (r.im[i] === scenes[0][1][i]) ok++;
    const ownAwake = [...awake].filter((j) => sas[j].s === 0).length, otherAwake = awake.size - ownAwake;
    rows.push({ ownAwake, otherAwake, rounds, primed: known.reduce((a, b) => a + b, 0), conflicts, acc: ok / (N * N), frames: r.frames, known: Array.from(known).join('') });
  }
  const mean = (f) => rows.reduce((a, r) => a + f(r), 0) / rows.length;
  say(`${M} per scene (${sas.length} in all), each ${SIZE} pixels: from one cued super-assembly, ${mean((r) => r.ownAwake).toFixed(1)} of the scene's ${M} woke and ${mean((r) => r.otherAwake).toFixed(1)} of other scenes' (mean over 5 cues); ${mean((r) => r.primed).toFixed(0)} pixels primed (${pct(mean((r) => r.primed) / (N * N))}), ${mean((r) => r.conflicts).toFixed(0)} in conflict; all pixels right after local filling: ${pct(mean((r) => r.acc))} (cues: ${rows.map((r) => pct(r.acc)).join(' ')})`);
  out.versions.push({ M, rows: rows.map((r) => ({ ownAwake: r.ownAwake, otherAwake: r.otherAwake, primed: r.primed, conflicts: r.conflicts, acc: +r.acc.toFixed(3), frames: r.frames })) });
}
require('fs').writeFileSync(`data-${THETA}.json`, JSON.stringify(out));

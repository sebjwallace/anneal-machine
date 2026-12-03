// C315 · A shape that answers back (backlog B-68, 1). See hypothesis.md (written before this ran).
// Tissue on a 128 × 128 space grows out of its own spots (Schnakenberg on the tissue only); the chemistry lives on the grown shape.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { normal } = require('./lab/chem.js');
const W = 128, N = W * W, at = (x, y) => y * W + x, xy = (c) => [c % W, Math.floor(c / W)];
const SEEDS = [1, 2, 3, 4, 5], DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, DT = 0.005, RNOISE = 0.05, INIT = 0.01, EVERY = 20, TARGET = 3000, LIMIT = 400000, R0 = 6; // chosen beforehand
const LEAK = process.env.LEAK === '1' || process.env.FEED === '1'; // Part 2 (disclosed): the second chemical leaks into empty space
const FEED = process.env.FEED === '1', V_OUT = FEED ? Number(process.env.VOUT || 1.8) : 0; // Part 3 (disclosed): the surroundings hold the fuel at 1.8
const ARMS_ALL = { control: { loop: false, G: 0.05, gamma: 1 }, 'loop-g1': { loop: true, G: 0.05, gamma: 1 }, 'loop-g2': { loop: true, G: 0.05, gamma: 2 }, 'loop-fast': { loop: true, G: 0.2, gamma: 1 } };
const ARMS = FEED ? { 'feed-g1': ARMS_ALL['loop-g1'], 'feed-g2': ARMS_ALL['loop-g2'] } : LEAK ? { 'leak-g1': ARMS_ALL['loop-g1'], 'leak-g2': ARMS_ALL['loop-g2'] } : ARMS_ALL;
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const NB4 = Array.from({ length: N }, (_, c) => { const [x, y] = xy(c), l = []; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < W) l.push(at(X, Y)); } return Int32Array.from(l); });

function grow(seed, arm) {
  const r = makeRandom(7000001 + seed * 1000), gr = makeRandom(7010001 + seed * 1000);
  const tissue = new Uint8Array(N), u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) g[c] = arm.gamma * (1 + RNOISE * normal(r)); // each place's own rate
  let cells = [];
  for (let c = 0; c < N; c++) { const [x, y] = xy(c); if ((x - 64) ** 2 + (y - 64) ** 2 <= R0 * R0) { tissue[c] = 1; cells.push(c); u[c] = A0 + B0 + INIT * normal(r); v[c] = B0 / (A0 + B0) ** 2 + INIT * normal(r); } }
  let t = 0; const snaps = [];
  while (cells.length < TARGET && t < LIMIT) { // bounded
    t++;
    for (const c of cells) { let su = 0, sv = 0; for (const j of NB4[c]) { if (tissue[j]) { su += u[j] - u[c]; sv += v[j] - v[c]; } else if (LEAK) sv += V_OUT - v[c]; } lu[c] = su; lv[c] = sv; }
    for (const c of cells) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (A0 - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); }
    if (t % EVERY === 0) {
      const mu = mean(cells.map((c) => u[c])), born = [];
      const edge = new Set(); for (const c of cells) for (const j of NB4[c]) if (!tissue[j]) edge.add(j);
      for (const e of edge) {
        let best = -1; for (const j of NB4[e]) if (tissue[j] && (best < 0 || u[j] > u[best])) best = j;
        const p = arm.loop ? (u[best] > mu ? arm.G : 0) : arm.G / 4;
        if (gr.next() < p) born.push([e, best]);
      }
      for (const [e, par] of born) { tissue[e] = 1; u[e] = u[par]; v[e] = v[par]; cells.push(e); }
      if ([600, 1200, 2000].some((a) => cells.length >= a && !snaps.find((s) => s.at === a))) { const a = [600, 1200, 2000].find((x) => cells.length >= x && !snaps.find((s) => s.at === x)); snaps.push({ at: a, tissue: Uint8Array.from(tissue), u: Float64Array.from(u) }); }
    }
  }
  return { tissue, u, cells, t, snaps };
}
function measures(res) {
  const { tissue, u, cells } = res; let per = 0; for (const c of cells) for (const j of NB4[c]) if (!tissue[j]) per++;
  for (const c of cells) { const [x, y] = xy(c); if (x === 0 || y === 0 || x === W - 1 || y === W - 1) per++; }
  const cx = mean(cells.map((c) => xy(c)[0])), cy = mean(cells.map((c) => xy(c)[1])), rmax = Math.max(...cells.map((c) => Math.hypot(xy(c)[0] - cx, xy(c)[1] - cy)));
  // arms: pieces of tissue on the ring at 70% of the furthest reach (cells within ±1 of that radius), joined along the ring
  const ring = cells.filter((c) => Math.abs(Math.hypot(xy(c)[0] - cx, xy(c)[1] - cy) - 0.7 * rmax) <= 1), inRing = new Set(ring), seen = new Set(); let arms = 0;
  for (const c of ring) { if (seen.has(c)) continue; arms++; const st = [c]; seen.add(c); while (st.length) { const k = st.pop(), [x, y] = xy(k); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const j = at(x + dx, y + dy); if (inRing.has(j) && !seen.has(j)) { seen.add(j); st.push(j); } } } }
  let tips = 0; for (const c of cells) { const [x, y] = xy(c); let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < W && tissue[at(X, Y)]) n++; } if (n === 1) tips++; }
  const mu = mean(cells.map((c) => u[c])); let spots = 0; const sn = new Set(); for (const c of cells) { if (sn.has(c) || u[c] <= mu) continue; spots++; const st = [c]; sn.add(c); while (st.length) { const k = st.pop(); for (const j of NB4[k]) if (tissue[j] && u[j] > mu && !sn.has(j)) { sn.add(j); st.push(j); } } }
  return { area: cells.length, compact: per * per / cells.length, arms, tips, spots, rmax };
}
function png(name, items, scale = 3, gap = 8) {
  const PW = W * scale, Wd = items.length * PW + (items.length - 1) * gap, h = W * scale, buf = Buffer.alloc(Wd * h * 3, 255);
  items.forEach(({ tissue, u }, k) => {
    const vals = []; for (let c = 0; c < N; c++) if (tissue[c]) vals.push(u[c]); const lo = Math.min(...vals), hi = Math.max(...vals);
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < PW; X++) { const c = at(Math.floor(X / scale), Math.floor(Y / scale)), o = (Y * Wd + k * (PW + gap) + X) * 3; let col = [0xf6, 0xf6, 0xf6]; if (tissue[c]) { const t2 = (u[c] - lo) / (hi - lo || 1); col = [Math.round(0xe8 - t2 * (0xe8 - 0x1b)), Math.round(0xd8 - t2 * (0xd8 - 0x4a)), Math.round(0xc0 - t2 * (0xc0 - 0x8a))]; } buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; }
  });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${Wd} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const started = Date.now(), results = {};
say(`C315 · a shape that answers back · ${W} × ${W} space, tissue from a disc of radius ${R0}, Schnakenberg on the tissue only, growth every ${EVERY} steps out of spots (loop) or anywhere at the edge (control), to ${TARGET} cells · 5 seeds`);
for (const [key, arm] of Object.entries(ARMS)) {
  const runs = SEEDS.map((s) => grow(s, arm)), ms = runs.map(measures);
  say(`  ${key.padEnd(10)}: steps ${runs.map((r) => r.t).join(', ')} · area ${ms.map((m) => m.area).join(', ')} · compactness ${ms.map((m) => m.compact.toFixed(0)).join(', ')} (mean ${mean(ms.map((m) => m.compact)).toFixed(0)}, spread ${sd(ms.map((m) => m.compact)).toFixed(0)}) · arms ${ms.map((m) => m.arms).join(', ')} · tips ${ms.map((m) => m.tips).join(', ')} · spots ${ms.map((m) => m.spots).join(', ')} · furthest reach ${ms.map((m) => m.rmax.toFixed(0)).join(', ')}`);
  results[key] = ms;
  png(`shapes-${key}`, runs);
  if (['loop-g1', 'loop-g2', 'leak-g1', 'leak-g2', 'feed-g1', 'feed-g2'].includes(key)) png(`growth-${key}`, [...runs[0].snaps, runs[0]]);
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, FEED ? `out-part3-v${V_OUT}.txt` : LEAK ? 'out-part2.txt' : 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, FEED ? `results-part3-v${V_OUT}.json` : LEAK ? 'results-part2.json' : 'results.json'), JSON.stringify(results, null, 1));

// C316 · Size and tips (backlog B-68, 1). See hypothesis.md (written before this ran) and calibrate.txt (Part B's γ, before the main runs).
// Part A: C315's closed-loop bodies cut and left to regrow. Part B: Gierer–Meinhardt on growing tissue, the inhibitor leaking at the edge or not.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { normal } = require('./lab/chem.js');
const W = 128, N = W * W, at = (x, y) => y * W + x, xy = (c) => [c % W, Math.floor(c / W)];
const SEEDS = [1, 2, 3, 4, 5], DT = 0.005, RNOISE = 0.05, INIT = 0.01, EVERY = 20, G = 0.05, TARGET = 3000, LIMIT = 400000, R0 = 6, CUT = 0.3;
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const NB4 = Array.from({ length: N }, (_, c) => { const [x, y] = xy(c), l = []; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < W) l.push(at(X, Y)); } return Int32Array.from(l); });

// the two chemistries; p = activator, q = second substance; 'leak' drains q into empty space
const CHEM = {
  schnakenberg: { D: [1, 40], init: () => [1, 0.9], react: (p, q, g) => { const ppq = p * p * q; return [g * (0.1 - p + ppq), g * (0.9 - ppq)]; } },
  gm: { D: [1, 30], init: () => [1.5, 1.5], react: (p, q, g) => { const pp = p * p; return [g * (pp / (q * (1 + 0.01 * pp)) - p), g * (pp - 1.5 * q)]; } },
};
function makeBody(seed, chem, gamma) {
  const r = makeRandom(7000001 + seed * 1000), gr = makeRandom(7010001 + seed * 1000); // C315's streams
  const tissue = new Uint8Array(N), p = new Float64Array(N), q = new Float64Array(N), g = new Float64Array(N);
  for (let c = 0; c < N; c++) g[c] = gamma * (1 + RNOISE * normal(r));
  const cells = []; const [p0, q0] = chem.init();
  for (let c = 0; c < N; c++) { const [x, y] = xy(c); if ((x - 64) ** 2 + (y - 64) ** 2 <= R0 * R0) { tissue[c] = 1; cells.push(c); p[c] = (chem === CHEM.schnakenberg ? 0.1 + 0.9 : p0) + INIT * normal(r); q[c] = (chem === CHEM.schnakenberg ? 0.9 / 1 : q0) + INIT * normal(r); } }
  return { tissue, p, q, g, cells, gr, chem, t: 0 };
}
function run(b, steps, { leak = false, target = TARGET } = {}) {
  const { tissue, p, q, g, chem } = b, lp = new Float64Array(N), lq = new Float64Array(N);
  let s = 0;
  while (s < steps && b.cells.length < target) { // bounded
    s++; b.t++;
    for (const c of b.cells) { let sp = 0, sq = 0; for (const j of NB4[c]) { if (tissue[j]) { sp += p[j] - p[c]; sq += q[j] - q[c]; } else if (leak) sq -= q[c]; } lp[c] = sp; lq[c] = sq; }
    for (const c of b.cells) { const [dp, dq] = chem.react(p[c], q[c], g[c]); p[c] += DT * (chem.D[0] * lp[c] + dp); q[c] += DT * (chem.D[1] * lq[c] + dq); if (!(p[c] >= 0)) p[c] = 0; if (!(q[c] > 1e-6)) q[c] = 1e-6; }
    if (b.t % EVERY === 0) {
      const mp = mean(b.cells.map((c) => p[c])), edge = new Set(), born = [];
      for (const c of b.cells) for (const j of NB4[c]) if (!tissue[j]) edge.add(j);
      for (const e of edge) { let best = -1; for (const j of NB4[e]) if (tissue[j] && (best < 0 || p[j] > p[best])) best = j; if (p[best] > mp && b.gr.next() < G) born.push([e, best]); }
      for (const [e, par] of born) { tissue[e] = 1; p[e] = p[par]; q[e] = q[par]; b.cells.push(e); }
    }
  }
  return b;
}
function measures(b) {
  const { tissue, p, cells } = b; let per = 0; for (const c of cells) for (const j of NB4[c]) if (!tissue[j]) per++;
  const cx = mean(cells.map((c) => xy(c)[0])), cy = mean(cells.map((c) => xy(c)[1])), rmax = Math.max(...cells.map((c) => Math.hypot(xy(c)[0] - cx, xy(c)[1] - cy)));
  const ring = cells.filter((c) => Math.abs(Math.hypot(xy(c)[0] - cx, xy(c)[1] - cy) - 0.7 * rmax) <= 1), inRing = new Set(ring), seen = new Set(); let arms = 0;
  for (const c of ring) { if (seen.has(c)) continue; arms++; const st = [c]; seen.add(c); while (st.length) { const k = st.pop(), [x, y] = xy(k); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const j = at(x + dx, y + dy); if (inRing.has(j) && !seen.has(j)) { seen.add(j); st.push(j); } } } }
  let tips = 0; for (const c of cells) { const [x, y] = xy(c); let n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < W && tissue[at(X, Y)]) n++; } if (n === 1) tips++; }
  const mp = mean(cells.map((c) => p[c])); let spots = 0; const sn = new Set(); for (const c of cells) { if (sn.has(c) || !(p[c] > mp)) continue; spots++; const st = [c]; sn.add(c); while (st.length) { const k = st.pop(); for (const j of NB4[k]) if (tissue[j] && p[j] > mp && !sn.has(j)) { sn.add(j); st.push(j); } } }
  return { area: cells.length, compact: per * per / cells.length, arms, tips, spots, rmax, cx };
}
function png(name, items, scale = 3, gap = 8) {
  const PW = W * scale, Wd = items.length * PW + (items.length - 1) * gap, h = W * scale, buf = Buffer.alloc(Wd * h * 3, 255);
  items.forEach(({ tissue, p }, k) => {
    const vals = []; for (let c = 0; c < N; c++) if (tissue[c]) vals.push(p[c]); const lo = Math.min(...vals), hi = Math.max(...vals);
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < PW; X++) { const c = at(Math.floor(X / scale), Math.floor(Y / scale)), o = (Y * Wd + k * (PW + gap) + X) * 3; let col = [0xf6, 0xf6, 0xf6]; if (tissue[c]) { const t2 = (p[c] - lo) / (hi - lo || 1); col = [Math.round(0xe8 - t2 * (0xe8 - 0x1b)), Math.round(0xd8 - t2 * (0xd8 - 0x4a)), Math.round(0xc0 - t2 * (0xc0 - 0x8a))]; } buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; }
  });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${Wd} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const snap = (b) => ({ tissue: Uint8Array.from(b.tissue), p: Float64Array.from(b.p) });
const started = Date.now(), results = { A: {}, B: {} };
const PART = process.env.PART || 'AB';

if (PART.includes('A')) {
  say(`C316 Part A · C315's closed loop (Schnakenberg), grown to its stop, cut (cells beyond ${CUT} of the furthest reach to the right of the centre removed), then ${LIMIT} more steps`);
  for (const gamma of [1, 2]) {
    const rows = [], pics = [];
    for (const seed of SEEDS) {
      const b = run(makeBody(seed, CHEM.schnakenberg, gamma), LIMIT), m0 = measures(b), before = snap(b);
      const keep = b.cells.filter((c) => xy(c)[0] - m0.cx <= CUT * m0.rmax); for (const c of b.cells) if (!keep.includes(c)) b.tissue[c] = 0; b.cells = keep;
      const m1 = measures(b), cutSnap = snap(b);
      run(b, LIMIT); const m2 = measures(b);
      rows.push({ seed, before: m0.area, cut: m1.area, after: m2.area, spotsBefore: m0.spots, spotsAfter: m2.spots, back: Math.abs(m2.area - m0.area) / m0.area <= 0.2 });
      if (seed <= 2) pics.push(before, cutSnap, snap(b));
    }
    say(`  γ ${gamma}: area before / after the cut / at the end: ${rows.map((x) => `${x.before}/${x.cut}/${x.after}`).join(', ')} · back within 20% in ${rows.filter((x) => x.back).length} of 5 · spots before → end: ${rows.map((x) => `${x.spotsBefore}→${x.spotsAfter}`).join(', ')}`);
    results.A[gamma] = rows; png(`cut-regrow-g${gamma}`, pics, 2, 6);
  }
}
if (PART.includes('B')) {
  say('');
  say(`C316 Part B · Gierer–Meinhardt (γ 1, from the calibration: about 11 cells apart) on growing tissue, the inhibitor leaking into empty space or not; growth out of peaks; to ${TARGET} cells or ${LIMIT} steps`);
  for (const leak of [true, false]) {
    const runs = SEEDS.map((s) => run(makeBody(s, CHEM.gm, 1), LIMIT, { leak })), ms = runs.map(measures);
    say(`  ${leak ? 'leak   ' : 'no leak'}: steps ${runs.map((b) => b.t).join(', ')} · area ${ms.map((m) => m.area).join(', ')} · compactness ${ms.map((m) => m.compact.toFixed(0)).join(', ')} · arms ${ms.map((m) => m.arms).join(', ')} · tips ${ms.map((m) => m.tips).join(', ')} · peaks ${ms.map((m) => m.spots).join(', ')} · furthest reach ${ms.map((m) => m.rmax.toFixed(0)).join(', ')}`);
    results.B[leak ? 'leak' : 'noleak'] = ms; png(`gm-${leak ? 'leak' : 'noleak'}`, runs);
  }
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out${PART === 'AB' ? '' : '-' + PART}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results${PART === 'AB' ? '' : '-' + PART}.json`), JSON.stringify(results, null, 1));

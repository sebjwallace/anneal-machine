// C311 · Growing while patterning (backlog B-61). See hypothesis.md (written before this ran).
// A 64-tall sheet growing at its right edge, one column at a time (copies of the edge). Part A: clocks with a front made by the tip.
// Part B: Schnakenberg spots on the growing sheet.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { normal } = require('./lab/chem.js');

const H = 64, WMAX = 64, N = WMAX * H, at = (x, y) => y * WMAX + x;
const SEEDS = [1, 2, 3, 4, 5];
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
// the Laplacian on the active width w (zero flux at all edges, the right edge at x = w − 1)
function lap(f, w, outArr) {
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    const c = at(x, y), l = f[at(Math.max(0, x - 1), y)], r = f[at(Math.min(w - 1, x + 1), y)], u = f[at(x, Math.max(0, y - 1))], d = f[at(x, Math.min(H - 1, y + 1))];
    outArr[c] = l + r + u + d - 4 * f[c];
  }
}
const copyColumn = (arr, w) => { for (let y = 0; y < H; y++) arr[at(w, y)] = arr[at(w - 1, y)]; }; // new column w copies column w − 1
function png(name, maps, w = WMAX, scale = 4, gap = 6) {
  const W = maps.length * w * scale + (maps.length - 1) * gap, h = H * scale, buf = Buffer.alloc(W * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < w * scale; x++) { const col = m[at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * W + k * (w * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${W} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}

// ---- Part A ----
const PERIOD = 200, OMEGA = 2 * Math.PI / PERIOD, FNOISE = 0.05, K = 0.02, TIP_DECAY = 1 / 16, FSUB = 5, FDT = 0.2, THR = Math.exp(-1), START_W = 4; // chosen beforehand
function partA(seed, every) {
  const r = makeRandom(6700001 + seed * 1000), theta = new Float64Array(N), freq = new Float64Array(N), frozen = new Uint8Array(N), F = new Float64Array(N), L = new Float64Array(N);
  for (let c = 0; c < N; c++) freq[c] = OMEGA * (1 + FNOISE * normal(r)); // each cell's own (drawn for every place; a new cell takes its place's draw)
  let w = START_W, t = 0;
  const tipF = () => { for (let s = 0; s < FSUB; s++) { lap(F, w, L); for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const c = at(x, y); F[c] = x === w - 1 ? 1 : F[c] + FDT * (L[c] - TIP_DECAY * F[c]); } } };
  for (let k = 0; k < 200; k++) tipF(); // the tip's signal settles on the starting sheet
  const LIMIT = 64 * every + 2000;
  while (t < LIMIT) { // bounded
    t++;
    if (t % every === 0 && w < WMAX) { copyColumn(theta, w); copyColumn(F, w); w++; }
    tipF();
    const old = Float64Array.from(theta);
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
      const c = at(x, y); if (frozen[c]) continue;
      if (F[c] < THR) { frozen[c] = 1; continue; }
      let p = 0; for (const [X, Y] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) if (X >= 0 && X < w && Y >= 0 && Y < H) p += Math.sin(old[at(X, Y)] - old[c]);
      theta[c] = old[c] + freq[c] + K * p;
    }
    if (w === WMAX && t > 64 * every + 400) break;
  }
  const ident = Uint8Array.from(theta, (v) => (Math.cos(v) >= 0 ? 0 : 1)), frozenTo = Math.max(...[...Array(WMAX).keys()].filter((x) => [...Array(H).keys()].every((y) => frozen[at(x, y)])), 0);
  return { ident, frozen, frozenTo };
}
function stripeReadings(id, x1) {
  const perRow = [], widths = [];
  for (let y = 0; y < H; y++) { let n = 1, wd = 1; for (let x = 1; x <= x1; x++) { if (id[at(x, y)] !== id[at(x - 1, y)]) { n++; widths.push(wd); wd = 1; } else wd++; } perRow.push(n); }
  const st = []; for (let x = 0; x <= x1; x++) { let a = 0; for (let y = 0; y < H; y++) a += id[at(x, y)]; st.push(Math.max(a, H - a) / H); }
  return { stripes: mean(perRow), width: mean(widths.slice(1)), widthCV: sd(widths) / mean(widths), straight: mean(st) };
}
const started = Date.now(), results = { A: {}, B: {} };
say(`C311 · growing while patterning · a sheet ${H} tall growing at its right edge to ${WMAX} wide, new columns copying the edge`);
say('');
say(`Part A · clocks (period ${PERIOD}, ±${100 * FNOISE}%, started together, K ${K}); the tip makes F (decay length 4); a clock stops for good where F < ${THR.toFixed(2)}; start ${START_W} wide`);
const picsA = [];
for (const every of [20, 10]) {
  const runs = SEEDS.map((s) => partA(s, every)), x1 = Math.min(...runs.map((r) => r.frozenTo)), rd = runs.map((r) => stripeReadings(r.ident, x1));
  const agree = mean(pairs.map(([i, j]) => { let n = 0, m = 0; for (let y = 0; y < H; y++) for (let x = 0; x <= x1; x++) { m++; n += runs[i].ident[at(x, y)] === runs[j].ident[at(x, y)]; } return n / m; }));
  say(`  a column every ${every} steps (${(1 / every).toFixed(2)} a step; predicted stripe width ${((1 / every) * PERIOD / 2).toFixed(0)} cells): frozen columns 0 to ${x1} · stripes per row ${mean(rd.map((x) => x.stripes)).toFixed(1)} · width ${mean(rd.map((x) => x.width)).toFixed(1)} (CV ${mean(rd.map((x) => x.widthCV)).toFixed(2)}) · straightness ${mean(rd.map((x) => x.straight)).toFixed(2)} · agreement between seeds ${(100 * agree).toFixed(1)}%`);
  results.A[every] = { x1, readings: rd, agree };
  picsA.push(Array.from(runs[0].ident, (v, c) => (runs[0].frozen[c] ? (v ? [0xf4, 0xf4, 0xf4] : [0x25, 0x7d, 0xe0]) : [0xf4, 0xa0, 0x60])));
}
png('part-a', picsA);

// ---- Part B ----
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, GAMMA = 1, DT = 0.005, RNOISE = 0.05, INIT = 0.01, SETTLE = 20000, NEAR = 3, START_B = 16;
function spots(f) {
  const m = mean(Array.from(f)), seen = new Uint8Array(N), list = [];
  for (let c = 0; c < N; c++) {
    if (seen[c] || f[c] <= m) continue;
    const cells = [c]; seen[c] = 1; const st = [c];
    while (st.length) { const k = st.pop(), x = k % WMAX, y = Math.floor(k / WMAX); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= WMAX || Y >= H) continue; const j = at(X, Y); if (!seen[j] && f[j] > m) { seen[j] = 1; st.push(j); cells.push(j); } } }
    list.push({ x: mean(cells.map((k) => k % WMAX)), y: mean(cells.map((k) => Math.floor(k / WMAX))) });
  }
  return list;
}
const samePlace = (P, Q) => (P.length ? mean(P.map((p) => (Q.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0))) : 0);
function partB(seed, every) {
  const r = makeRandom(6520001 + seed * 1000), u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA * (1 + RNOISE * normal(r)); u[c] = A0 + B0 + INIT * normal(r); v[c] = B0 / (A0 + B0) ** 2 + INIT * normal(r); } // C306's draws for the full sheet
  let w = every ? START_B : WMAX;
  const counts = [], snaps = [];
  const total = (every ? (WMAX - START_B) * every : 0) + SETTLE;
  for (let t = 1; t <= total; t++) { // fixed steps
    if (every && t % every === 0 && w < WMAX) { copyColumn(u, w); copyColumn(v, w); w++; }
    lap(u, w, lu); lap(v, w, lv);
    for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const c = at(x, y), uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (A0 - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); }
    if (every && t % (every * 8) === 0 && w < WMAX) { const view = Float64Array.from(u, (val, c) => (c % WMAX < w ? val : 0)); counts.push(`${w}:${spots(view).filter((p) => p.x < w).length}`); if (snaps.length < 4 && t % (every * 16) === 0) snaps.push(Float64Array.from(u, (val, c) => (c % WMAX < w ? val : NaN))); }
  }
  return { u, counts, snaps };
}
const fieldMap = (f) => { const vals = Array.from(f).filter((x) => !Number.isNaN(x)), lo = Math.min(...vals), hi = Math.max(...vals); return Array.from(f, (val) => { if (Number.isNaN(val)) return [0xee, 0xee, 0xee]; const tt = (val - lo) / (hi - lo || 1); return [Math.round(255 - tt * (255 - 0x1b)), Math.round(255 - tt * (255 - 0x64)), Math.round(255 - tt * (255 - 0xbe))]; }); };
say('');
say(`Part B · Schnakenberg spots (γ ${GAMMA}, about 12 cells apart) on a sheet growing from ${START_B} to ${WMAX} columns, then ${SETTLE} steps; 5 seeds`);
for (const every of [0, 100, 500, 2000]) {
  const runs = SEEDS.map((s) => partB(s, every)), sp = runs.map((r) => spots(r.u));
  const cr = pairs.map(([i, j]) => corr(Array.from(runs[i].u), Array.from(runs[j].u))), same = pairs.map(([i, j]) => (samePlace(sp[i], sp[j]) + samePlace(sp[j], sp[i])) / 2);
  const crThirds = [0, 1, 2].map((tq) => mean(pairs.map(([i, j]) => { const idx = []; for (let c = 0; c < N; c++) if (Math.floor((c % WMAX) / 21.34) === tq) idx.push(c); return corr(idx.map((c) => runs[i].u[c]), idx.map((c) => runs[j].u[c])); })));
  const label = every ? `a column every ${every} steps` : 'fixed sheet (C306)';
  say(`  ${label.padEnd(26)}: spots ${sp.map((s) => s.length).join(', ')} · field correlation between seeds ${mean(cr).toFixed(2)} (thirds, first-grown → last: ${crThirds.map((v) => v.toFixed(2)).join(', ')}) · spots in the same place ${(100 * mean(same)).toFixed(1)}%${every ? ` · spots during growth (width:count), seed 1: ${runs[0].counts.join(' ')}` : ''}`);
  results.B[every] = { corr: mean(cr), crThirds, same: mean(same), counts: sp.map((s) => s.length) };
  png(`part-b-${every || 'fixed'}`, runs.map((r) => fieldMap(r.u)));
  if (every === 2000) png('part-b-growth-snapshots', runs[0].snaps.map(fieldMap));
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

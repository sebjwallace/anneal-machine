// C274 · Connections that grow. See hypothesis.md.
// node run.js   (then node make-viewer.js)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const SIDE = 64, N = SIDE * SIDE, PER_CELL = 8, TOTAL = N * PER_CELL, HUB = 4 * PER_CELL, SHEETS = 3;
const ALPHAS = [0, 0.5, 1, 1.5, 2], REACHES = [4, 16, 'sheet'], CAPS = [null, 32];
const VIEW = [{ alpha: 0, reach: 4, cap: null }, { alpha: 1, reach: 4, cap: null }, { alpha: 2, reach: 4, cap: null }, { alpha: 2, reach: 4, cap: 32 }, { alpha: 2, reach: 16, cap: null }];
const out = [], results = [], viewer = { side: SIDE, maps: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);
const disc = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), l = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) l.push(cellAt(x + dx, y + dy)); return Int32Array.from(l); });
const discs = { 4: disc(4), 16: disc(16) };

// spacing of a 0/1 map (as C270 to C273)
function spacing(map) {
  const m = mean(Array.from(map)), re = new Float64Array(N), im = new Float64Array(N);
  for (let c = 0; c < N; c++) re[c] = map[c] - m;
  const cos = Array.from({ length: SIDE }, (_, k) => Math.cos(2 * Math.PI * k / SIDE)), sin = Array.from({ length: SIDE }, (_, k) => Math.sin(2 * Math.PI * k / SIDE));
  const dft = (step) => { for (let line = 0; line < SIDE; line++) { const base = step === 1 ? line * SIDE : line, rr = new Float64Array(SIDE), ii = new Float64Array(SIDE); for (let k = 0; k < SIDE; k++) { let sr = 0, si = 0; for (let n = 0; n < SIDE; n++) { const idx = base + n * step, a = (k * n) % SIDE; sr += re[idx] * cos[a] + im[idx] * sin[a]; si += im[idx] * cos[a] - re[idx] * sin[a]; } rr[k] = sr; ii[k] = si; } for (let k = 0; k < SIDE; k++) { re[base + k * step] = rr[k]; im[base + k * step] = ii[k]; } } };
  dft(1); dft(SIDE);
  const ring = new Float64Array(33), cnt = new Float64Array(33);
  for (let ky = 0; ky < SIDE; ky++) for (let kx = 0; kx < SIDE; kx++) { const fx = kx > 32 ? kx - 64 : kx, fy = ky > 32 ? ky - 64 : ky, k = Math.round(Math.hypot(fx, fy)); if (k >= 1 && k <= 32) { ring[k] += re[ky * SIDE + kx] ** 2 + im[ky * SIDE + kx] ** 2; cnt[k]++; } }
  let best = 1; const avg = []; for (let k = 1; k <= 32; k++) { avg[k] = ring[k] / cnt[k]; if (avg[k] > avg[best]) best = k; }
  const all = mean(avg.slice(1)); return { wavelength: SIDE / best, prominence: all ? avg[best] / all : 0 };
}
// a Fenwick tree over weights, for picking from the whole sheet in proportion to weight
function fenwick(n) {
  const t = new Float64Array(n + 1), w = new Float64Array(n);
  return {
    set(i, v) { const d = v - w[i]; w[i] = v; for (let j = i + 1; j <= n; j += j & -j) t[j] += d; },
    total() { let s = 0; for (let j = n; j > 0; j -= j & -j) s += t[j]; return s; },
    find(x) { let pos = 0, step = 1; while (step * 2 <= n) step *= 2; for (; step; step >>= 1) if (pos + step <= n && t[pos + step] <= x) { pos += step; x -= t[pos]; } return Math.min(pos, n - 1); },
    weight(i) { return w[i]; },
  };
}

function grow(alpha, reach, cap, random) {
  const indeg = new Int32Array(N), out = Array.from({ length: N }, () => new Set());
  const weight = (j) => (cap !== null && indeg[j] >= cap ? 0 : (indeg[j] + 1) ** alpha);
  const tree = reach === 'sheet' ? fenwick(N) : null;
  if (tree) for (let j = 0; j < N; j++) tree.set(j, weight(j));
  let made = 0;
  for (let attempt = 0; made < TOTAL && attempt < TOTAL * 4; attempt++) { // iteration limit
    const i = random.below(N);
    let j = -1;
    if (tree) {
      for (let tries = 0; tries < 50 && j < 0; tries++) { const total = tree.total(); if (total <= 0) break; const k = tree.find(random.next() * total); if (k !== i && !out[i].has(k) && tree.weight(k) > 0) j = k; } // iteration limit
    } else {
      const cand = discs[reach][i]; let total = 0;
      for (const k of cand) if (!out[i].has(k)) total += weight(k);
      if (total > 0) { let x = random.next() * total; for (const k of cand) { if (out[i].has(k)) continue; x -= weight(k); if (x <= 0) { j = k; break; } } if (j < 0) for (let q = cand.length - 1; q >= 0; q--) if (!out[i].has(cand[q]) && weight(cand[q]) > 0) { j = cand[q]; break; } }
    }
    if (j < 0) continue;
    out[i].add(j); indeg[j]++; made++;
    if (tree) tree.set(j, weight(j));
  }
  return { indeg, out, made };
}
function shape(out, random) {
  const nb = Array.from({ length: N }, () => new Set());
  for (let i = 0; i < N; i++) for (const j of out[i]) { nb[i].add(j); nb[j].add(i); }
  // clustering: sampled cells, sampled pairs of their partners
  const cl = [];
  for (let s = 0; s < 400; s++) {
    const c = random.below(N), p = [...nb[c]]; if (p.length < 2) continue;
    let hit = 0, tot = 0; for (let q = 0; q < 60; q++) { const a = p[random.below(p.length)], b = p[random.below(p.length)]; if (a === b) continue; tot++; if (nb[a].has(b)) hit++; }
    if (tot) cl.push(hit / tot);
  }
  // steps apart: breadth-first from sampled cells
  const dists = [];
  for (let s = 0; s < 20; s++) {
    const src = random.below(N), d = new Int32Array(N).fill(-1); d[src] = 0; const q = [src];
    for (let h = 0; h < q.length; h++) { const a = q[h]; for (const b of nb[a]) if (d[b] < 0) { d[b] = d[a] + 1; q.push(b); } }
    let sum = 0, n = 0; for (let c = 0; c < N; c++) if (d[c] > 0) { sum += d[c]; n++; } if (n) dists.push(sum / n);
  }
  return { clustering: mean(cl), steps: mean(dists) };
}

say(`C274 · connections that grow · 64 × 64 wrapping sheet, no connections at the start; ${TOTAL} connections added one at a time (${PER_CELL} per cell on average): a random cell picks a partner within reach R, chance ∝ (connections it receives + 1)^α, none over the cap; ${SHEETS} sheets; hubs receive ${HUB}+`);
say(`per row: most received · top 1% share · receiving none · hubs (spacing, prominence) · hub-to-hub share (chance) · clustering · steps apart`);
const started = Date.now();
for (const reach of REACHES) for (const cap of CAPS) {
  say();
  say(`reach ${reach}, cap ${cap ?? 'none'}:`);
  for (const alpha of ALPHAS) {
    const rows = [];
    for (let sheet = 0; sheet < SHEETS; sheet++) {
      const random = makeRandom(4400000 + sheet * 1000 + ALPHAS.indexOf(alpha) * 100 + REACHES.indexOf(reach) * 10 + (cap ? 1 : 0));
      const { indeg, out: links, made } = grow(alpha, reach, cap, random);
      const sorted = [...indeg].sort((a, b) => b - a), top = sorted.slice(0, Math.ceil(N / 100)).reduce((a, b) => a + b, 0) / made;
      const hubs = new Uint8Array(N); let nh = 0; for (let c = 0; c < N; c++) if (indeg[c] >= HUB) { hubs[c] = 1; nh++; }
      let fromHubs = 0, toHubs = 0; for (let c = 0; c < N; c++) if (hubs[c]) for (const j of links[c]) { fromHubs++; if (hubs[j]) toHubs++; }
      const sp = nh >= 2 ? spacing(hubs) : { wavelength: 0, prominence: 0 };
      rows.push({ made, max: sorted[0], top, none: indeg.filter((d) => d === 0).length, hubs: nh, ...sp, hubToHub: fromHubs ? toHubs / fromHubs : 0, hubChance: nh / N, ...shape(links, random) });
      const v = VIEW.find((x) => x.alpha === alpha && x.reach === reach && x.cap === cap);
      if (v && sheet === 0) viewer.maps.push({ alpha, reach, cap, indeg: Array.from(indeg) });
    }
    const m = (k) => mean(rows.map((r) => r[k]));
    results.push({ alpha, reach, cap, rows });
    say(`  α ${String(alpha).padEnd(3)} | most ${rows.map((r) => r.max).join('/').padEnd(14)} · top 1% ${pct(m('top'))} · none ${m('none').toFixed(0).padStart(4)} · hubs ${rows.map((r) => r.hubs).join('/').padEnd(12)} (${rows.map((r) => (r.hubs >= 2 ? `${r.wavelength.toFixed(1)}:${r.prominence.toFixed(1)}` : '–')).join(', ')}) · hub-to-hub ${pct(m('hubToHub'))} (${pct(m('hubChance'))}) · clustering ${m('clustering').toFixed(3)} · steps ${m('steps').toFixed(2)}${rows.some((r) => r.made < TOTAL) ? ` · made ${rows.map((r) => r.made).join('/')}` : ''}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, 'viewer-data.json'), JSON.stringify(viewer));

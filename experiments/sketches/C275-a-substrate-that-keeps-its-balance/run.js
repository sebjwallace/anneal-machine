// C275 · A substrate that keeps its balance. See hypothesis.md.
// TARGET=off node run.js ; TARGET=0.05 node run.js ; TARGET=0.1 node run.js ; TARGET=0.2 node run.js   (then node make-viewer.js)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE } = require('./sheet.js');

const TARGET = process.env.TARGET || 'off';
const N = SIDE * SIDE, ENCOURAGE = 2, T_START = 0.25, TEMP = 0.3, START_ON = 0.2, REACH = 4;
const BETAS = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45], SPEEDS = TARGET === 'off' ? [0] : [0.01, 0.05], RUNS = 2;
const AVG = 0.01, BOUND = 10, SETTLE = 1500, WIPE_END = 2000, END = 2500, FRAME_EVERY = 10;
const VIEW = { betas: [0.1, 0.35], target: '0.1', speed: 0.01 };
const out = [], results = [], viewer = { side: SIDE, every: FRAME_EVERY, runs: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const within = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), list = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE)); return Int32Array.from(list); });
const near2 = within(ENCOURAGE), rivalsWithin = within(REACH);
const dist = (a, b) => { const dx = Math.min(Math.abs(a % SIDE - b % SIDE), SIDE - Math.abs(a % SIDE - b % SIDE)), dy = Math.min(Math.abs(Math.floor(a / SIDE) - Math.floor(b / SIDE)), SIDE - Math.abs(Math.floor(a / SIDE) - Math.floor(b / SIDE))); return Math.hypot(dx, dy); };

function makeSheet() {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N);
  sub.seal();
  for (let c = 0; c < N; c++) sub.addGate(c, [...near2[c]]);
  return sub;
}
// patches: groups of on cells touching (8 ways)
function patches(on) {
  const seen = new Uint8Array(N), sizes = [];
  for (let c = 0; c < N; c++) {
    if (!on[c] || seen[c]) continue;
    let size = 0; const stack = [c]; seen[c] = 1;
    while (stack.length) { const a = stack.pop(); size++; const x = a % SIDE, y = Math.floor(a / SIDE); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const b = ((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE); if (on[b] && !seen[b]) { seen[b] = 1; stack.push(b); } } }
    sizes.push(size);
  }
  return sizes;
}
// spacing: the strongest repeat distance (radially averaged power of the on map, minus its mean); prominence = peak / mean over k 1..32
function spacing(on) {
  const m = mean(Array.from(on)), re = new Float64Array(N), im = new Float64Array(N);
  for (let c = 0; c < N; c++) re[c] = on[c] - m;
  const cos = Array.from({ length: SIDE }, (_, k) => Math.cos(2 * Math.PI * k / SIDE)), sin = Array.from({ length: SIDE }, (_, k) => Math.sin(2 * Math.PI * k / SIDE));
  const dft = (rIn, iIn, stride, step) => { // in-place 1D DFTs along rows (stride 1) or columns
    for (let line = 0; line < SIDE; line++) {
      const base = step === 1 ? line * SIDE : line, rr = new Float64Array(SIDE), ii = new Float64Array(SIDE);
      for (let k = 0; k < SIDE; k++) { let sr = 0, si = 0; for (let n = 0; n < SIDE; n++) { const idx = base + n * step, a = (k * n) % SIDE; sr += rIn[idx] * cos[a] + iIn[idx] * sin[a]; si += iIn[idx] * cos[a] - rIn[idx] * sin[a]; } rr[k] = sr; ii[k] = si; }
      for (let k = 0; k < SIDE; k++) { rIn[base + k * step] = rr[k]; iIn[base + k * step] = ii[k]; }
    }
  };
  dft(re, im, 0, 1); dft(re, im, 0, SIDE);
  const ring = new Float64Array(33), count = new Float64Array(33);
  for (let ky = 0; ky < SIDE; ky++) for (let kx = 0; kx < SIDE; kx++) { const fx = kx > 32 ? kx - 64 : kx, fy = ky > 32 ? ky - 64 : ky, k = Math.round(Math.hypot(fx, fy)); if (k >= 1 && k <= 32) { ring[k] += re[ky * SIDE + kx] ** 2 + im[ky * SIDE + kx] ** 2; count[k]++; } }
  let best = 1; const avg = []; for (let k = 1; k <= 32; k++) { avg[k] = ring[k] / count[k]; if (avg[k] > avg[best]) best = k; }
  const all = mean(avg.slice(1));
  return { wavelength: SIDE / best, prominence: all ? avg[best] / all : 0 };
}

say(`C275 · a substrate that keeps its balance · self-balancing ${TARGET === 'off' ? 'off' : `on, target ${TARGET}`} · C271's blank sheet (gates of neighbours within ${ENCOURAGE}, t ${T_START}; rivalry within ${REACH}; temperature ${TEMP}; no tiring); start: ${START_ON * 100}% on at random, rivalry at full strength from the first sweep`);
say(`each cell: running average a += ${AVG} × (on − a); offset += speed × (a − target), within ±${BOUND}; wipe (all off) at ${SETTLE}, flood (all on) at ${WIPE_END}, end ${END}; ${RUNS} sheets`);
say(`per row: on settled (1201–1500) · after the wipe (1801–2000) · after the flood (2301–2500) · steadiness (spread of on, settled) · patches of (size) · spacing (prominence) · offsets: spread, share above / below the middle by 1+, at the bound`);
const started = Date.now();
for (const speed of SPEEDS) {
  const target = TARGET === 'off' ? null : +TARGET;
  say();
  say(TARGET === 'off' ? 'self-balancing off' : `target ${target}, speed ${speed}`);
  for (const beta of BETAS) {
    const runs = [];
    for (let run = 0; run < RUNS; run++) {
      const random = makeRandom(4500000 + run), sub = makeSheet(), avg = new Float64Array(N);
      for (let c = 0; c < N; c++) if (random.next() < START_ON) sub.set(c, 1);
      const opts = { t: T_START, beta: 0, temperature: TEMP, inhibition: { neighbours: rivalsWithin, beta } };
      const record = VIEW.betas.includes(beta) && run === 0 && ((TARGET === 'off') || (TARGET === VIEW.target && speed === VIEW.speed)), frames = [];
      const ons = []; let atSettle = null, offsetsAt = null;
      for (let s = 1; s <= END; s++) { // fixed number of sweeps
        if (s === SETTLE + 1) for (let c = 0; c < N; c++) sub.set(c, 0); // wipe
        if (s === WIPE_END + 1) for (let c = 0; c < N; c++) sub.set(c, 1); // flood
        sub.sweep(random, opts);
        let on = 0; for (let c = 0; c < N; c++) on += sub.on[c]; ons.push(on);
        if (target !== null) for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); sub.offset[c] = Math.max(-BOUND, Math.min(BOUND, sub.offset[c] + speed * (avg[c] - target))); }
        if (s === SETTLE) { atSettle = Uint8Array.from(sub.on); offsetsAt = Float64Array.from(sub.offset); }
        if (record && s % FRAME_EVERY === 0) { const b = Buffer.alloc(N / 8); for (let c = 0; c < N; c++) if (sub.on[c]) b[c >> 3] |= 1 << (c & 7); frames.push(b.toString('base64')); }
      }
      const win = (a, b) => ons.slice(a - 1, b);
      const p = patches(atSettle), sp = atSettle.some(Boolean) && !atSettle.every(Boolean) ? spacing(atSettle) : { wavelength: 0, prominence: 0 };
      const offs = Array.from(offsetsAt), mid = [...offs].sort((a, b) => a - b)[N >> 1];
      runs.push({
        settled: mean(win(1201, 1500)) / N, afterWipe: mean(win(1801, 2000)) / N, afterFlood: mean(win(2301, 2500)) / N, steadiness: sd(win(1201, 1500)) / N,
        patches: p.length, patchSize: mean(p), ...sp,
        offsetSpread: sd(offs), above: offs.filter((v) => v > mid + 1).length / N, below: offs.filter((v) => v < mid - 1).length / N, atBound: offs.filter((v) => Math.abs(v) >= BOUND).length,
      });
      if (record) viewer.runs.push({ beta, balancing: TARGET !== 'off', frames, offsets: offs.map((v) => Math.round(v * 100) / 100) });
    }
    const m = (k) => mean(runs.map((r) => r[k]));
    results.push({ target: TARGET, speed, beta, runs });
    say(`  rivalry ${String(beta).padEnd(4)} | on ${runs.map((r) => pct(r.settled)).join('/')} · after wipe ${runs.map((r) => pct(r.afterWipe)).join('/')} · after flood ${runs.map((r) => pct(r.afterFlood)).join('/')} · steadiness ${pct(m('steadiness'))} · ${m('patches').toFixed(0).padStart(3)} patches of ${m('patchSize').toFixed(1).padStart(6)} · spacing ${runs.map((r) => r.wavelength.toFixed(1)).join('/')} (${m('prominence').toFixed(1)})${TARGET === 'off' ? '' : ` · offsets: spread ${m('offsetSpread').toFixed(2)}, above ${pct(m('above'))} / below ${pct(m('below'))}, at the bound ${runs.map((r) => r.atBound).join('/')}`}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${TARGET}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${TARGET}.json`), JSON.stringify(results, null, 1));
if (viewer.runs.length) fs.writeFileSync(path.join(__dirname, `viewer-data-${TARGET}.json`), JSON.stringify(viewer));

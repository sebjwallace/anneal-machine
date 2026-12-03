// C309 · Clock and wavefront (backlog B-60). See hypothesis.md (written before this ran).
// Each cell a phase clock; a front moves left to right; cells freeze as it passes; identity = half of the cycle frozen in.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');

const S = makeSheet(64, 64), N = S.N;
const SEEDS = [1, 2, 3, 4, 5], PERIOD = 200, OMEGA = 2 * Math.PI / PERIOD, START = 500, SPEED = 0.05, FNOISE = 0.05, K = 0.02, RAG = 1.5; // chosen beforehand
const CUT = [24, 39], CUT_STEPS = 2000, LIMIT = 20000;
const ARMS = {
  ideal: { sync: true, noise: 0, k: 0 }, noisy: { sync: true, noise: FNOISE, k: 0 }, random: { sync: false, noise: FNOISE, k: 0 },
  coupled: { sync: false, noise: FNOISE, k: K }, ragged: { sync: false, noise: FNOISE, k: K, rag: RAG }, accelerating: { sync: false, noise: FNOISE, k: K, accel: true },
};
const out = [];
const say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
const nbr = (c) => { const [x, y] = S.xy(c), l = []; if (x > 0) l.push(c - 1); if (x < 63) l.push(c + 1); if (y > 0) l.push(c - 64); if (y < 63) l.push(c + 64); return l; };
const NB = Array.from({ length: N }, (_, c) => nbr(c));

function step(theta, freq, frozen, k) {
  const old = Float64Array.from(theta);
  for (let c = 0; c < N; c++) { if (frozen[c]) continue; let p = 0; if (k) for (const j of NB[c]) p += Math.sin(old[j] - old[c]); theta[c] = old[c] + freq[c] + k * p; }
}
function runArm(seed, arm) {
  const r = makeRandom(6600001 + seed * 1000), theta = new Float64Array(N), freq = new Float64Array(N), jitter = new Float64Array(N), frozen = new Uint8Array(N);
  for (let c = 0; c < N; c++) { freq[c] = OMEGA * (1 + arm.noise * normal(r)); theta[c] = arm.sync ? 0 : 2 * Math.PI * r.next(); jitter[c] = arm.rag ? arm.rag * normal(r) : 0; }
  let t = 0, xf = -1;
  while (t < LIMIT && frozen.some((f) => !f)) { // bounded
    t++; step(theta, freq, frozen, arm.k);
    if (t > START) { xf += arm.accel ? 0.03 + 0.06 * Math.max(0, Math.min(1, xf / 63)) : SPEED; for (let c = 0; c < N; c++) if (!frozen[c] && S.xy(c)[0] + jitter[c] <= xf) frozen[c] = 1; }
  }
  return { theta, freq, frozen, steps: t, ident: Uint8Array.from(theta, (v) => (Math.cos(v) >= 0 ? 0 : 1)) };
}
function readings(id, x0 = 0, x1 = 63, y0 = 0, y1 = 63) {
  const perRow = [], widths = [];
  for (let y = y0; y <= y1; y++) { let n = 1, w = 1; for (let x = x0 + 1; x <= x1; x++) { if (id[S.at(x, y)] !== id[S.at(x - 1, y)]) { n++; widths.push(w); w = 1; } else w++; } perRow.push(n); }
  const straight = (xa, xb) => { const v = []; for (let x = xa; x <= xb; x++) { let a = 0; for (let y = y0; y <= y1; y++) a += id[S.at(x, y)]; const m = y1 - y0 + 1; v.push(Math.max(a, m - a) / m); } return mean(v); };
  return { stripes: mean(perRow), width: mean(widths), widthCV: sd(widths) / mean(widths), straight: straight(x0, x1), left: straight(x0, Math.floor((x0 + x1) / 2)), right: straight(Math.floor((x0 + x1) / 2) + 1, x1) };
}
function png(name, maps, scale = 4, gap = 6) {
  const w = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * w + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const COL = [[0x25, 0x7d, 0xe0], [0xf4, 0xf4, 0xf4]], RED = [0xd0, 0x10, 0x10];
const idMap = (id, mark = null) => Array.from(id, (v, c) => (mark && mark(c) ? RED : COL[v]));

const started = Date.now(), results = {}, pics = [];
say(`C309 · clock and wavefront · 64 × 64 cells · period ${PERIOD} steps · front from step ${START}, ${SPEED} cells a step (accelerating: 0.03 → 0.09) · clocks ±${100 * FNOISE}% where noisy · coupling K ${K} where coupled · 5 seeds`);
for (const [key, arm] of Object.entries(ARMS)) {
  const runs = SEEDS.map((s) => runArm(s, arm)), rd = runs.map((r) => readings(r.ident));
  const agree = mean(pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += runs[i].ident[c] === runs[j].ident[c]; return n / N; }));
  say(`  ${key.padEnd(13)}: stripes per row ${mean(rd.map((x) => x.stripes)).toFixed(1)} · width ${mean(rd.map((x) => x.width)).toFixed(1)} cells (CV ${mean(rd.map((x) => x.widthCV)).toFixed(2)}) · straightness ${mean(rd.map((x) => x.straight)).toFixed(2)} (left half ${mean(rd.map((x) => x.left)).toFixed(2)}, right ${mean(rd.map((x) => x.right)).toFixed(2)}) · agreement between seeds ${(100 * agree).toFixed(1)}% · steps ${runs.map((r) => r.steps).join(', ')}`);
  results[key] = { readings: rd, agree };
  pics.push(idMap(runs[0].ident)); runs.key = key; ARMS[key].runs = runs;
}
png('arms', pics.slice(0, 3)); png('arms-coupled', pics.slice(3));
png('coupled-seeds', ARMS.coupled.runs.map((r) => idMap(r.ident)));

// the cut
say('');
const inCut = (c) => { const [x, y] = S.xy(c); return x >= CUT[0] && x <= CUT[1] && y >= CUT[0] && y <= CUT[1]; };
const cutPics = [];
for (const key of ['noisy', 'coupled']) {
  const rows = SEEDS.map((seed, i) => {
    const run = ARMS[key].runs[i], before = Uint8Array.from(run.ident), rc = makeRandom(6610001 + seed * 1000), theta = run.theta, frozen = run.frozen;
    for (let c = 0; c < N; c++) if (inCut(c)) { frozen[c] = 0; theta[c] = 2 * Math.PI * rc.next(); }
    for (let t = 0; t < CUT_STEPS; t++) step(theta, run.freq, frozen, ARMS[key].k); // fixed steps
    const after = Uint8Array.from(theta, (v) => (Math.cos(v) >= 0 ? 0 : 1)), cells = [...Array(N).keys()].filter(inCut);
    if (i === 0) cutPics.push(idMap(before, (c) => { const [x, y] = S.xy(c); return inCut(c) && (x === CUT[0] || x === CUT[1] || y === CUT[0] || y === CUT[1]); }), idMap(after, (c) => { const [x, y] = S.xy(c); return inCut(c) && (x === CUT[0] || x === CUT[1] || y === CUT[0] || y === CUT[1]); }));
    // phase coherence in the square: |mean of e^{iθ}| (1 = all in step, 0 = spread)
    let cx = 0, cy = 0; for (const c of cells) { cx += Math.cos(theta[c]); cy += Math.sin(theta[c]); }
    return { same: cells.filter((c) => after[c] === before[c]).length / cells.length, straight: readings(after, CUT[0], CUT[1], CUT[0], CUT[1]).straight, straightBefore: readings(before, CUT[0], CUT[1], CUT[0], CUT[1]).straight, coherence: Math.hypot(cx, cy) / cells.length };
  });
  say(`the cut, ${key}: square agrees with before ${rows.map((r) => (100 * r.same).toFixed(0) + '%').join(', ')} · straightness in the square before ${mean(rows.map((r) => r.straightBefore)).toFixed(2)}, after ${mean(rows.map((r) => r.straight)).toFixed(2)} · phase coherence in the square after ${rows.map((r) => r.coherence.toFixed(2)).join(', ')}`);
  results[`cut-${key}`] = rows;
}
png('cut', cutPics);
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

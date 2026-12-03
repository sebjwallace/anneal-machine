// C295 · Modulation on a learned substrate. See hypothesis.md (written before this ran).
// Learning is C294's, copied unchanged (rebuilds C294's wipe-pairs or wipe-none exactly); then the tests.
// One substrate per command: ARM=pairs node run.js ; ARM=none node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, LIT = 12, THINGS = 64, PER = 4, PAIRED = 0.8, HOLD = 3, EPISODE = 60, RECALL = 30;
const OPEN = 3, WAIT = 8, PRUNE = 0.1, SPROUT = 0.002, BLOCK_OPEN = 8, LINKS = 6, EPISODES = 1200, EVERY = 200; // chosen beforehand
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03;
const ARM = process.env.ARM || 'pairs', WIPE = 'wipe', RUN = `${WIPE}-${ARM}`;
if (!['pairs', 'none'].includes(ARM)) throw new Error('bad ARM');

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
// C284's world (same seed)
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
// each cell's candidate source region per level: cells in its level-l block outside its level-(l−1) block
const regionCells = {}; // key `${level}:${blockAtLevel}:${blockBelow}` → cells
function regionOf(c, l) { const k = `${l}:${W.blockOf(c, l)}:${W.blockOf(c, l - 1)}`; if (!regionCells[k]) { const below = W.blockOf(c, l - 1); regionCells[k] = W.BLOCK_CELLS[l][W.blockOf(c, l)].filter((x) => W.blockOf(x, l - 1) !== below); } return regionCells[k]; }

// the substrate: block gates only (the other 15 cells of each cell's 4 × 4 block); bundle gates grow and go
const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
const blockGate = new Int32Array(N);
for (let c = 0; c < N; c++) blockGate[c] = sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const slotGate = new Int32Array(N * 4).fill(-1), slotSource = new Int32Array(N * 4).fill(-1);
const live = new Set(), gateSlot = new Map(), pending = new Map();
const random = makeRandom(5700001 + (ARM === 'pairs' ? 0 : 10) + (WIPE === 'wipe' ? 0 : 5)), grow = makeRandom(5710001 + (WIPE === 'wipe' ? 0 : 5)), ep = makeRandom(4630001 + (ARM === 'pairs' ? 0 : 10));
const avg = new Float64Array(N), offset = new Float64Array(N);

function step(s) {
  sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
  for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - TARGET))); }
  sub.offset.set(offset);
  // pruning, each gate about its own cell
  for (const g of [...live]) {
    const cell = sub.gateOwner[g], open = sub.gateOn[g] >= OPEN, p = pending.get(g);
    if (p === undefined) { if (open && !sub.on[cell]) pending.set(g, s); continue; }
    if (sub.on[cell]) { pending.delete(g); continue; }
    if (s - p >= WAIT) { pending.delete(g); if (grow.next() < PRUNE) { const k = gateSlot.get(g); sub.removeGate(g); live.delete(g); gateSlot.delete(g); slotGate[k] = -1; slotSource[k] = -1; } }
  }
  // growth, each cell that is on, from a source cell that is on with its block gate open
  for (let c = 0; c < N; c++) {
    if (!sub.on[c]) continue;
    for (let i = 0; i < 4; i++) {
      const k = c * 4 + i;
      if (slotGate[k] >= 0 || grow.next() >= SPROUT) continue;
      const cands = regionOf(c, LEVELS[i]).filter((x) => sub.on[x] && sub.gateOn[blockGate[x]] >= BLOCK_OPEN);
      if (!cands.length) continue;
      const src = cands[grow.below(cands.length)], members = grow.choose(BLOCKS[blockOfCell[src]], LINKS);
      const g = sub.addGateLocal(c, members);
      if (g < 0) continue;
      slotGate[k] = g; slotSource[k] = blockOfCell[src]; live.add(g); gateSlot.set(g, k);
    }
  }
}

function routes() {
  const o = { same: 0, partner: 0, other: 0 };
  for (let c = 0; c < N; c++) for (let i = 0; i < 4; i++) { const src = slotSource[c * 4 + i]; if (src < 0) continue; const tb = thingOf[blockOfCell[c]], ts = thingOf[src]; o[tb === ts ? 'same' : ts === partner[tb] ? 'partner' : 'other']++; }
  return o;
}
// how unevenly a module's cells listen to a given source: for each (module, source) pair with any gates, how many of the 16 cells
function evenness() {
  const counts = new Map();
  for (let c = 0; c < N; c++) for (let i = 0; i < 4; i++) { const src = slotSource[c * 4 + i]; if (src < 0) continue; const key = `${blockOfCell[c]},${src}`; counts.set(key, (counts.get(key) || 0) + 1); }
  const v = [...counts.values()];
  return { pairs: v.length, mean: mean(v), atLeast4: v.filter((x) => x >= 4).length, atLeast8: v.filter((x) => x >= 8).length };
}


const started = Date.now();
say(`C295 · modulation on a learned substrate · rebuilding C294's ${RUN} (local learning, ${EPISODES} episodes)`);
let s = 0, litSum = 0;
for (let e = 1; e <= EPISODES; e++) {
  const a = ep.below(THINGS);
  let b2 = a;
  if (ARM === 'pairs' && ep.next() < PAIRED) b2 = partner[a];
  else { for (let k = 0; k < 100 && (b2 === a || (ARM === 'pairs' && b2 === partner[a])); k++) b2 = ep.below(THINGS); } // bounded redraw (C284's)
  if (WIPE === 'wipe') sub.clear();
  for (const k of [a, b2]) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  const lit = new Uint8Array(M);
  for (let t = 0; t < EPISODE; t++) { // fixed length
    if (t === HOLD) sub.held.fill(0);
    s++; step(s);
    for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; } // a reading only
  }
  for (let b = 0; b < M; b++) litSum += lit[b];
  if (e % EVERY === 0) { const r = routes(); if (e === EPISODES) say(`  ${e}: gates ${live.size} · modules lit per episode ${(litSum / EVERY).toFixed(1)} · mean offset ${mean([...offset]).toFixed(2)} · routes (gates) partner ${r.partner}, same ${r.same}, other ${r.other}`); litSum = 0; }
}

const rt = routes();
say(`rebuilt: gates ${live.size} · partner ${rt.partner}, same ${rt.same}, other ${rt.other} (C294's ${RUN}: ${ARM === 'pairs' ? '2,018, 1,983, 642' : '11, 2,386, 1,307'})`);

// ---- tests (learning off from here) ----
const GAINS = [0, 0.05, 0.1, 0.2, 0.4], SINGLE = 30, REST = 3000, READ = 10, WINDOW = 2, ACTIVE = 2; // chosen beforehand
const learnedOffset = Float64Array.from(offset), learnedAvg = Float64Array.from(avg);
const sourcesOfCell = Array.from({ length: N }, (_, c) => { const l = []; for (let i = 0; i < 4; i++) if (slotSource[c * 4 + i] >= 0) l.push(slotSource[c * 4 + i]); return l; });
const D = new Float64Array(M), eff = new Float64Array(N);
function modStep(rnd, gain, st) { // one sweep with the regulator running and local inhibitory modulation from each cell's own sources
  for (let b = 0; b < M; b++) { let a = 0; for (const c of BLOCKS[b]) a += st.avg[c]; D[b] = 100 * (a / 16 - TARGET); }
  for (let c = 0; c < N; c++) { let m = 0; for (const src of sourcesOfCell[c]) m += D[src]; eff[c] = st.offset[c] + gain * m; }
  sub.offset.set(eff);
  sub.sweep(rnd, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
  for (let c = 0; c < N; c++) { st.avg[c] += AVG * (sub.on[c] - st.avg[c]); st.offset[c] = Math.max(-BOUND, Math.min(BOUND, st.offset[c] + SPEED * (st.avg[c] - TARGET))); }
}
const fresh = () => ({ offset: Float64Array.from(learnedOffset), avg: Float64Array.from(learnedAvg) });
const modLit = () => BLOCKS.map((cells) => { let n = 0; for (const c of cells) n += sub.on[c]; return n >= LIT; });
function cue(things, gain, rnd) { // hold things 3 sweeps on a cleared sheet, run SINGLE more; modules ever lit
  const st = fresh(), lit = new Uint8Array(M);
  sub.clear(); for (const k of things) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  for (let t = 0; t < HOLD + SINGLE; t++) { if (t === HOLD) sub.held.fill(0); modStep(rnd, gain, st); modLit().forEach((v, b) => { if (v) lit[b] = 1; }); } // fixed sweeps
  return lit;
}
const thingActive = (lit, k) => modulesOf[k].filter((b) => lit[b]).length >= ACTIVE;
const twoCues = []; { const pr = makeRandom(5800001); for (let i = 0; i < 32; i++) { let a, c; for (let g = 0; g < 100; g++) { a = pr.below(THINGS); c = pr.below(THINGS); if (a !== c && partner[a] !== c) break; } twoCues.push([a, c]); } } // bounded draw
say('');
for (const gain of GAINS) {
  const rnd = makeRandom(5810001 + Math.round(gain * 100));
  const pl = [], ol = [];
  for (let k = 0; k < THINGS; k++) {
    const lit = cue([k], gain, rnd);
    pl.push(mean(modulesOf[partner[k]].map((b) => lit[b])));
    const o = []; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k]) o.push(mean(modulesOf[j].map((b) => lit[b]))); ol.push(mean(o));
  }
  let both = 0, one = 0, none = 0; const others = [];
  for (const [a, c] of twoCues) {
    const lit = cue([a, c], gain, rnd), pa = thingActive(lit, partner[a]), pc = thingActive(lit, partner[c]);
    if (pa && pc) both++; else if (pa || pc) one++; else none++;
    let n = 0; for (let j = 0; j < THINGS; j++) if (![a, c, partner[a], partner[c]].includes(j) && thingActive(lit, j)) n++; others.push(n);
  }
  // rest
  const st = fresh(); sub.clear(); const readings = [];
  const rr = makeRandom(5820001 + Math.round(gain * 100));
  for (let t = 1; t <= REST; t++) { modStep(rr, gain, st); if (t % READ === 0) { const lit = modLit(); readings.push(modulesOf.map((ms) => ms.filter((b) => lit[b]).length >= ACTIVE)); } } // fixed sweeps
  const acts = []; readings.forEach((a, r) => a.forEach((v, k) => { if (v && (r === 0 || !readings[r - 1][k])) acts.push({ k, r }); }));
  let pHit = 0, oShare = 0;
  for (const { k, r } of acts) { const win = readings.slice(r, r + WINDOW + 1); if (win.some((a) => a[partner[k]])) pHit++; let o = 0; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k] && win.some((a) => a[j])) o++; oShare += o / (THINGS - 2); }
  const atOnce = mean(readings.map((a) => a.filter(Boolean).length));
  say(`gain ${String(gain).padEnd(4)}: single recall partner ${(100 * mean(pl)).toFixed(1)}% (in ${pl.filter((v) => v > 0).length} of 64) / others ${(100 * mean(ol)).toFixed(1)}% | two cues: both partners ${both}, one ${one}, none ${none} (of 32), other things active ${mean(others).toFixed(1)} | rest: activations ${acts.length}, things active at once ${atOnce.toFixed(2)}, replay partner ${acts.length ? (100 * pHit / acts.length).toFixed(0) : '–'}% / others ${acts.length ? (100 * oShare / acts.length).toFixed(1) : '–'}%`);
  results.push({ gain, single: { partner: mean(pl), other: mean(ol), any: pl.filter((v) => v > 0).length }, two: { both, one, none, others: mean(others) }, rest: { activations: acts.length, atOnce, replayPartner: acts.length ? pHit / acts.length : null, replayOthers: acts.length ? oShare / acts.length : null } });
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${ARM}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${ARM}.json`), JSON.stringify({ ARM, routes: rt, results }, null, 1));

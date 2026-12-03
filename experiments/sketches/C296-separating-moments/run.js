// C296 · Separating moments without the wipe (technical item T-02). See hypothesis.md (written before this ran).
// C294's run.js (no-wipe arm) with three candidate mechanisms. One run per command:
// ARM=none|onset|tire|signal WORLD=pairs|none node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, LIT = 12, THINGS = 64, PER = 4, PAIRED = 0.8, HOLD = 3, EPISODE = 60, RECALL = 30;
const OPEN = 3, WAIT = 8, PRUNE = 0.1, SPROUT = 0.002, BLOCK_OPEN = 8, LINKS = 6, EPISODES = 1200, EVERY = 200; // chosen beforehand
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03;
const FRESH = 30, QUIET = 10, TIRING = { rate: 0.05, recovery: 0.9 }, SIGNAL = Number(process.env.SIGNAL || 1); // C296: 1 chosen beforehand; Part 2 (disclosed) uses 8, from corrected arithmetic (a full block gate's margin is 7.5 cells)
const MECH = process.env.ARM || 'none', ARM = process.env.WORLD || 'pairs', WIPE = 'nowipe', RUN = `${MECH}${MECH === 'signal' && SIGNAL !== 1 ? SIGNAL : ''}-${ARM}`;
if (!['none', 'onset', 'tire', 'signal'].includes(MECH) || !['pairs', 'none'].includes(ARM)) throw new Error('bad ARM or WORLD');
const CHECK = process.env.CHECK === '1'; // C296 check, added after the first runs (disclosed): readings only, no random draws
const chk = { lastShown: 0, older: 0, cells: 0, offsets: [] }; let prevShown = new Set();
const ACTIVE = 9; // a module counts as active (for the leftover reading only) with 9 or more of its 16 cells on

const out = [];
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
// C296 onset: each cell's own history (how long on; how long it was off before it last came on)
const onFor = new Int32Array(N), offFor = new Int32Array(N).fill(1000), offBefore = new Int32Array(N);
const fresh = (c) => sub.on[c] && onFor[c] <= FRESH && offBefore[c] >= QUIET;
const sweepOpts = (holding) => ({ t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: MECH === 'tire' ? TIRING : null, bias: MECH === 'signal' && holding ? -SIGNAL : 0 });

function step(s, holding) {
  sub.sweep(random, sweepOpts(holding));
  for (let c = 0; c < N; c++) { if (sub.on[c]) { if (onFor[c] === 0) { offBefore[c] = offFor[c]; offFor[c] = 0; } onFor[c]++; } else { onFor[c] = 0; offFor[c]++; } }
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
    const cFresh = fresh(c);
    for (let i = 0; i < 4; i++) {
      const k = c * 4 + i;
      if (slotGate[k] >= 0 || grow.next() >= SPROUT) continue;
      if (MECH === 'onset' && !cFresh) continue;
      const cands = regionOf(c, LEVELS[i]).filter((x) => sub.on[x] && sub.gateOn[blockGate[x]] >= BLOCK_OPEN && (MECH !== 'onset' || fresh(x)));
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
say(`C296 · separating moments · mechanism ${MECH}${MECH === 'onset' ? ` (growth only between fresh cells: on within ${FRESH} sweeps after ${QUIET}+ off)` : MECH === 'tire' ? ` (tiring ${TIRING.rate}, recovery ${TIRING.recovery})` : MECH === 'signal' ? ` (drive −${SIGNAL} for free cells while a new pair is held)` : ''} · no wipe · world ${ARM === 'pairs' ? 'pairs' : 'no pairs (control)'} · per-cell bundle gates (6 cells of one source module): pruned (${PRUNE}) when open (${OPEN} of 6) and their cell doesn't come on within ${WAIT} sweeps; sprouted (${SPROUT} per sweep per empty slot of a cell that is on) from a source cell that is on with its block gate open (${BLOCK_OPEN} of 15); self-balancing target ${TARGET}; temperature ${TEMP}; ${EPISODES} episodes of ${EPISODE} sweeps`);
let s = 0, litSum = 0;
const activeModules = (skip) => { let n = 0; for (let b = 0; b < M; b++) { if (skip.has(b)) continue; let k = 0; for (const c of BLOCKS[b]) k += sub.on[c]; if (k >= ACTIVE) n++; } return n; };
const onShare = () => { let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; return n / N; };
const left = { before: [], beforeMods: [], after: [], afterMods: [] }, leftAll = { before: [], beforeMods: [], after: [], afterMods: [] };
for (let e = 1; e <= EPISODES; e++) {
  const a = ep.below(THINGS);
  let b2 = a;
  if (ARM === 'pairs' && ep.next() < PAIRED) b2 = partner[a];
  else { for (let k = 0; k < 100 && (b2 === a || (ARM === 'pairs' && b2 === partner[a])); k++) b2 = ep.below(THINGS); } // bounded redraw (C284's)
  if (WIPE === 'wipe') sub.clear();
  const shown = new Set([...modulesOf[a], ...modulesOf[b2]]);
  if (CHECK && e > 200) for (let c = 0; c < N; c++) if (sub.on[c]) { chk.cells++; if (prevShown.has(blockOfCell[c])) chk.lastShown++; else chk.older++; chk.offsets.push(offset[c]); }
  prevShown = shown;
  left.before.push(onShare()); left.beforeMods.push(activeModules(new Set())); // what is still on as the new pair arrives
  for (const k of [a, b2]) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  const lit = new Uint8Array(M);
  for (let t = 0; t < EPISODE; t++) { // fixed length
    if (t === HOLD) sub.held.fill(0);
    s++; step(s, t < HOLD);
    if (t === HOLD) { let n = 0; for (let c = 0; c < N; c++) if (!shown.has(blockOfCell[c])) n += sub.on[c]; left.after.push(n / N); left.afterMods.push(activeModules(shown)); } // first free sweep: leftovers outside the shown pair
    for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; } // a reading only
  }
  for (let b = 0; b < M; b++) litSum += lit[b];
  if (e % EVERY === 0) { const r = routes(); say(`  ${e}: gates ${live.size} · modules lit per episode ${(litSum / EVERY).toFixed(1)} · mean offset ${mean([...offset]).toFixed(2)} · routes (gates) partner ${r.partner}, same ${r.same}, other ${r.other} · leftover as a pair arrives: ${(100 * mean(left.before)).toFixed(1)}% of cells, ${mean(left.beforeMods).toFixed(1)} modules active; after the hold, outside the pair: ${(100 * mean(left.after)).toFixed(1)}%, ${mean(left.afterMods).toFixed(1)} modules`); litSum = 0; for (const k in left) { leftAll[k].push(...left[k]); left[k] = []; } }
}
const r = routes(), ev = evenness();
// recall (as C286): hold one thing 3 sweeps on a cleared sheet, run 30, offsets frozen as they stand, no learning
const rr = makeRandom(4640001), pl = [], ol = [];
for (let k = 0; k < THINGS; k++) {
  const lit = new Uint8Array(M);
  sub.offset.set(offset); sub.clear(); for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  for (let t = 0; t < RECALL; t++) { // fixed sweeps
    if (t === HOLD) sub.held.fill(0);
    sub.sweep(rr, sweepOpts(t < HOLD)); // the mechanism is part of the substrate in recall too (onset only affects growth)
    for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; }
  }
  pl.push(mean(modulesOf[partner[k]].map((b) => lit[b])));
  const others = []; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k]) others.push(mean(modulesOf[j].map((b) => lit[b])));
  ol.push(mean(others));
}
say('');
say(`routes at the end (gates; ÷16 for module equivalents): partner ${r.partner} (${(r.partner / 16).toFixed(1)}) · same thing ${r.same} (${(r.same / 16).toFixed(1)}) · other ${r.other} (${(r.other / 16).toFixed(1)})`);
say(`how a module's cells listen to a source: ${ev.pairs} module–source pairs, mean ${ev.mean.toFixed(1)} of 16 cells; 4+ cells in ${ev.atLeast4}, 8+ in ${ev.atLeast8}`);
say(`leftover over the whole run: as a pair arrives ${(100 * mean(leftAll.before)).toFixed(1)}% of cells on, ${mean(leftAll.beforeMods).toFixed(1)} modules active; after the hold, outside the pair, ${(100 * mean(leftAll.after)).toFixed(1)}%, ${mean(leftAll.afterMods).toFixed(1)} modules · final mean offset ${mean([...offset]).toFixed(2)}`);
say(`recall (one thing held): partner's modules lit ${(100 * mean(pl)).toFixed(1)}% (some in ${pl.filter((v) => v > 0).length} of ${THINGS}) · other things' ${(100 * mean(ol)).toFixed(1)}%`);
if (CHECK) {
  const o = chk.offsets.sort((x, y) => x - y), q = (f) => o[Math.floor(f * (o.length - 1))].toFixed(1), all = [...offset].sort((x, y) => x - y), qa = (f) => all[Math.floor(f * (N - 1))].toFixed(1);
  say(`check (episodes 201 to 1200, cells on as a pair arrives): ${(100 * chk.lastShown / chk.cells).toFixed(1)}% in the last pair's modules, ${(100 * chk.older / chk.cells).toFixed(1)}% elsewhere · their offsets: quartiles ${q(0.25)}, ${q(0.5)}, ${q(0.75)} (min ${q(0)}) · all cells' offsets at the end: quartiles ${qa(0.25)}, ${qa(0.5)}, ${qa(0.75)} (min ${qa(0)}, max ${qa(1)})`);
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
if (CHECK) { fs.writeFileSync(path.join(__dirname, `check-${RUN}.txt`), out.join('\n') + '\n'); process.exit(0); }
fs.writeFileSync(path.join(__dirname, `out-${RUN}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${RUN}.json`), JSON.stringify({ RUN, offset: mean([...offset]), leftover: { before: mean(leftAll.before), beforeModules: mean(leftAll.beforeMods), after: mean(leftAll.after), afterModules: mean(leftAll.afterMods) }, routes: r, evenness: ev, recall: { partner: mean(pl), other: mean(ol) } }, null, 1));

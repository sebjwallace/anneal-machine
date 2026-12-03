// C305 · Readiness. See hypothesis.md (written before this ran). C304's run.js with readiness readings at the four moments,
// and (Part B) energy arms whose cells each have their own supply. ARM as C304, or e-mid-r8-s0.5 | e-mid-r8-s1.
// C303's run.js (C302's wiring growth; fixed target or energy) regrowing the wirings of C302 and C303 Part 2 exactly, with
// damage spreading at temperature 0 (no noise in the test), with and without the long links. One run per command:
// ARM=target-r8|target-r16|target-r32|target-r16-noprune|e-low-r8|e-mid-r8|e-high-r8|e-mid-r16 node run.js
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, MS = 16;
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, TIRING = { rate: 0.05, recovery: 0.9 };
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03;
const LONG = 2, SLOTS = 6, GROW = 0.01, WAIT = 8, PRUNE = 0.1, SWEEPS = 50000, EVERY = 5000; // chosen beforehand
const POKES = 64, HOLD = 3, FREE = 30, THINGS = 64, PER = 4, PAIRED = 0.8, EPISODE = 60;
const FIRE = 0.02, UPKEEP = 0.00005, GROW_COST = 0.05, TRIALS = 64; // C303, chosen beforehand
const EXCITE = 15; // C303 Part 2's scale
const ARMS = { 'target-r8': { reach: 8 }, 'target-r16': { reach: 16 }, 'target-r32': { reach: 32 }, 'target-r16-noprune': { reach: 16, noPrune: true }, 'e-low-r8': { reach: 8, supply: 0.0005 }, 'e-mid-r8': { reach: 8, supply: 0.0015 }, 'e-high-r8': { reach: 8, supply: 0.0045 }, 'e-mid-r16': { reach: 16, supply: 0.0015 }, 'e-mid-r8-s0.5': { reach: 8, supply: 0.0015, spread: 0.5 }, 'e-mid-r8-s1': { reach: 8, supply: 0.0015, spread: 1 } };
const ARM = process.env.ARM || 'e-mid-r8';
const RUN = ARM;
const SNAP_AT = [48500, 49000, 49500, 50000], snaps = []; // C304
const readiness = []; // C305: at each moment, the drive of every off cell, and offsets
function readOff() { const d = []; for (let c = 0; c < N; c++) if (!sub.on[c]) { const m = sub.bestMargin(c, T); d.push(m - sub.tired[c] - offset[c] - BETA * sub.rivalsNear(c, neighbours)); } return { drives: d, offsets: Array.from(offset.slice(0, N)) }; }
if (!ARMS[ARM]) throw new Error('bad ARM');
const { reach: REACH, supply: SUPPLY = 0, noPrune = false, world = false, spread: SPREAD = 0 } = ARMS[ARM], ENERGY = SUPPLY > 0;
// C305 Part B: each cell's own supply, lognormal with mean 1 (drawn from its own stream, so other draws are unchanged)
const supplyOf = new Float64Array(N).fill(SUPPLY);
if (SPREAD) { const sr = makeRandom(6460001); for (let c = 0; c < N; c++) { const z = Math.sqrt(-2 * Math.log(1 - sr.next())) * Math.cos(2 * Math.PI * sr.next()); supplyOf[c] = SUPPLY * Math.exp(SPREAD * z - SPREAD * SPREAD / 2); } }
const energy = new Float64Array(N).fill(1);

const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
const XY = Array.from({ length: N }, (_, c) => W.xy(c));
const dist = (a, b) => Math.hypot(XY[a][0] - XY[b][0], XY[a][1] - XY[b][1]); // the sheet's own geometry, not wrapped
const mxy = BLOCKS.map((cells) => { const [x, y] = W.xy(cells[0]); return [x >> 2, y >> 2]; });

// cells 0..N−1 are the sheet; N..N+5 are six silent cells that pad long gates to 6 members, so a gate opens at 3 real sources on
const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N + SLOTS); sub.seal();
const PAD = Array.from({ length: SLOTS }, (_, i) => N + i);
for (let c = 0; c < N; c++) sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const links = Array.from({ length: N }, () => Array.from({ length: LONG }, () => [])); // links[cell][gate] = source cells
const gateId = Array.from({ length: N }, () => new Int32Array(LONG).fill(-1));
const outLinks = Array.from({ length: N }, () => new Set()); // source → set of `${cell}:${g}`
const pending = new Map(); // `${cell}:${g}:${src}` → sweep
const random = makeRandom(6400001), grow = makeRandom(6410001), ep = makeRandom(6420001);
const avg = new Float64Array(N), offset = new Float64Array(N + SLOTS);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING };
function rebuild(c, g) {
  if (gateId[c][g] >= 0) sub.removeGate(gateId[c][g]);
  const real = links[c][g];
  gateId[c][g] = real.length ? sub.addGateLocal(c, [...real, ...PAD.slice(0, SLOTS - real.length)]) : -1;
}
const growth = { events: 0, joinedSameModule: 0, joinedAny: 0 };
function addLink(c, g, src) {
  const L = links[c][g];
  if (L.length) { growth.joinedAny++; const counts = new Map(); for (const s of L) counts.set(blockOfCell[s], (counts.get(blockOfCell[s]) || 0) + 1); let best = -1, bm = -1; for (const [b, n] of counts) if (n > best) { best = n; bm = b; } if (blockOfCell[src] === bm) growth.joinedSameModule++; }
  L.push(src); outLinks[src].add(`${c}:${g}`); growth.events++; rebuild(c, g);
}
function removeLink(c, g, src) { const L = links[c][g], i = L.indexOf(src); if (i < 0) return; L.splice(i, 1); outLinks[src].delete(`${c}:${g}`); rebuild(c, g); }

// C284's world, for the world arm
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));

let onCells = [];
function step(s) {
  sub.sweep(random, opts);
  onCells = []; for (let c = 0; c < N; c++) if (sub.on[c]) onCells.push(c);
  if (ENERGY) for (let c = 0; c < N; c++) { const nl = links[c][0].length + links[c][1].length; energy[c] = Math.max(0, Math.min(1, energy[c] + supplyOf[c] * (1 - energy[c]) - FIRE * sub.on[c] - UPKEEP * nl)); offset[c] = EXCITE * (0.5 - energy[c]); }
  else for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - TARGET))); }
  sub.offset.set(offset);
  if (!noPrune) {
    for (const [key, p] of [...pending]) {
      const [c, g, src] = key.split(':').map(Number);
      if (sub.on[c]) { pending.delete(key); continue; }
      if (s - p >= WAIT) { pending.delete(key); if (grow.next() < PRUNE) removeLink(c, g, src); }
    }
    for (const src of onCells) for (const k of outLinks[src]) { const [c, g] = k.split(':').map(Number); const key = `${k}:${src}`; if (!sub.on[c] && !pending.has(key)) pending.set(key, s); }
  }
  for (const c of onCells) {
    const room = []; for (let g = 0; g < LONG; g++) if (links[c][g].length < SLOTS) room.push(g);
    if (!room.length || grow.next() >= GROW) continue;
    if (ENERGY && energy[c] < GROW_COST) continue;
    const g = room[grow.below(room.length)], have = new Set(links[c][g]);
    const cands = onCells.filter((x) => blockOfCell[x] !== blockOfCell[c] && !have.has(x) && dist(x, c) <= REACH);
    if (!cands.length) continue;
    addLink(c, g, cands[grow.below(cands.length)]);
    if (ENERGY) energy[c] -= GROW_COST;
  }
}
function allLinks() { const l = []; for (let c = 0; c < N; c++) for (let g = 0; g < LONG; g++) for (const s of links[c][g]) l.push([s, c, g]); return l; }
function gateStats() {
  const sizes = new Array(SLOTS + 1).fill(0), purity = []; let working = 0;
  for (let c = 0; c < N; c++) for (let g = 0; g < LONG; g++) {
    const L = links[c][g]; sizes[L.length]++; if (L.length < 2) { if (L.length) purity.push(1); continue; }
    const counts = new Map(); for (const s of L) counts.set(blockOfCell[s], (counts.get(blockOfCell[s]) || 0) + 1);
    const top = Math.max(...counts.values()); purity.push(top / L.length); if (top >= 3) working++;
  }
  return { sizes, purity: mean(purity), working };
}

const started = Date.now();
say(`C305 · readiness · arm ${ARM}: reach ${REACH} · ${ENERGY ? `energy: supply ${SUPPLY}${SPREAD ? ` (each cell's own, lognormal spread ${SPREAD})` : ''}, firing ${FIRE}, upkeep ${UPKEEP} per link, growth ${GROW_COST}; offset ${EXCITE} × (0.5 − energy); no target` : `self-balancing target ${TARGET} (C302's reach-8 run)`} · modules given; ${LONG} long gates of up to ${SLOTS} links, opening at 3; growth ${GROW}; pruning ${PRUNE} after ${WAIT} unanswered sweeps · tiring ${TIRING.rate}/${TIRING.recovery} · no input · ${SWEEPS} sweeps`);
let actSum = 0, actN = 0;
for (let s = 1; s <= SWEEPS; s++) {
  if (world && (s - 1) % EPISODE === 0) { const a = ep.below(THINGS); let b2 = a; if (ep.next() < PAIRED) b2 = partner[a]; else for (let k = 0; k < 100 && (b2 === a || b2 === partner[a]); k++) b2 = ep.below(THINGS); for (const k of [a, b2]) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]); }
  if (world && (s - 1) % EPISODE === HOLD) sub.held.fill(0);
  step(s);
  actSum += onCells.length / N; actN++;
  if (SNAP_AT.includes(s)) { snaps.push({ on: Uint8Array.from(sub.on.slice(0, N)), tired: Float64Array.from(sub.tired), offset: Float64Array.from(offset) }); readiness.push(readOff()); }
  if (s % EVERY === 0) { const gs = gateStats(); say(`  ${String(s).padStart(5)}: links ${allLinks().length} · activity ${(actSum / actN).toFixed(4)} · working bundles ${gs.working} · gate purity ${gs.purity.toFixed(2)}${ENERGY ? ` · mean energy ${mean([...energy]).toFixed(3)}` : ''} · mean offset ${mean([...offset.slice(0, N)]).toFixed(2)}`); actSum = 0; actN = 0; }
}

// ---- the wiring ----
const L = allLinks(), gs = gateStats();
const Wm = Array.from({ length: M }, () => new Int32Array(M)); for (const [s, c] of L) Wm[blockOfCell[s]][blockOfCell[c]]++; // source module → receiving module
const inMods = Wm[0].map((_, b) => Wm.reduce((n, row) => n + (row[b] > 0 ? 1 : 0), 0));
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const tracts = []; for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) if (Wm[a][b] >= 6) tracts.push([a, b]);
const recip = tracts.filter(([a, b]) => Wm[b][a] >= 6).length;
const bits = (pred) => { const buf = Buffer.alloc(M * M / 8); for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) if (pred(a, b)) buf[(a * M + b) >> 3] |= 1 << ((a * M + b) & 7); return zlib.deflateSync(buf, { level: 9 }).length; };
const ones = []; for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) if (Wm[a][b] > 0) ones.push([a, b]);
const zr = makeRandom(6430001), randLen = mean([0, 1, 2, 3, 4].map(() => { const set = new Set(); while (set.size < ones.length) set.add(zr.below(M * M)); return bits((a, b) => set.has(a * M + b)); }));
// a lattice with the same number of yes entries: each module to its nearest modules, in a fixed order of offsets
const offsetsByDist = []; for (let dy = -15; dy <= 15; dy++) for (let dx = -15; dx <= 15; dx++) if (dx || dy) offsetsByDist.push([dx, dy]); offsetsByDist.sort((p, q) => Math.hypot(...p) - Math.hypot(...q));
const perModule = Math.max(1, Math.round(ones.length / M)), latSet = new Set();
for (let a = 0; a < M; a++) { let n = 0; for (const [dx, dy] of offsetsByDist) { if (n >= perModule) break; const x = mxy[a][0] + dx, y = mxy[a][1] + dy; if (x < 0 || y < 0 || x >= MS || y >= MS) continue; const b = mxy.findIndex(([u, v]) => u === x && v === y); latSet.add(a * M + b); n++; } }
const gotLen = bits((a, b) => Wm[a][b] > 0), latLen = bits((a, b) => latSet.has(a * M + b));
say('');
say(`links ${L.length} (of ${N * LONG * SLOTS} slots) · mean length ${mean(L.map(([s, c]) => dist(s, c))).toFixed(1)} cells · gates by number of links (0–6): ${gs.sizes.join(' ')}`);
say(`bundling: gate purity ${gs.purity.toFixed(2)} · working bundles (3+ links from one module) ${gs.working} · at growth, a link joining a gate went to its main module ${growth.joinedAny ? (100 * growth.joinedSameModule / growth.joinedAny).toFixed(1) : '–'}% of the time (${growth.joinedAny} of ${growth.events} growth events)`);
say(`between modules: pairs linked ${ones.length} · source modules per module: mean ${mean(inMods).toFixed(1)}, spread (CV) ${(sd(inMods) / mean(inMods)).toFixed(2)}, largest ${Math.max(...inMods)} · tracts (6+ links) ${tracts.length}, both ways ${recip} · compressed size of the module wiring ${gotLen} bytes (same density at random ${Math.round(randLen)}, as a lattice ${latLen})`);

// ---- the picture ----
const S = 40, svg = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MS * S} ${MS * S}" width="${MS * S}" height="${MS * S}"><rect width="100%" height="100%" fill="#ffffff"/>`];
for (let a = 0; a < M; a++) svg.push(`<rect x="${mxy[a][0] * S + 14}" y="${mxy[a][1] * S + 14}" width="12" height="12" fill="#d9d9d9"/>`);
for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) { const n = Wm[a][b]; if (n < 3) continue; svg.push(`<line x1="${mxy[a][0] * S + 20}" y1="${mxy[a][1] * S + 20}" x2="${mxy[b][0] * S + 20}" y2="${mxy[b][1] * S + 20}" stroke="#1f4e79" stroke-opacity="${Math.min(0.9, 0.15 + n / 30).toFixed(2)}" stroke-width="${Math.min(6, 0.5 + n / 6).toFixed(2)}"/>`); }
svg.push('</svg>');
fs.writeFileSync(path.join(__dirname, `wiring-${RUN}.svg`), svg.join('\n'));

// ---- dynamics: damage spreading at temperature 0 (C304) ----
// From four moments of the running sheet, 16 trials each: one off module switched on (not held); two copies run 30 sweeps,
// with and without the nudge, deterministically (temperature 0; the same update order); damage = cells outside the nudged module
// that differ at any sweep. Then the same trials with every long link removed.
const FREE_TEST = 30, testOpts = { ...opts, temperature: 0 };
const pickR = makeRandom(6440001), trials = [];
for (const snap of snaps) { const off = []; for (let b = 0; b < M; b++) if (!BLOCKS[b].some((c) => snap.on[c])) off.push(b); for (let i = 0; i < 16; i++) trials.push({ snap, mod: off[pickR.below(off.length)], seed: 6450001 + trials.length }); }
function damageTest() {
  const out = [];
  for (const { snap, mod, seed } of trials) {
    const runOnce = (poke) => { sub.clear(); for (let c = 0; c < N; c++) if (snap.on[c]) sub.set(c, 1); sub.tired.set(snap.tired); sub.offset.set(snap.offset); if (poke) for (const c of BLOCKS[mod]) sub.set(c, 1); const rr = makeRandom(seed), st = []; for (let t = 0; t < FREE_TEST; t++) { sub.sweep(rr, testOpts); st.push(Uint8Array.from(sub.on.slice(0, N))); } return st; }; // fixed sweeps
    const a = runOnce(true), b = runOnce(false), ever = new Uint8Array(N);
    for (let t = 0; t < FREE_TEST; t++) for (let c = 0; c < N; c++) if (blockOfCell[c] !== mod && a[t][c] !== b[t][c]) ever[c] = 1;
    out.push(ever.reduce((x, y) => x + y, 0));
  }
  return out;
}
const bins = (sizes) => { const h = new Array(14).fill(0); for (const v of sizes) h[v === 0 ? 0 : Math.min(13, 1 + Math.floor(Math.log2(v)))]++; return h; };
const describeDamage = (label, d) => { const h = bins(d), occ = h.map((v, i) => (v > 0 ? i : -1)).filter((i) => i > 0), span = occ.length ? occ[occ.length - 1] - occ[0] + 1 : 0, gaps = occ.length ? span - occ.length : 0, med = [...d].sort((x, y) => x - y)[d.length >> 1]; say(`${label}: damage mean ${mean(d).toFixed(0)}, median ${med}, largest ${Math.max(...d)} · none in ${d.filter((v) => v === 0).length} of ${d.length}, over 1,000 cells in ${d.filter((v) => v > 1000).length} · doubling bins (0, 1, 2–3, 4–7, …): ${h.join(' ')} · occupied ${occ.length} with ${gaps} gaps · in the band: ${occ.length >= 6 && gaps === 0 ? 'yes' : 'no'}`); return { mean: mean(d), median: med, largest: Math.max(...d), none: d.filter((v) => v === 0).length, over1000: d.filter((v) => v > 1000).length, bins: h, occupied: occ.length, gaps }; };
const damage = damageTest(), withLinks = describeDamage(`damage spreading at temperature 0 (${trials.length} trials, 4 moments), grown wiring`, damage);
for (let c = 0; c < N; c++) for (let g = 0; g < LONG; g++) if (gateId[c][g] >= 0) { sub.removeGate(gateId[c][g]); gateId[c][g] = -1; } // the long links removed, for the second test only
const damageBare = damageTest(), bare = describeDamage('the same trials with every long link removed (modules and inhibition only)', damageBare);
const damageEnd = null;
const sdv = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const allDrives = readiness.flatMap((r) => r.drives), allOffsets = readiness.flatMap((r) => r.offsets), breadth = sdv(damage.map((v) => Math.log2(1 + v)));
const readinessOut = { driveMean: mean(allDrives), driveSD: sdv(allDrives), nearShare: allDrives.filter((v) => v > -1).length / allDrives.length, offsetSD: sdv(allOffsets), breadth, died: damage.filter((v) => v === 0).length };
say(`readiness (off cells at the four moments): drive mean ${readinessOut.driveMean.toFixed(2)}, spread (SD) ${readinessOut.driveSD.toFixed(2)}, within 1 of firing ${(100 * readinessOut.nearShare).toFixed(1)}% · offsets' spread (SD) ${readinessOut.offsetSD.toFixed(2)} · damage breadth (SD of log2(1 + damage)) ${breadth.toFixed(2)}`);
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${RUN}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${RUN}.json`), JSON.stringify({ ARM, links: L.length, gates: gs, growth, inMods, tracts: tracts.length, reciprocal: recip, compressed: { got: gotLen, random: randLen, lattice: latLen }, damage, damageBare, withLinks, bare, readiness: readinessOut, energy: ENERGY ? mean([...energy]) : null, Wm: Wm.map((r) => Array.from(r)) }));

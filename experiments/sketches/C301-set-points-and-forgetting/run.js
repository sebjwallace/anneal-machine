// C301 · Set points and forgetting (backlog B-52). See hypothesis.md (written before this ran).
// C296's tire arm (C294's local learning, no wipe, tiring) with fixed, own-history or shared drifting set points;
// learning, then neglect of half the pairs. One run per command: ARM=fixed|own|shared node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, LIT = 12, THINGS = 64, PER = 4, PAIRED = 0.8, HOLD = 3, EPISODE = 60, RECALL = 30;
const OPEN = 3, WAIT = 8, PRUNE = 0.1, SPROUT = 0.002, BLOCK_OPEN = 8, LINKS = 6, EPISODES = 1200, EVERY = 200;
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03, TIRING = { rate: 0.05, recovery: 0.9 };
const DRIFT = 0.0003, HOOD = 2; // chosen beforehand
const ARM = process.env.ARM || 'fixed';
if (!['fixed', 'own', 'shared'].includes(ARM)) throw new Error('bad ARM');
const SHARE = ARM === 'shared' ? 0.5 : 0, DRIFTING = ARM !== 'fixed';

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
// the split for the neglect phase (new seed): 16 kept pairs, 16 neglected
const sr = makeRandom(6300001);
const pairIds = sr.shuffle([...Array(32).keys()]);
const kept = new Uint8Array(THINGS); for (let i = 0; i < 16; i++) { kept[pairOrder[2 * pairIds[i]]] = 1; kept[pairOrder[2 * pairIds[i] + 1]] = 1; }
const keptThings = [...Array(THINGS).keys()].filter((k) => kept[k]);
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
const keptCell = Uint8Array.from({ length: N }, (_, c) => kept[thingOf[blockOfCell[c]]]);
const regionCells = {};
function regionOf(c, l) { const k = `${l}:${W.blockOf(c, l)}:${W.blockOf(c, l - 1)}`; if (!regionCells[k]) { const below = W.blockOf(c, l - 1); regionCells[k] = W.BLOCK_CELLS[l][W.blockOf(c, l)].filter((x) => W.blockOf(x, l - 1) !== below); } return regionCells[k]; }
const mxy = BLOCKS.map((cells) => { const [x, y] = W.xy(cells[0]); return [x >> 2, y >> 2]; });
const hood = mxy.map(([mx, my]) => { const l = []; for (let b = 0; b < M; b++) { const [x, y] = mxy[b]; if (Math.abs(x - mx) <= HOOD && Math.abs(y - my) <= HOOD) l.push(b); } return l; });

const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
const blockGate = new Int32Array(N);
for (let c = 0; c < N; c++) blockGate[c] = sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const slotGate = new Int32Array(N * 4).fill(-1), slotSource = new Int32Array(N * 4).fill(-1);
const live = new Set(), gateSlot = new Map(), pending = new Map();
// C296's nowipe-pairs seeds, so the fixed arm's learning phase reproduces C296's tire-pairs run
const random = makeRandom(5700001 + 5), grow = makeRandom(5710001 + 5), ep = makeRandom(4630001);
const avg = new Float64Array(N), offset = new Float64Array(N), target = new Float64Array(N).fill(TARGET);
const modAvg = new Float64Array(M), hoodAvg = new Float64Array(M);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING, bias: 0 };

function step(s) {
  sub.sweep(random, opts);
  for (let c = 0; c < N; c++) avg[c] += AVG * (sub.on[c] - avg[c]);
  if (DRIFTING) {
    if (SHARE) { for (let b = 0; b < M; b++) { let a = 0; for (const c of BLOCKS[b]) a += avg[c]; modAvg[b] = a / 16; } for (let b = 0; b < M; b++) { let a = 0; for (const o of hood[b]) a += modAvg[o]; hoodAvg[b] = a / hood[b].length; } }
    for (let c = 0; c < N; c++) { const aim = SHARE ? (1 - SHARE) * avg[c] + SHARE * hoodAvg[blockOfCell[c]] : avg[c]; target[c] = Math.max(0, Math.min(1, target[c] + DRIFT * (aim - target[c]))); }
  }
  for (let c = 0; c < N; c++) offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c])));
  sub.offset.set(offset);
  for (const g of [...live]) {
    const cell = sub.gateOwner[g], open = sub.gateOn[g] >= OPEN, p = pending.get(g);
    if (p === undefined) { if (open && !sub.on[cell]) pending.set(g, s); continue; }
    if (sub.on[cell]) { pending.delete(g); continue; }
    if (s - p >= WAIT) { pending.delete(g); if (grow.next() < PRUNE) { const k = gateSlot.get(g); sub.removeGate(g); live.delete(g); gateSlot.delete(g); slotGate[k] = -1; slotSource[k] = -1; } }
  }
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
  const o = { partnerKept: 0, partnerNeglected: 0, same: 0, other: 0 };
  for (let c = 0; c < N; c++) for (let i = 0; i < 4; i++) { const src = slotSource[c * 4 + i]; if (src < 0) continue; const tb = thingOf[blockOfCell[c]], ts = thingOf[src]; if (tb === ts) o.same++; else if (ts === partner[tb]) o[kept[tb] ? 'partnerKept' : 'partnerNeglected']++; else o.other++; }
  return o;
}
const cellsStat = (pred, arr) => { const v = []; for (let c = 0; c < N; c++) if (pred(c)) v.push(arr[c]); return mean(v); };
const sealedCount = (pred) => { let n = 0; for (let c = 0; c < N; c++) if (pred(c) && target[c] < 0.001) n++; return n; };
function recallTest(label) { // C296's recall, on a copy of the sheet's state, restored afterwards
  const onCopy = Uint8Array.from(sub.on), tiredCopy = Float64Array.from(sub.tired), rr = makeRandom(4640001), res = { kept: [], neglected: [], othersKept: [], othersNeglected: [] };
  sub.offset.set(offset);
  for (let k = 0; k < THINGS; k++) {
    const lit = new Uint8Array(M);
    sub.clear(); for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
    for (let t = 0; t < RECALL; t++) { // fixed sweeps
      if (t === HOLD) sub.held.fill(0);
      sub.sweep(rr, opts);
      for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; }
    }
    res[kept[k] ? 'kept' : 'neglected'].push(mean(modulesOf[partner[k]].map((b) => lit[b])));
    const o = []; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k]) o.push(mean(modulesOf[j].map((b) => lit[b])));
    res[kept[k] ? 'othersKept' : 'othersNeglected'].push(mean(o));
  }
  sub.clear(); for (let c = 0; c < N; c++) if (onCopy[c]) sub.set(c, 1); sub.tired.set(tiredCopy);
  const r = routes();
  say(`${label}: recall, partner's modules lit: kept ${(100 * mean(res.kept)).toFixed(1)}% (some in ${res.kept.filter((v) => v > 0).length} of 32) · neglected ${(100 * mean(res.neglected)).toFixed(1)}% (some in ${res.neglected.filter((v) => v > 0).length} of 32) · other things ${(100 * mean([...res.othersKept, ...res.othersNeglected])).toFixed(1)}%`);
  say(`  partner gates: kept pairs ${r.partnerKept}, neglected pairs ${r.partnerNeglected} · same ${r.same} · other ${r.other}`);
  say(`  cells of kept / neglected things: mean target ${cellsStat((c) => keptCell[c], target).toFixed(4)} / ${cellsStat((c) => !keptCell[c], target).toFixed(4)} · mean offset ${cellsStat((c) => keptCell[c], offset).toFixed(2)} / ${cellsStat((c) => !keptCell[c], offset).toFixed(2)} · sealed (target below 0.001) ${sealedCount((c) => keptCell[c])} / ${sealedCount((c) => !keptCell[c])} of 1,024`);
  return { recall: { kept: mean(res.kept), neglected: mean(res.neglected), keptAny: res.kept.filter((v) => v > 0).length, neglectedAny: res.neglected.filter((v) => v > 0).length, others: mean([...res.othersKept, ...res.othersNeglected]) }, routes: r, target: { kept: cellsStat((c) => keptCell[c], target), neglected: cellsStat((c) => !keptCell[c], target) }, offset: { kept: cellsStat((c) => keptCell[c], offset), neglected: cellsStat((c) => !keptCell[c], offset) }, sealed: { kept: sealedCount((c) => keptCell[c]), neglected: sealedCount((c) => !keptCell[c]) } };
}

const started = Date.now();
say(`C301 · set points and forgetting · set points ${ARM}${DRIFTING ? ` (drifting at ${DRIFT} towards ${SHARE ? 'half own, half the 5 × 5-module neighbourhood' : 'own'} average)` : ' (0.03)'} · C296's tire arm (local learning, no wipe) · learning ${EPISODES} episodes, then neglect ${EPISODES} (16 pairs never shown)`);
let s = 0, negOn = 0, negN = 0;
const results = { ARM };
for (const phase of ['learning', 'neglect']) {
  for (let e = 1; e <= EPISODES; e++) {
    let a, b2;
    if (phase === 'learning') {
      a = ep.below(THINGS); b2 = a;
      if (ep.next() < PAIRED) b2 = partner[a];
      else { for (let k = 0; k < 100 && (b2 === a || b2 === partner[a]); k++) b2 = ep.below(THINGS); } // bounded redraw (C284's)
    } else {
      a = keptThings[ep.below(32)]; b2 = a;
      if (ep.next() < PAIRED) b2 = partner[a];
      else { for (let k = 0; k < 100 && (b2 === a || b2 === partner[a]); k++) b2 = keptThings[ep.below(32)]; } // bounded redraw
    }
    for (const k of [a, b2]) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
    for (let t = 0; t < EPISODE; t++) { // fixed length
      if (t === HOLD) sub.held.fill(0);
      s++; step(s);
      let n = 0; for (let c = 0; c < N; c++) if (!keptCell[c]) n += sub.on[c]; negOn += n / 1024; negN++;
    }
    if (e % EVERY === 0) { const r = routes(); say(`  ${phase} ${e}: gates ${live.size} · partner gates kept ${r.partnerKept} / neglected ${r.partnerNeglected} · neglected things' cells on ${(100 * negOn / negN).toFixed(2)}% · target kept / neglected ${cellsStat((c) => keptCell[c], target).toFixed(4)} / ${cellsStat((c) => !keptCell[c], target).toFixed(4)} · offset ${cellsStat((c) => keptCell[c], offset).toFixed(2)} / ${cellsStat((c) => !keptCell[c], offset).toFixed(2)}`); negOn = 0; negN = 0; }
  }
  say('');
  results[phase] = recallTest(`after ${phase}`);
  say('');
}
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${ARM}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${ARM}.json`), JSON.stringify(results, null, 1));

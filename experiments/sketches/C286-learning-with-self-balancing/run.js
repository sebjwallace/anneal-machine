// C286 · Learning with self-balancing. See hypothesis.md (written before this ran). Copied from C285's run.js; changes:
// C275's self-balancing (offsets carried across episodes), runs listed below, 2,400 episodes, readings at 1,200 and 2,400.
// RUNS=a node run.js ; RUNS=b node run.js   (two halves of the runs, for running side by side)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, HOLD = 3, LIMIT = 60, QUIET = 3, LIT = 12, RECALL = 30;
const W_PRUNE = 0.1, EPISODES = 2400, EVERY = 200, AVG = 0.01, SPEED = 0.05, BOUND = 10, THINGS = 64, PER = 4, PAIRED = 0.8; // chosen beforehand
// the runs (chosen beforehand): [arm, s, target or null for off]
const ALL = [['pairs', 0.02, null], ['pairs', 0.02, 0.03], ['none', 0.02, null], ['none', 0.02, 0.03], ['pairs', 0.1, null], ['pairs', 0.1, 0.03], ['none', 0.1, null], ['none', 0.1, 0.03], ['pairs', 0.1, 0.015], ['pairs', 0.1, 0.06]];
const HALF = process.env.RUNS || 'a';
const RUNS = ALL.filter((_, i) => (HALF === 'a' ? i % 2 === 0 : i % 2 === 1));

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}

// the world: the same in every arm
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }

// the candidate source modules of each slot (as W.sproutSlot draws them)
const candidates = BLOCKS.map((cells) => {
  const any = cells[0], byLevel = {};
  for (const l of LEVELS) { const inner = W.blockOf(any, l - 1); byLevel[l] = [...new Set(W.BLOCK_CELLS[l][W.blockOf(any, l)].filter((x) => W.blockOf(x, l - 1) !== inner).map((x) => W.blockOf(x, 1)))]; }
  return byLevel;
});
const classOf = (b, src) => (thingOf[src] === thingOf[b] ? 'same' : thingOf[src] === partner[thingOf[b]] ? 'partner' : 'other');

function show(sub, random, things, sweeps, bal = null) {
  const lit = new Uint8Array(M);
  if (bal) sub.offset.set(bal.offset);
  sub.clear(); for (const k of things) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  let quiet = 0;
  for (let s = 0; s < sweeps && quiet < QUIET; s++) { // iteration limit
    if (s === HOLD) sub.held.fill(0);
    const switched = sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } });
    quiet = s >= HOLD && switched === 0 ? quiet + 1 : 0;
    if (bal && bal.learn) { // C275's self-balancing, per sweep
      let on = 0;
      for (let c = 0; c < N; c++) { on += sub.on[c]; bal.avg[c] += AVG * (sub.on[c] - bal.avg[c]); bal.offset[c] = Math.max(-BOUND, Math.min(BOUND, bal.offset[c] + SPEED * (bal.avg[c] - bal.target))); }
      sub.offset.set(bal.offset); bal.onSum += on / N; bal.sweeps++;
    }
    for (let b = 0; b < M; b++) if (!lit[b]) { let n = 0; for (const c of BLOCKS[b]) n += sub.on[c]; if (n >= LIT) lit[b] = 1; }
  }
  return lit;
}

// routes by class (observed, and expected by chance), and recall on the frozen wiring with the offsets as they stand
function readout(slots, bal, episode) {
  // routes by class, observed and expected by chance
  const obs = { same: 0, partner: 0, other: 0 }, exp = { same: 0, partner: 0, other: 0 };
  for (let b = 0; b < M; b++) for (const l of LEVELS) {
    const sl = slots[b][l]; if (!sl) continue;
    obs[classOf(b, sl.source)]++;
    const cands = candidates[b][l];
    for (const src of cands) exp[classOf(b, src)] += 1 / cands.length;
  }
  // recall on the frozen wiring
  const sub = W.buildGates(W.gatesFromSlots(slots)), rr = makeRandom(4640001);
  const frozen = bal ? { ...bal, learn: false } : null;
  const partnerLit = [], otherLit = [];
  for (let k = 0; k < THINGS; k++) {
    const lit = show(sub, rr, [k], RECALL, frozen);
    partnerLit.push(mean(modulesOf[partner[k]].map((b) => lit[b])));
    const others = []; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k]) others.push(mean(modulesOf[j].map((b) => lit[b])));
    otherLit.push(mean(others));
  }
  return { episode, obs, exp, enrich: { same: obs.same / exp.same, partner: obs.partner / exp.partner, other: obs.other / exp.other }, recall: { partner: mean(partnerLit), other: mean(otherLit), partnerAny: partnerLit.filter((v) => v > 0).length } };
}

const started = Date.now();
say(`C286 · learning with self-balancing (runs ${HALF}) · ${THINGS} things of ${PER} scattered modules (all ${M}); episodes show two things (held ${HOLD} sweeps on a cleared sheet, then up to ${LIMIT}); pruning: wither ${W_PRUNE} if the source lit and the receiver didn't; growth: an empty slot of a lit module sprouts with chance s from a module lit in the same episode; bare start; self-balancing: rate ${AVG}, speed ${SPEED}, bound ±${BOUND}; temperature ${TEMP}; ${EPISODES} episodes`);
for (const [ARM, S_GROW, TARGET] of RUNS) {
  const start = 'bare', si = S_GROW === 0.02 ? 0 : 1;
  const random = makeRandom(4710001 + (ARM === 'pairs' ? 0 : 10) + si), grow = makeRandom(4720001 + si), ep = makeRandom(4630001 + (ARM === 'pairs' ? 0 : 10)); // C285's seeds
  const bal = TARGET === null ? null : { target: TARGET, avg: new Float64Array(N), offset: new Float64Array(N), learn: true, onSum: 0, sweeps: 0 };
  const snapshots = [];
  const slots = BLOCKS.map(() => { const sl = {}; for (const l of LEVELS) sl[l] = null; return sl; });
  const trace = []; let tried = 0, failed = 0, litSum = 0;
  for (let e = 1; e <= EPISODES; e++) {
    const a = ep.below(THINGS);
    let b2 = a;
    if (ARM === 'pairs' && ep.next() < PAIRED) b2 = partner[a];
    else { for (let k = 0; k < 100 && (b2 === a || (ARM === 'pairs' && b2 === partner[a])); k++) b2 = ep.below(THINGS); } // bounded redraw
    const lit = show(W.buildGates(W.gatesFromSlots(slots)), random, [a, b2], LIMIT, bal);
    for (let b = 0; b < M; b++) litSum += lit[b];
    for (let b = 0; b < M; b++) for (const l of LEVELS) {
      const sl = slots[b][l];
      if (!sl || !lit[sl.source]) continue;
      tried++;
      if (!lit[b]) { failed++; if (grow.next() < W_PRUNE) slots[b][l] = null; }
    }
    for (let b = 0; b < M; b++) { // growth follows co-activity: lit modules sprout from modules lit in the same episode
      if (!lit[b]) continue;
      for (const l of LEVELS) {
        if (slots[b][l] || grow.next() >= S_GROW) continue;
        const litHere = candidates[b][l].filter((x) => lit[x]);
        if (litHere.length) { const source = litHere[grow.below(litHere.length)]; slots[b][l] = { source, links: Int32Array.from(grow.choose(BLOCKS[source], 6)) }; }
      }
    }
    if (e % EVERY === 0) { let full = 0; for (const sl of slots) for (const l of LEVELS) if (sl[l]) full++; trace.push({ episode: e, p: full / (M * 4), lit: litSum / EVERY, failed: tried ? failed / tried : null, offset: bal ? bal.offset.reduce((x, y) => x + y, 0) / N : 0, onShare: bal && bal.sweeps ? bal.onSum / bal.sweeps : null }); tried = failed = litSum = 0; if (bal) { bal.onSum = 0; bal.sweeps = 0; } }
    if (e === EPISODES / 2 || e === EPISODES) snapshots.push(readout(slots, bal, e));
  }
  const row = { arm: ARM, s: S_GROW, target: TARGET, trace, snapshots };
  results.push(row);
  say();
  say(`${ARM} · s ${S_GROW} · self-balancing ${TARGET === null ? 'off' : `on, target ${TARGET}`}: slots full ${trace.map((t) => t.p.toFixed(2)).join(' ')}`);
  say(`  modules lit per episode, every 200: ${trace.map((t) => t.lit.toFixed(1)).join(' ')}`);
  if (bal) say(`  mean offset ${trace.map((t) => t.offset.toFixed(2)).join(' ')} · share of cells on ${trace.map((t) => (t.onShare === null ? '–' : t.onShare.toFixed(3))).join(' ')}`);
  for (const r of snapshots) say(`  at ${r.episode}: partner ${r.obs.partner} (×${r.enrich.partner.toFixed(1)}) · same thing ${r.obs.same} (×${r.enrich.same.toFixed(1)}) · other ${r.obs.other} (×${r.enrich.other.toFixed(2)}) · recall partner ${(100 * r.recall.partner).toFixed(1)}% (${r.recall.partnerAny} of ${THINGS}) / others ${(100 * r.recall.other).toFixed(1)}%`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${HALF}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${HALF}.json`), JSON.stringify(results, null, 1));

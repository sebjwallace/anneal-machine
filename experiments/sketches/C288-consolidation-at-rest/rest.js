// C288 · Consolidation at rest. See hypothesis.md (written before this ran). Builds on C287's rest.js.
// Needs state-<name>.json (copied from C287; learn.js rebuilds them). Run: STATE=pairs-on node rest.js ; STATE=none-on node rest.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, LIT = 12, THINGS = 64, PER = 4, ACTIVE = 2, HOLD = 3, RECALL = 30;
const SWEEPS = 3000, READ = 10, WINDOW = 2, TEMPS = [0.2, 0.4], TARGET = 0.03, AVG = 0.01, SPEED = 0.05, BOUND = 10;
const LEARN_WINDOW = 30, W_PRUNE = 0.1, S_GROW = 0.1, PROBE_EVERY = 500; // chosen beforehand
const NAME = process.env.STATE || 'pairs-on';
const state = JSON.parse(fs.readFileSync(path.join(__dirname, `state-${NAME}.json`), 'utf8'));
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }
const candidates = BLOCKS.map((cells) => {
  const any = cells[0], byLevel = {};
  for (const l of LEVELS) { const inner = W.blockOf(any, l - 1); byLevel[l] = [...new Set(W.BLOCK_CELLS[l][W.blockOf(any, l)].filter((x) => W.blockOf(x, l - 1) !== inner).map((x) => W.blockOf(x, 1)))]; }
  return byLevel;
});
const classOf = (b, src) => (thingOf[src] === thingOf[b] ? 'same' : thingOf[src] === partner[thingOf[b]] ? 'partner' : 'other');
const routes = (slots) => { const o = { same: 0, partner: 0, other: 0 }; for (let b = 0; b < M; b++) for (const l of LEVELS) if (slots[b][l]) o[classOf(b, slots[b][l].source)]++; return o; };
const litModules = (sub) => BLOCKS.map((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= LIT);

// recall probe (as C286): on a fresh copy, hold each thing 3 sweeps on a cleared sheet, run 30, offsets fixed
function probe(slots, offset) {
  const sub = W.buildGates(W.gatesFromSlots(slots)), rr = makeRandom(4640001);
  const pl = [], ol = [];
  for (let k = 0; k < THINGS; k++) {
    const lit = new Uint8Array(M);
    sub.offset.set(offset); sub.clear(); for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
    for (let s = 0; s < RECALL; s++) { // fixed sweeps
      if (s === HOLD) sub.held.fill(0);
      sub.sweep(rr, { t: T, beta: 0, temperature: 0.2, inhibition: { neighbours, beta: BETA } });
      litModules(sub).forEach((v, b) => { if (v) lit[b] = 1; });
    }
    pl.push(mean(modulesOf[partner[k]].map((b) => lit[b])));
    const others = []; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k]) others.push(mean(modulesOf[j].map((b) => lit[b])));
    ol.push(mean(others));
  }
  return { partner: mean(pl), other: mean(ol) };
}

function rest(temp, learning) {
  const slots = state.slots.map((sl) => Object.fromEntries(LEVELS.map((l) => [l, sl[l] ? { source: sl[l].source, links: Int32Array.from(sl[l].links) } : null])));
  const offset = Float64Array.from(state.offset), avg = Float64Array.from(state.avg);
  const random = makeRandom(4900001 + Math.round(temp * 10) * 10 + (learning ? 1 : 0) + (NAME === 'pairs-on' ? 0 : 100)), grow = makeRandom(4910001 + Math.round(temp * 10));
  let sub = W.buildGates(W.gatesFromSlots(slots));
  sub.clear(); sub.offset.set(offset);
  const readings = [], probes = [{ sweep: 0, offset: mean([...offset]), ...probe(slots, offset) }];
  let windowLit = new Uint8Array(M), changed = false;
  for (let s = 1; s <= SWEEPS; s++) { // fixed number of sweeps
    sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - TARGET))); }
    sub.offset.set(offset);
    const lit = litModules(sub); lit.forEach((v, b) => { if (v) windowLit[b] = 1; });
    if (s % READ === 0) readings.push(modulesOf.map((ms) => ms.filter((b) => lit[b]).length >= ACTIVE));
    if (learning && s % LEARN_WINDOW === 0) { // C286's pruning and growth, on a window in place of an episode
      for (let b = 0; b < M; b++) for (const l of LEVELS) { const sl = slots[b][l]; if (sl && windowLit[sl.source] && !windowLit[b] && grow.next() < W_PRUNE) { slots[b][l] = null; changed = true; } }
      for (let b = 0; b < M; b++) { if (!windowLit[b]) continue; for (const l of LEVELS) { if (slots[b][l] || grow.next() >= S_GROW) continue; const here = candidates[b][l].filter((x) => windowLit[x]); if (here.length) { const source = here[grow.below(here.length)]; slots[b][l] = { source, links: Int32Array.from(grow.choose(BLOCKS[source], 6)) }; changed = true; } } }
      if (changed) { const on = Uint8Array.from(sub.on); sub = W.buildGates(W.gatesFromSlots(slots)); for (let c = 0; c < N; c++) if (on[c]) sub.set(c, 1); sub.offset.set(offset); changed = false; } // rebuilt with the same cells on
      windowLit = new Uint8Array(M);
    } else if (s % LEARN_WINDOW === 0) windowLit = new Uint8Array(M);
    if (s % PROBE_EVERY === 0) probes.push({ sweep: s, offset: mean([...offset]), ...probe(slots, Float64Array.from(offset)) });
  }
  const acts = []; readings.forEach((a, r) => a.forEach((v, k) => { if (v && (r === 0 || !readings[r - 1][k])) acts.push({ k, r }); }));
  let pHit = 0, oShare = 0;
  for (const { k, r } of acts) { const win = readings.slice(r, r + WINDOW + 1); if (win.some((a) => a[partner[k]])) pHit++; let o = 0; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k] && win.some((a) => a[j])) o++; oShare += o / (THINGS - 2); }
  return { temp, learning, routes: routes(slots), activations: acts.length, replay: acts.length ? { partner: pHit / acts.length, others: oShare / acts.length } : null, probes };
}

const started = Date.now();
const r0 = routes(state.slots.map((sl) => Object.fromEntries(LEVELS.map((l) => [l, sl[l]]))));
say(`C288 · consolidation at rest · ${NAME} (before rest: partner ${r0.partner}, same ${r0.same}, other ${r0.other}) · rest as C287 (cleared, no input, regulating, ${SWEEPS} sweeps); learning on: C286's pruning (${W_PRUNE}) and co-activity growth (s ${S_GROW}) after every ${LEARN_WINDOW}-sweep window; recall probed every ${PROBE_EVERY} sweeps on a copy (offsets as they stand)`);
for (const temp of TEMPS) for (const learning of [false, true]) {
  const r = rest(temp, learning);
  results.push(r);
  say();
  say(`temperature ${temp} · learning ${learning ? 'on' : 'off'}: routes after rest partner ${r.routes.partner} · same ${r.routes.same} · other ${r.routes.other} · activations ${r.activations}${r.replay ? ` · replay partner ${(100 * r.replay.partner).toFixed(0)}% / others ${(100 * r.replay.others).toFixed(1)}%` : ''}`);
  say(`  recall probes (sweep: mean offset → partner / others): ${r.probes.map((p) => `${p.sweep}: ${p.offset.toFixed(2)} → ${(100 * p.partner).toFixed(1)}% / ${(100 * p.other).toFixed(1)}%`).join(' · ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${NAME}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${NAME}.json`), JSON.stringify(results, null, 1));

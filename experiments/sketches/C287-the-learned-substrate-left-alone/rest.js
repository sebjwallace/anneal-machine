// C287 · rest.js: the learned substrates left alone. See hypothesis.md (written before this ran).
// Needs state-<name>.json from learn.js. Run: STATE=pairs-on node rest.js (and none-on, pairs-off)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, LIT = 12, THINGS = 64, PER = 4, ACTIVE = 2;
const SWEEPS = 3000, READ = 10, WINDOW = 2, TEMPS = [0.2, 0.3, 0.4, 0.5, 0.6], AVG = 0.01, SPEED = 0.05, BOUND = 10; // chosen beforehand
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
// the world (C284's, the same seed): things, their modules, partners
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }

const slots = state.slots.map((sl) => Object.fromEntries(LEVELS.map((l) => [l, sl[l] ? { source: sl[l].source, links: Int32Array.from(sl[l].links) } : null])));
const modes = state.offset ? ['regulating', 'frozen'] : ['none'];

function rest(temp, mode) {
  const sub = W.buildGates(W.gatesFromSlots(slots)), random = makeRandom(4800001 + Math.round(temp * 10) * 10 + modes.indexOf(mode) + (NAME === 'pairs-on' ? 0 : NAME === 'none-on' ? 100 : 200));
  const offset = state.offset ? Float64Array.from(state.offset) : new Float64Array(N), avg = state.avg ? Float64Array.from(state.avg) : new Float64Array(N);
  sub.clear(); sub.offset.set(offset);
  const readings = [], trace = [];
  for (let s = 1; s <= SWEEPS; s++) { // fixed number of sweeps
    sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } });
    if (mode === 'regulating') { for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - 0.03))); } sub.offset.set(offset); }
    if (s % READ === 0) {
      const lit = BLOCKS.map((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= LIT);
      const active = modulesOf.map((ms) => ms.filter((b) => lit[b]).length >= ACTIVE);
      readings.push(active);
      if (s % 300 === 0) { let on = 0; for (let c = 0; c < N; c++) on += sub.on[c]; trace.push({ sweep: s, on, modules: lit.filter(Boolean).length, things: active.filter(Boolean).length, offset: mean([...offset]) }); }
    }
  }
  // activations, co-activation (partner against others within WINDOW readings), succession
  const acts = [];
  readings.forEach((a, r) => a.forEach((v, k) => { if (v && (r === 0 || !readings[r - 1][k])) acts.push({ k, r }); }));
  let pHit = 0, oShare = 0, sHit = 0, sChance = 0, sCount = 0;
  for (const { k, r } of acts) {
    const win = readings.slice(r, r + WINDOW + 1);
    if (win.some((a) => a[partner[k]])) pHit++;
    let others = 0; for (let j = 0; j < THINGS; j++) if (j !== k && j !== partner[k] && win.some((a) => a[j])) others++;
    oShare += others / (THINGS - 2);
    const next = acts.filter((x) => x.r > r && x.k !== k);
    if (next.length) { const r2 = next[0].r, firsts = next.filter((x) => x.r === r2); sCount++; if (firsts.some((x) => x.k === partner[k])) sHit++; sChance += Math.min(1, firsts.length / (THINGS - 1)); }
  }
  const last = readings.slice(-100), anyLast = last.some((a) => a.some(Boolean));
  let switching = 0, swing = false, onLate = 0;
  for (let r = 1; r < last.length; r++) { let ch = 0; last[r].forEach((v, k) => { if (v !== last[r - 1][k]) { ch++; if (v) onLate++; } }); switching += ch; if (ch > THINGS / 2) swing = true; }
  const sameThroughout = last.every((a) => a.every((v, k) => v === last[0][k]));
  const label = !anyLast ? 'dark' : sameThroughout ? 'latched' : swing ? 'swinging' : onLate > 0 ? 'circulating' : 'still';
  const everActive = new Set(acts.map((x) => x.k)).size;
  const activeShare = mean(readings.map((a) => a.filter(Boolean).length)) / THINGS;
  return { temp, mode, trace, activations: acts.length, everActive, activeShare,
    replay: acts.length ? { partner: pHit / acts.length, others: oShare / acts.length, ratio: oShare ? (pHit / acts.length) / (oShare / acts.length) : null } : null,
    succession: sCount ? { partner: sHit / sCount, chance: sChance / sCount, n: sCount } : null, label,
    firstActivation: acts.length ? (acts[0].r + 1) * READ : null };
}

const started = Date.now();
say(`C287 · ${NAME} left alone (learned: partner ${state.final.obs.partner}, same ${state.final.obs.same}, other ${state.final.obs.other}) · cleared, nothing held, ${SWEEPS} sweeps; a thing active when ${ACTIVE}+ of its ${PER} modules are lit (12+ of 16 cells); read every ${READ} sweeps; replay = partner active within ${WINDOW * READ} sweeps of an activation, against other things`);
for (const temp of TEMPS) for (const mode of modes) {
  const r = rest(temp, mode);
  results.push(r);
  say();
  say(`temperature ${temp} · ${mode}: ${r.label} · activations ${r.activations} (first at sweep ${r.firstActivation ?? '–'}) · things ever active ${r.everActive} · mean share active ${(100 * r.activeShare).toFixed(1)}%`);
  say(`  every 300 sweeps, cells on / modules lit / things active / mean offset: ${r.trace.map((t) => `${t.on}/${t.modules}/${t.things}/${t.offset.toFixed(1)}`).join('  ')}`);
  if (r.replay) say(`  replay: partner active ${(100 * r.replay.partner).toFixed(1)}% · each other thing ${(100 * r.replay.others).toFixed(1)}% · ratio ${r.replay.ratio === null ? '–' : r.replay.ratio.toFixed(1)} · next to activate is the partner ${r.succession ? `${(100 * r.succession.partner).toFixed(1)}% (chance ${(100 * r.succession.chance).toFixed(1)}%, n ${r.succession.n})` : '– (no later activation)'}`); // guard added after the first run crashed here (disclosed)
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-rest-${NAME}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-rest-${NAME}.json`), JSON.stringify(results, null, 1));

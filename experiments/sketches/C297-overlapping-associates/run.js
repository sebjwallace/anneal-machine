// C297 · Overlapping associates. See hypothesis.md (written before this ran).
// Learning: C296's tire arm (C294's local learning, no wipe, tiring), in a world of families (a hub with two associates).
// Tests: C295's local modulation at three gains; long cues of hubs and associates. One run per command:
// WORLD=families|none node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, LIT = 12, THINGS = 64, PER = 4, PAIRED = 0.8, HOLD = 3, EPISODE = 60;
const OPEN = 3, WAIT = 8, PRUNE = 0.1, SPROUT = 0.002, BLOCK_OPEN = 8, LINKS = 6, EPISODES = 1600, EVERY = 200; // chosen beforehand
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03, TIRING = { rate: 0.05, recovery: 0.9 };
const GAINS = [0, 0.1, 0.2], LONG = 150, HUB_REPEATS = 5, ASSOC_REPEATS = 3, ACTIVE = 2; // tests, chosen beforehand
const WORLD = process.env.WORLD || 'families';
const CHECK = process.env.CHECK === '1'; // added after the first run (disclosed): readings only, no random draws; gain 0 only
const chk = { shownLink: 0, sibRelayed: 0, otherRelayed: [] };
if (!['families', 'none'].includes(WORLD)) throw new Error('bad WORLD');

const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
// C284's things (same seed); families from a new seed
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const fr = makeRandom(5900001);
const famOrder = fr.shuffle([...Array(THINGS).keys()]);
const families = []; for (let f = 0; f < 21; f++) families.push({ hub: famOrder[3 * f], assoc: [famOrder[3 * f + 1], famOrder[3 * f + 2]] });
const famOf = new Int32Array(THINGS).fill(-1), role = new Int32Array(THINGS).fill(-1); // role: 0 hub, 1 or 2 associate
families.forEach((F, f) => { famOf[F.hub] = f; role[F.hub] = 0; F.assoc.forEach((k, i) => { famOf[k] = f; role[k] = i + 1; }); });
const linked = (x, y) => famOf[x] >= 0 && famOf[x] === famOf[y] && (role[x] === 0) !== (role[y] === 0); // hub with an associate
const siblings = (x, y) => famOf[x] >= 0 && famOf[x] === famOf[y] && role[x] > 0 && role[y] > 0 && x !== y;
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
const regionCells = {};
function regionOf(c, l) { const k = `${l}:${W.blockOf(c, l)}:${W.blockOf(c, l - 1)}`; if (!regionCells[k]) { const below = W.blockOf(c, l - 1); regionCells[k] = W.BLOCK_CELLS[l][W.blockOf(c, l)].filter((x) => W.blockOf(x, l - 1) !== below); } return regionCells[k]; }

const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
const blockGate = new Int32Array(N);
for (let c = 0; c < N; c++) blockGate[c] = sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const slotGate = new Int32Array(N * 4).fill(-1), slotSource = new Int32Array(N * 4).fill(-1);
const live = new Set(), gateSlot = new Map(), pending = new Map();
const random = makeRandom(5910001 + (WORLD === 'families' ? 0 : 10)), grow = makeRandom(5920001), ep = makeRandom(5930001 + (WORLD === 'families' ? 0 : 10));
const avg = new Float64Array(N), offset = new Float64Array(N);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING };

function step(s) { // C296's tire arm, unchanged
  sub.sweep(random, opts);
  for (let c = 0; c < N; c++) { avg[c] += AVG * (sub.on[c] - avg[c]); offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - TARGET))); }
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
  const o = { link: 0, sibling: 0, same: 0, other: 0, hubIn: 0, assocIn: 0 };
  for (let c = 0; c < N; c++) for (let i = 0; i < 4; i++) {
    const src = slotSource[c * 4 + i]; if (src < 0) continue;
    const tb = thingOf[blockOfCell[c]], ts = thingOf[src];
    if (tb === ts) o.same++; else if (linked(tb, ts)) { o.link++; if (role[tb] === 0) o.hubIn++; else o.assocIn++; } else if (siblings(tb, ts)) o.sibling++; else o.other++;
  }
  return o;
}

const thingsActive = () => { const lit = BLOCKS.map((cells) => { let n = 0; for (const c of cells) n += sub.on[c]; return n >= LIT; }); return modulesOf.map((ms) => ms.filter((b) => lit[b]).length >= ACTIVE); };
const started = Date.now();
say(`C297 · overlapping associates · world ${WORLD === 'families' ? '21 families (a hub with two associates; hub–associate pairs 80% of episodes)' : 'random pairs (control; families defined, never shown)'} · C296's tire arm (local learning, no wipe, tiring ${TIRING.rate} / ${TIRING.recovery}) · ${EPISODES} episodes of ${EPISODE} sweeps`);
let s = 0;
for (let e = 1; e <= EPISODES; e++) {
  let a, b2;
  if (WORLD === 'families' && ep.next() < PAIRED) { const F = families[ep.below(21)]; a = F.hub; b2 = F.assoc[ep.below(2)]; }
  else { a = ep.below(THINGS); b2 = a; for (let k = 0; k < 100 && (b2 === a || (WORLD === 'families' && linked(a, b2))); k++) b2 = ep.below(THINGS); } // bounded redraw
  for (const k of [a, b2]) for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  const isLink = linked(a, b2), sib = isLink ? families[famOf[a]].assoc.find((k) => k !== a && k !== b2) : -1, ever = new Uint8Array(THINGS);
  for (let t = 0; t < EPISODE; t++) { if (t === HOLD) sub.held.fill(0); s++; step(s); if (CHECK && isLink && t >= HOLD) thingsActive().forEach((v, j) => { if (v) ever[j] = 1; }); } // fixed length
  if (CHECK && isLink && e > 400) { chk.shownLink++; chk.sibRelayed += ever[sib]; const o = []; for (let j = 0; j < THINGS; j++) if (famOf[j] !== famOf[a]) o.push(ever[j]); chk.otherRelayed.push(mean(o)); }
  if (e % EVERY === 0) { const r = routes(); say(`  ${e}: gates ${live.size} · mean offset ${mean([...offset]).toFixed(2)} · routes (gates) hub–associate ${r.link} (into hubs ${r.hubIn}, into associates ${r.assocIn}), sibling ${r.sibling}, same ${r.same}, other ${r.other}`); }
}
const r = routes();
say('');
say(`routes at the end (gates): hub–associate ${r.link} (into hubs ${r.hubIn}, into associates ${r.assocIn}) · sibling ${r.sibling} · same thing ${r.same} · other ${r.other}`);
say(`  per family link ${(r.link / 42).toFixed(1)} · per sibling pair ${(r.sibling / 21).toFixed(1)} · per other ordered pair of things ${(r.other / (THINGS * (THINGS - 1) - 84 - 42)).toFixed(2)}`);

// ---- tests (learning off; tiring and the regulator running; C295's modulation) ----
const learnedOffset = Float64Array.from(offset), learnedAvg = Float64Array.from(avg);
const sourcesOfCell = Array.from({ length: N }, (_, c) => { const l = []; for (let i = 0; i < 4; i++) if (slotSource[c * 4 + i] >= 0) l.push(slotSource[c * 4 + i]); return l; });
const D = new Float64Array(M), eff = new Float64Array(N);
function modStep(rnd, gain, st) {
  for (let b = 0; b < M; b++) { let a = 0; for (const c of BLOCKS[b]) a += st.avg[c]; D[b] = 100 * (a / 16 - TARGET); }
  for (let c = 0; c < N; c++) { let m = 0; for (const src of sourcesOfCell[c]) m += D[src]; eff[c] = st.offset[c] + gain * m; }
  sub.offset.set(eff);
  sub.sweep(rnd, opts);
  for (let c = 0; c < N; c++) { st.avg[c] += AVG * (sub.on[c] - st.avg[c]); st.offset[c] = Math.max(-BOUND, Math.min(BOUND, st.offset[c] + SPEED * (st.avg[c] - TARGET))); }
}
function longCue(k, gain, rnd) { // hold k 3 sweeps on a cleared sheet, run LONG free; each sweep, which things are active
  const st = { offset: Float64Array.from(learnedOffset), avg: Float64Array.from(learnedAvg) };
  sub.clear(); for (const b of modulesOf[k]) sub.hold(BLOCKS[b]);
  const trace = [];
  for (let t = 0; t < HOLD + LONG; t++) { if (t === HOLD) sub.held.fill(0); modStep(rnd, gain, st); if (t >= HOLD) trace.push(thingsActive()); } // fixed sweeps
  return trace;
}
const results = { world: WORLD, routes: r, gains: [] };
if (CHECK) {
  const byRole = (rl) => { const v = []; for (let k = 0; k < THINGS; k++) if (rl === -1 ? famOf[k] < 0 : role[k] === rl || (rl === 1 && role[k] === 2)) for (const b of modulesOf[k]) for (const c of BLOCKS[b]) v.push(learnedOffset[c]); return mean(v); };
  say(`check · during learning (episodes 401 to 1600), when a hub was shown with one associate (${chk.shownLink} episodes): the other associate became active in ${chk.sibRelayed} (${(100 * chk.sibRelayed / chk.shownLink).toFixed(1)}%); a given thing outside the family ${(100 * mean(chk.otherRelayed)).toFixed(1)}%`);
  say(`check · learned offsets: hub cells ${byRole(0).toFixed(2)} · associate cells ${byRole(1).toFixed(2)} · the loner's ${byRole(-1).toFixed(2)}`);
  const rnd = makeRandom(5940001);
  // hub cue, then associate cue, module by module, with a fresh trace of lit modules
  const modTrace = (k) => { const st = { offset: Float64Array.from(learnedOffset), avg: Float64Array.from(learnedAvg) }; sub.clear(); for (const b of modulesOf[k]) sub.hold(BLOCKS[b]); const ever = new Uint8Array(M); for (let t = 0; t < HOLD + LONG; t++) { if (t === HOLD) sub.held.fill(0); modStep(rnd, 0, st); if (t >= HOLD) BLOCKS.forEach((cells, b) => { let n = 0; for (const c of cells) n += sub.on[c]; if (n >= LIT) ever[b] = 1; }); } return ever; };
  const fromHub = [], fromAssoc = [];
  for (const F of families) { const e1 = modTrace(F.hub); fromHub.push(mean(F.assoc.flatMap((k) => modulesOf[k].map((b) => e1[b])))); for (const k of F.assoc) { const e2 = modTrace(k); fromAssoc.push(mean(modulesOf[F.hub].map((b) => e2[b]))); } }
  say(`check · modules lit (gain 0, one pass): from a hub cue, its associates' modules ${(100 * mean(fromHub)).toFixed(1)}% · from an associate cue, its hub's modules ${(100 * mean(fromAssoc)).toFixed(1)}%`);
  fs.writeFileSync(path.join(__dirname, `check-${WORLD}.txt`), out.join('\n') + '\n'); process.exit(0);
}
say('');
for (const gain of GAINS) {
  const rnd = makeRandom(5940001 + Math.round(gain * 100));
  // hub cues
  const h = { cues: 0, B: 0, C: 0, either: 0, both: 0, atOnce: 0, apart: 0, switches: 0, hubBack: 0, others: [] };
  for (let rep = 0; rep < HUB_REPEATS; rep++) for (const F of families) {
    const tr = longCue(F.hub, gain, rnd), [b, c] = F.assoc;
    const bEver = tr.some((x) => x[b]), cEver = tr.some((x) => x[c]), once = tr.some((x) => x[b] && x[c]);
    let last = 0, sw = 0; for (const x of tr) { const st = x[b] && !x[c] ? 1 : x[c] && !x[b] ? 2 : 0; if (st && last && st !== last) sw++; if (st) last = st; }
    h.cues++; h.B += bEver; h.C += cEver; h.either += bEver || cEver; h.both += bEver && cEver; h.atOnce += once; h.apart += bEver && cEver && !once; h.switches += sw;
    const o = []; for (let j = 0; j < THINGS; j++) if (famOf[j] !== famOf[F.hub] || famOf[j] < 0) o.push(tr.some((x) => x[j]) ? 1 : 0); h.others.push(mean(o));
  }
  const pB = h.B / h.cues, pC = h.C / h.cues;
  // associate cues
  const a = { cues: 0, hub: 0, sib: 0, sibAfterHub: 0, others: [] };
  for (let rep = 0; rep < ASSOC_REPEATS; rep++) for (const F of families) for (let i = 0; i < 2; i++) {
    const k = F.assoc[i], sib = F.assoc[1 - i], tr = longCue(k, gain, rnd);
    const hubT = tr.findIndex((x) => x[F.hub]), sibT = tr.findIndex((x) => x[sib]);
    a.cues++; a.hub += hubT >= 0; a.sib += sibT >= 0; a.sibAfterHub += hubT >= 0 && sibT > hubT;
    const o = []; for (let j = 0; j < THINGS; j++) if (famOf[j] !== famOf[k] || famOf[j] < 0) o.push(tr.some((x) => x[j]) ? 1 : 0); a.others.push(mean(o));
  }
  say(`gain ${String(gain).padEnd(3)}: hub cues (${h.cues}): associate B ${h.B}, C ${h.C}, either ${h.either}, both ${h.both} (independence predicts ${(h.cues * pB * pC).toFixed(1)}): at once ${h.atOnce}, one after the other only ${h.apart}; switches ${h.switches}; a given other thing ${(100 * mean(h.others)).toFixed(1)}%`);
  say(`          associate cues (${a.cues}): hub ${a.hub} · sibling ${a.sib} (after the hub ${a.sibAfterHub}) · a given other thing ${(100 * mean(a.others)).toFixed(1)}%`);
  results.gains.push({ gain, hub: { ...h, others: mean(h.others), independence: h.cues * pB * pC }, assoc: { ...a, others: mean(a.others) } });
}
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${WORLD}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${WORLD}.json`), JSON.stringify(results, null, 1));

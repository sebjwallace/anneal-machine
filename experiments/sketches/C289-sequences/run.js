// C289 · Sequences. See hypothesis.md (written before this ran). Builds on C286 (learning, self-balancing) and C287 (rest).
// One run per command: RUN=succession-ordered | succession-shuffled | coactivity-ordered node run.js
// CHECK=1 (added after the run, disclosed): rest read every sweep instead of every 10, to see order within fast relay
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, LEVELS = [2, 3, 4, 5];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, LIT = 12, THINGS = 64, PER = 4, ACTIVE = 2, SEQ = 4;
const STEP = 6, EPISODE = 40, AFTER = 8, W_PRUNE = 0.1, S_GROW = 0.1, EPISODES = 2400, EVERY = 200; // chosen beforehand
const CHECK = !!process.env.CHECK;
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.05, REST = 3000, READ = CHECK ? 1 : 10, RECALL = 40, CUE = 3;
const RUN = process.env.RUN || 'succession-ordered';
const [RULE, WORLD] = RUN.split('-');
if (!['succession', 'coactivity'].includes(RULE) || !['ordered', 'shuffled'].includes(WORLD)) throw new Error('bad RUN');

const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
// the world: C284's things and modules; 16 sequences of 4 (a new seed)
const wr = makeRandom(4600001);
const order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const seqOrder = makeRandom(5000001).shuffle([...Array(THINGS).keys()]);
const sequences = Array.from({ length: THINGS / SEQ }, (_, q) => seqOrder.slice(q * SEQ, (q + 1) * SEQ));
const seqOf = new Int32Array(THINGS), posOf = new Int32Array(THINGS);
sequences.forEach((s, q) => s.forEach((k, i) => { seqOf[k] = q; posOf[k] = i; }));
const candidates = BLOCKS.map((cells) => {
  const any = cells[0], byLevel = {};
  for (const l of LEVELS) { const inner = W.blockOf(any, l - 1); byLevel[l] = [...new Set(W.BLOCK_CELLS[l][W.blockOf(any, l)].filter((x) => W.blockOf(x, l - 1) !== inner).map((x) => W.blockOf(x, 1)))]; }
  return byLevel;
});
// a route's kind: the receiver b listens to source src
function kindOf(b, src) {
  const tb = thingOf[b], ts = thingOf[src];
  if (tb === ts) return 'same';
  if (seqOf[tb] !== seqOf[ts]) return 'unrelated';
  const d = posOf[tb] - posOf[ts];
  return d === 1 ? 'forward' : d === -1 ? 'backward' : 'skip';
}
const KINDS = ['same', 'forward', 'backward', 'skip', 'unrelated'];
const routes = (slots) => { const o = Object.fromEntries(KINDS.map((k) => [k, 0])); for (let b = 0; b < M; b++) for (const l of LEVELS) if (slots[b][l]) o[kindOf(b, slots[b][l].source)]++; return o; };
const litOf = (sub) => BLOCKS.map((cells) => cells.reduce((n, c) => n + sub.on[c], 0) >= LIT);
const regulate = (sub, bal) => { for (let c = 0; c < N; c++) { bal.avg[c] += AVG * (sub.on[c] - bal.avg[c]); bal.offset[c] = Math.max(-BOUND, Math.min(BOUND, bal.offset[c] + SPEED * (bal.avg[c] - TARGET))); } sub.offset.set(bal.offset); };
const sweep = (sub, random, temp) => sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } });

// one episode: show a sequence step by step; returns per-module onset sweeps and whether each module lit at all
function episode(sub, random, shown, bal) {
  const onsets = Array.from({ length: M }, () => []), lit = new Uint8Array(M);
  let prev = new Array(M).fill(false);
  sub.clear(); sub.offset.set(bal.offset);
  for (let s = 0; s < EPISODE; s++) { // fixed length
    if (s % STEP === 0 && s / STEP < shown.length) { sub.held.fill(0); for (const b of modulesOf[shown[s / STEP]]) sub.hold(BLOCKS[b]); }
    if (s === STEP * shown.length) sub.held.fill(0);
    sweep(sub, random, TEMP);
    regulate(sub, bal);
    const now = litOf(sub);
    for (let b = 0; b < M; b++) { if (now[b]) lit[b] = 1; if (now[b] && !prev[b]) onsets[b].push(s); }
    prev = now;
  }
  return { onsets, lit };
}

function learn(seed) {
  const random = makeRandom(seed), grow = makeRandom(seed + 1), ep = makeRandom(seed + 2);
  const slots = BLOCKS.map(() => Object.fromEntries(LEVELS.map((l) => [l, null])));
  const bal = { avg: new Float64Array(N), offset: new Float64Array(N) };
  const trace = [];
  let litSum = 0;
  for (let e = 1; e <= EPISODES; e++) {
    const q = ep.below(sequences.length), shown = WORLD === 'ordered' ? sequences[q] : ep.shuffle([...sequences[q]]);
    const sub = W.buildGates(W.gatesFromSlots(slots));
    const { onsets, lit } = episode(sub, random, shown, bal);
    for (let b = 0; b < M; b++) litSum += lit[b];
    if (RULE === 'succession') { // decided from the episode's onsets, applied at its end
      const first = (b, from, to) => onsets[b].some((t) => t > from && t <= to);
      for (let r = 0; r < M; r++) for (const l of LEVELS) { // pruning: the source turned on, the receiver didn't follow within AFTER
        const sl = slots[r][l]; if (!sl) continue;
        for (const t of onsets[sl.source]) if (!first(r, t, t + AFTER) && grow.next() < W_PRUNE) { slots[r][l] = null; break; }
      }
      for (let b = 0; b < M; b++) for (const t of onsets[b]) for (const l of LEVELS) { // growth: from what turned on within AFTER before
        if (slots[b][l] || grow.next() >= S_GROW) continue;
        const before = candidates[b][l].filter((x) => onsets[x].some((u) => u < t && u >= t - AFTER));
        if (before.length) { const source = before[grow.below(before.length)]; slots[b][l] = { source, links: Int32Array.from(grow.choose(BLOCKS[source], 6)) }; }
      }
    } else { // C286's co-activity rules, per episode
      for (let b = 0; b < M; b++) for (const l of LEVELS) { const sl = slots[b][l]; if (sl && lit[sl.source] && !lit[b] && grow.next() < W_PRUNE) slots[b][l] = null; }
      for (let b = 0; b < M; b++) { if (!lit[b]) continue; for (const l of LEVELS) { if (slots[b][l] || grow.next() >= S_GROW) continue; const here = candidates[b][l].filter((x) => lit[x]); if (here.length) { const source = here[grow.below(here.length)]; slots[b][l] = { source, links: Int32Array.from(grow.choose(BLOCKS[source], 6)) }; } } }
    }
    if (e % EVERY === 0) { let full = 0; for (const sl of slots) for (const l of LEVELS) if (sl[l]) full++; trace.push({ e, p: full / (M * 4), lit: litSum / EVERY, offset: mean([...bal.offset]), routes: routes(slots) }); litSum = 0; }
  }
  return { slots, bal, trace };
}

const activeThings = (lit) => modulesOf.map((ms) => ms.filter((b) => lit[b]).length >= ACTIVE);

// recall in order: hold one thing CUE sweeps on a cleared sheet, run RECALL sweeps, offsets frozen; first active sweep per thing
function recall(slots, bal, cuePos) {
  const sub = W.buildGates(W.gatesFromSlots(slots)), rr = makeRandom(5100001 + cuePos);
  const res = [];
  for (const sq of sequences) {
    const firstOn = new Array(SEQ).fill(null);
    sub.clear(); sub.offset.set(bal.offset); for (const b of modulesOf[sq[cuePos]]) sub.hold(BLOCKS[b]);
    let others = 0; const otherSeen = new Uint8Array(THINGS);
    for (let s = 0; s < RECALL; s++) { // fixed sweeps
      if (s === CUE) sub.held.fill(0);
      sweep(sub, rr, TEMP);
      const act = activeThings(litOf(sub));
      sq.forEach((k, i) => { if (act[k] && firstOn[i] === null) firstOn[i] = s; });
      act.forEach((v, k) => { if (v && seqOf[k] !== seqOf[sq[0]] && !otherSeen[k]) { otherSeen[k] = 1; others++; } });
    }
    res.push({ firstOn, others });
  }
  return res;
}

// rest: cleared, no input, regulating; for each activation, the next activation's kind
function rest(slots, bal0, seed) {
  const sub = W.buildGates(W.gatesFromSlots(slots)), random = makeRandom(seed);
  const bal = { avg: Float64Array.from(bal0.avg), offset: Float64Array.from(bal0.offset) };
  sub.clear(); sub.offset.set(bal.offset);
  const readings = [];
  for (let s = 1; s <= REST; s++) { sweep(sub, random, TEMP); regulate(sub, bal); if (s % READ === 0) readings.push(activeThings(litOf(sub))); } // fixed sweeps
  const acts = []; readings.forEach((a, r) => a.forEach((v, k) => { if (v && (r === 0 || !readings[r - 1][k])) acts.push({ k, r }); }));
  const next = { forward: 0, backward: 0, skip: 0, unrelated: 0 }; let chain = 0, best = 0, n = 0;
  for (let i = 0; i < acts.length; i++) {
    const { k, r } = acts[i], later = acts.filter((x) => x.r > r && x.k !== k);
    if (!later.length) continue;
    const r2 = later[0].r, firsts = later.filter((x) => x.r === r2).map((x) => x.k);
    n++;
    const kinds = firsts.map((j) => (seqOf[j] !== seqOf[k] ? 'unrelated' : posOf[j] - posOf[k] === 1 ? 'forward' : posOf[j] - posOf[k] === -1 ? 'backward' : 'skip'));
    const kind = kinds.includes('forward') ? 'forward' : kinds.includes('backward') ? 'backward' : kinds.includes('skip') ? 'skip' : 'unrelated';
    next[kind]++;
  }
  // longest run of forward steps: chains of activations each the next in sequence of the previous, within 5 readings
  for (const a of acts) {
    let cur = a, len = 0;
    for (let guard = 0; guard < SEQ; guard++) { // bounded by the sequence length
      const nx = acts.find((x) => x.r > cur.r && x.r <= cur.r + (CHECK ? 5 : 5) && seqOf[x.k] === seqOf[cur.k] && posOf[x.k] === posOf[cur.k] + 1);
      if (!nx) break; len++; cur = nx;
    }
    chain = Math.max(chain, len);
  }
  return { activations: acts.length, next, n, longestForward: chain };
}

const started = Date.now();
say(`C289 · sequences · rule ${RULE} · world ${WORLD} · 16 sequences of 4 things (each 4 scattered modules); an episode shows one sequence, a thing every ${STEP} sweeps (held), ${EPISODE} sweeps; ${RULE === 'succession' ? `succession: a module turning on may sprout (s ${S_GROW}) from a module that turned on within the ${AFTER} sweeps before; a source turning on whose receiver doesn't turn on within ${AFTER} withers (${W_PRUNE})` : `C286's co-activity rules per episode (s ${S_GROW}, prune ${W_PRUNE})`}; self-balancing target ${TARGET}; temperature ${TEMP}; bare start; ${EPISODES} episodes`);
const { slots, bal, trace } = learn(5200001 + (RULE === 'succession' ? 0 : 100) + (WORLD === 'ordered' ? 0 : 10));
say('');
say(`every ${EVERY} episodes: slots full / modules lit per episode / mean offset / routes forward, backward, skip, same, unrelated`);
for (const t of trace) say(`  ${t.e}: ${t.p.toFixed(2)} / ${t.lit.toFixed(1)} / ${t.offset.toFixed(2)} / ${t.routes.forward}, ${t.routes.backward}, ${t.routes.skip}, ${t.routes.same}, ${t.routes.unrelated}`);
const fromA = recall(slots, bal, 0), fromB = recall(slots, bal, 1);
const share = (xs) => (xs.length ? xs.filter(Boolean).length / xs.length : 0);
const bOn = fromA.map((r) => r.firstOn[1] !== null), cAfterB = fromA.map((r) => r.firstOn[1] !== null && r.firstOn[2] !== null && r.firstOn[2] > r.firstOn[1]), dAfterC = fromA.map((r) => r.firstOn[2] !== null && r.firstOn[3] !== null && r.firstOn[3] > r.firstOn[2]);
const cOnB = fromB.map((r) => r.firstOn[2] !== null), aOnB = fromB.map((r) => r.firstOn[0] !== null);
const firstFromB = fromB.map((r) => (r.firstOn[2] === null && r.firstOn[0] === null ? 'none' : r.firstOn[0] === null ? 'forward' : r.firstOn[2] === null ? 'backward' : r.firstOn[2] < r.firstOn[0] ? 'forward' : r.firstOn[2] > r.firstOn[0] ? 'backward' : 'together'));
say('');
say(`recall from A (16 sequences): B on ${(100 * share(bOn)).toFixed(0)}% · C after B ${(100 * share(cAfterB)).toFixed(0)}% · D after C ${(100 * share(dAfterC)).toFixed(0)}% · things outside the sequence lit, mean ${mean(fromA.map((r) => r.others)).toFixed(1)}`);
say(`recall from B: C on ${(100 * share(cOnB)).toFixed(0)}% · A on ${(100 * share(aOnB)).toFixed(0)}% · first to come on: forward (C) ${firstFromB.filter((x) => x === 'forward').length}, backward (A) ${firstFromB.filter((x) => x === 'backward').length}, together ${firstFromB.filter((x) => x === 'together').length}, none ${firstFromB.filter((x) => x === 'none').length}`);
const r = rest(slots, bal, 5300001 + (RULE === 'succession' ? 0 : 100) + (WORLD === 'ordered' ? 0 : 10));
say(`rest (${REST} sweeps): activations ${r.activations} · next activation forward ${r.next.forward}, backward ${r.next.backward}, skip ${r.next.skip}, unrelated ${r.next.unrelated} (of ${r.n}) · longest run of forward steps ${r.longestForward}`);
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
if (CHECK) { fs.writeFileSync(path.join(__dirname, `out-check-${RUN}.txt`), out.join('\n') + '\n'); } else {
fs.writeFileSync(path.join(__dirname, `out-${RUN}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${RUN}.json`), JSON.stringify({ RUN, trace, final: routes(slots), fromA, fromB, rest: r }, null, 1)); }

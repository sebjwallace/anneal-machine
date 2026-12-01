// C280 · Letting repetition count. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE, distance } = require('./sheet.js');

const FEATURES = 12, FEATURE_CELLS = 20, FEATURE_RADIUS = 5, SHOWN = 0.6, PAIRS = 18, USUAL = 0.8;
const EXPERIENCES = 300, PRESENT = 15, WORLDS = 4, CUES = 5, TEST = 40, NEAR = 16;
const STOPS = [{ name: '80%', share: 0.8 }, { name: '100%', share: 1 }, { name: 'never', share: Infinity }], REACHES = [4, 8], CUE_SHARES = [0.3, 0.6];
const FREQ_BINS = [[0, 0, '0'], [1, 2, '1–2'], [3, 9, '3–9'], [10, 1e9, '10+']];
const DYN = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => (x === null || x === undefined ? '  – ' : `${Math.round(100 * x)}%`.padStart(4));
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : null);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);

function makeWorld(random) { // C279's (C252's) world, with centres kept
  const centres = [], features = Array.from({ length: FEATURES }, () => {
    const cx = random.below(SIDE), cy = random.below(SIDE), patch = [];
    centres.push([cx, cy]);
    for (let dy = -FEATURE_RADIUS; dy <= FEATURE_RADIUS; dy++) for (let dx = -FEATURE_RADIUS; dx <= FEATURE_RADIUS; dx++) if (dx * dx + dy * dy <= FEATURE_RADIUS ** 2) patch.push(cellAt(cx + dx, cy + dy));
    return random.choose(patch, FEATURE_CELLS);
  });
  const all = []; for (let a = 0; a < FEATURES; a++) for (let b = a + 1; b < FEATURES; b++) all.push([a, b]);
  return { features, centres, usual: random.choose(all, PAIRS) };
}
const apart = (p, q) => Math.hypot(Math.min(Math.abs(p[0] - q[0]), SIDE - Math.abs(p[0] - q[0])), Math.min(Math.abs(p[1] - q[1]), SIDE - Math.abs(p[1] - q[1])));
// C279's forming, with the stop as a setting
function form(sub, r, stop) {
  const on = []; for (let c = 0; c < sub.size; c++) if (sub.on[c]) on.push(c);
  let formed = 0;
  for (const c of on) {
    if (sub.ownedGates[c].some((g) => sub.gateOn[g] >= stop * sub.gateMembers[g].length)) continue;
    const members = on.filter((m) => m !== c && distance(m, c) <= r);
    if (members.length && sub.addGate(c, members) >= 0) formed++;
  }
  return formed;
}

say(`C280 · letting repetition count · C279's sheet and world (${FEATURES} features of ${FEATURE_CELLS}, ${PAIRS} usual pairs, ${USUAL * 100}% of ${EXPERIENCES} experiences; each feature ${SHOWN * 100}% shown afresh; ${PRESENT} sweeps, then forming within reach r unless a gate is at least the stop share on); gates t ${DYN.t}, temperature ${DYN.temperature}; ${WORLDS} worlds (C279's)`);
say(`per row: gates (mean size) · per cue: rest · partners · never-paired · outside (× a feature) | near: partners vs never | far: partners vs never | near pairs by times shown together (0 · 1–2 · 3–9 · 10+): how much the other lights`);
const started = Date.now();
for (const r of REACHES) for (const stop of STOPS) {
  const acc = { gates: [], size: [] }, per = Object.fromEntries(CUE_SHARES.map((q) => [q, { rest: [], partner: [], other: [], outside: [], nearP: [], nearO: [], farP: [], farO: [], freq: FREQ_BINS.map(() => []) }]));
  for (let w = 0; w < WORLDS; w++) {
    const world = makeWorld(makeRandom(4900000 + w)), stream = makeRandom(4910000 + w);
    const together = Array.from({ length: FEATURES }, () => new Int32Array(FEATURES));
    const pages = Array.from({ length: EXPERIENCES }, () => { const pair = stream.next() < USUAL ? world.usual[stream.below(PAIRS)] : stream.choose([...Array(FEATURES).keys()], 2); together[pair[0]][pair[1]]++; together[pair[1]][pair[0]]++; return pair.flatMap((f) => stream.choose(world.features[f], Math.round(SHOWN * FEATURE_CELLS))); });
    const sub = new GatedSubstrate(); sub.addColumn(sub.addPlace(), SIDE * SIDE); sub.seal();
    const random = makeRandom(4920000 + w);
    for (const page of pages) { sub.clear(); sub.hold(page); for (let s = 0; s < PRESENT; s++) sub.sweep(random, DYN); form(sub, r, stop.share); }
    acc.gates.push(sub.gateCount()); acc.size.push(mean(sub.gateMembers.map((m) => m.length)) ?? 0);
    const inFeature = new Set(world.features.flat());
    const isPartner = (a, b) => world.usual.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    for (const q of CUE_SHARES) {
      const P = per[q], test = makeRandom(4930000 + w + Math.round(q * 100));
      for (let f = 0; f < FEATURES; f++) for (let k = 0; k < CUES; k++) {
        const cue = test.choose(world.features[f], Math.round(q * FEATURE_CELLS)), rest = world.features[f].filter((c) => !cue.includes(c));
        sub.clear(); sub.hold(cue);
        for (let s = 0; s < TEST; s++) sub.sweep(test, DYN);
        const share = (cells) => mean(cells.map((c) => sub.on[c]));
        P.rest.push(share(rest));
        for (let g = 0; g < FEATURES; g++) {
          if (g === f) continue;
          const sh = share(world.features[g]), near = apart(world.centres[f], world.centres[g]) < NEAR;
          if (isPartner(f, g)) { P.partner.push(sh); (near ? P.nearP : P.farP).push(sh); } else { P.other.push(sh); (near ? P.nearO : P.farO).push(sh); }
          if (near) { const n = together[f][g], b = FREQ_BINS.findIndex(([lo, hi]) => n >= lo && n <= hi); P.freq[b].push(sh); }
        }
        let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inFeature.has(c)) o++; P.outside.push(o / FEATURE_CELLS);
      }
    }
  }
  const row = { reach: r, stop: stop.name, gates: mean(acc.gates), size: mean(acc.size), cues: {} };
  for (const q of CUE_SHARES) { const P = per[q]; row.cues[q] = { rest: mean(P.rest), partner: mean(P.partner), other: mean(P.other), outside: mean(P.outside), nearP: mean(P.nearP), nearO: mean(P.nearO), farP: mean(P.farP), farO: mean(P.farO), freq: P.freq.map((v) => ({ n: v.length / CUES, lit: mean(v) })) }; }
  results.push(row);
  say(`reach ${r}, stop ${stop.name}: gates ${Math.round(row.gates)} (${row.size.toFixed(1)})`);
  for (const q of CUE_SHARES) { const c = row.cues[q]; say(`  cue ${q * 100}% | rest ${pct(c.rest)} · partners ${pct(c.partner)} · never-paired ${pct(c.other)} · outside ${c.outside.toFixed(2)} | near ${pct(c.nearP)} vs ${pct(c.nearO)} | far ${pct(c.farP)} vs ${pct(c.farO)} | by times together: ${c.freq.map((b, i) => `${FREQ_BINS[i][2]}: ${pct(b.lit)} (${b.n})`).join(' · ')}`); }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

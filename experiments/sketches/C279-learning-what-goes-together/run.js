// C279 · Learning what goes together. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE, distance } = require('./sheet.js');

const FEATURES = 12, FEATURE_CELLS = 20, FEATURE_RADIUS = 5, SHOWN = 0.6, PAIRS = 18, USUAL = 0.8;
const EXPERIENCES = 300, PRESENT = 15, EXPLAINED = 0.8, WORLDS = 4, CUES = 5, TEST = 40, NEAR = 16;
const REACHES = [4, 8, 16, 32, Infinity];
const CHECK = !!process.env.CHECK; // check added after the first run (disclosed in findings.md): cue 60% of a feature instead of 30%, everything else the same
const CUE_SHARE = CHECK ? 0.6 : 0.3;
const DYN = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => (x === null ? '  – ' : `${Math.round(100 * x)}%`.padStart(4));
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : null);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);

// C252's world, made by the code; with each feature's centre kept
function makeWorld(random) {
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

// C252's forming, with the reach as a setting
function form(sub, r) {
  const on = []; for (let c = 0; c < sub.size; c++) if (sub.on[c]) on.push(c);
  let formed = 0;
  for (const c of on) {
    if (sub.ownedGates[c].some((g) => sub.gateOn[g] >= EXPLAINED * sub.gateMembers[g].length)) continue;
    const members = on.filter((m) => m !== c && distance(m, c) <= r);
    if (members.length && sub.addGate(c, members) >= 0) formed++;
  }
  return formed;
}

say(`C279 · learning what goes together${CHECK ? ' · CHECK (after the first run): cue 60%' : ''} · C252's sheet and world (${FEATURES} features of ${FEATURE_CELLS} cells, ${PAIRS} usual pairs, ${USUAL * 100}% of experiences a usual pair; ${EXPERIENCES} experiences, each feature ${SHOWN * 100}% shown, ${PRESENT} sweeps, then forming within reach r unless ${EXPLAINED * 100}% explained); gates t ${DYN.t}, temperature ${DYN.temperature}; ${WORLDS} worlds, the same for every reach`);
say(`per row: gates (mean size) · from a ${CUE_SHARE * 100}% cue: rest of the feature · usual partners · never-paired features · cells on outside features (× a feature) | partners vs never-paired, near (centres under ${NEAR} apart) and far`);
const started = Date.now();
for (const r of REACHES) {
  const acc = { gates: [], size: [], rest: [], partner: [], other: [], outside: [], nearP: [], nearO: [], farP: [], farO: [] };
  for (let w = 0; w < WORLDS; w++) {
    const world = makeWorld(makeRandom(4900000 + w)), stream = makeRandom(4910000 + w);
    const pages = Array.from({ length: EXPERIENCES }, () => { const pair = stream.next() < USUAL ? world.usual[stream.below(PAIRS)] : stream.choose([...Array(FEATURES).keys()], 2); return pair.flatMap((f) => stream.choose(world.features[f], Math.round(SHOWN * FEATURE_CELLS))); });
    const sub = new GatedSubstrate(); sub.addColumn(sub.addPlace(), SIDE * SIDE); sub.seal();
    const random = makeRandom(4920000 + w);
    for (const page of pages) { sub.clear(); sub.hold(page); for (let s = 0; s < PRESENT; s++) sub.sweep(random, DYN); form(sub, r); }
    acc.gates.push(sub.gateCount()); acc.size.push(mean(sub.gateMembers.map((m) => m.length)) ?? 0);
    const inFeature = new Set(world.features.flat()), test = makeRandom(4930000 + w);
    const isPartner = (a, b) => world.usual.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    for (let f = 0; f < FEATURES; f++) {
      for (let k = 0; k < CUES; k++) {
        const cue = test.choose(world.features[f], Math.round(CUE_SHARE * FEATURE_CELLS)), rest = world.features[f].filter((c) => !cue.includes(c));
        sub.clear(); sub.hold(cue);
        for (let s = 0; s < TEST; s++) sub.sweep(test, DYN);
        const share = (cells) => mean(cells.map((c) => sub.on[c]));
        acc.rest.push(share(rest));
        for (let g = 0; g < FEATURES; g++) {
          if (g === f) continue;
          const sh = share(world.features[g]), near = apart(world.centres[f], world.centres[g]) < NEAR;
          if (isPartner(f, g)) { acc.partner.push(sh); (near ? acc.nearP : acc.farP).push(sh); } else { acc.other.push(sh); (near ? acc.nearO : acc.farO).push(sh); }
        }
        let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inFeature.has(c)) o++; acc.outside.push(o / FEATURE_CELLS);
      }
    }
  }
  const row = Object.fromEntries(Object.entries(acc).map(([k, v]) => [k, mean(v)]));
  row.counts = { nearP: acc.nearP.length / CUES, nearO: acc.nearO.length / CUES, farP: acc.farP.length / CUES, farO: acc.farO.length / CUES };
  results.push({ reach: r === Infinity ? 'sheet' : r, ...row });
  say(`  reach ${String(r === Infinity ? 'sheet' : r).padEnd(5)} | gates ${String(Math.round(row.gates)).padStart(5)} (${row.size.toFixed(1).padStart(5)}) · rest ${pct(row.rest)} · partners ${pct(row.partner)} · never-paired ${pct(row.other)} · outside ${row.outside.toFixed(2)} | near: partners ${pct(row.nearP)} vs ${pct(row.nearO)} · far: partners ${pct(row.farP)} vs ${pct(row.farO)} (pairs: near ${row.counts.nearP}/${row.counts.nearO}, far ${row.counts.farP}/${row.counts.farO})`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, CHECK ? 'out-check.txt' : 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, CHECK ? 'results-check.json' : 'results.json'), JSON.stringify(results, null, 1));

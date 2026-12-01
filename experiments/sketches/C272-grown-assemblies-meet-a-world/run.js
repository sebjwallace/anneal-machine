// C272 · Grown assemblies meet a world. See hypothesis.md.
// ARM=blank node run.js ; ARM=encouragement node run.js ; ARM=grown node run.js   (separate commands to keep each under ten minutes)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE, distance } = require('./sheet.js');

const ARM = process.env.ARM || 'blank';
const N = SIDE * SIDE, T = 0.25, TEMP = 0.3, REACH = 8, BETA = 0.15, ENCOURAGE = 2;
const APPROACH = 150, HOLD = 600, BONDING = 600, FORM_EVERY = 20, BOND_R = 4, EXPLAINED = 0.8, MIN_ASSEMBLY = 8;
const FEATURES = 12, FEATURE_CELLS = 20, FEATURE_RADIUS = 5, SHOWN = 0.6, PAIRS = 18, USUAL = 0.8;
const EXPERIENCES = 300, SNAPSHOTS = [50, 300], PRESENT = 15, WORLD_R = 4, TEST = 40, TRIALS = 3, MAX_GROWN_TESTS = 10;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);
const within = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), list = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) list.push(cellAt(x + dx, y + dy)); return Int32Array.from(list); });
const near2 = within(ENCOURAGE), near4 = within(BOND_R), rivals = within(REACH);
const dyn = (beta = BETA) => ({ t: T, beta: 0, temperature: TEMP, inhibition: { neighbours: rivals, beta } });

// C252's world, made by the code
function makeWorld(random) {
  const features = Array.from({ length: FEATURES }, () => {
    const cx = random.below(SIDE), cy = random.below(SIDE), patch = [];
    for (let dy = -FEATURE_RADIUS; dy <= FEATURE_RADIUS; dy++) for (let dx = -FEATURE_RADIUS; dx <= FEATURE_RADIUS; dx++) if (dx * dx + dy * dy <= FEATURE_RADIUS ** 2) patch.push(cellAt(cx + dx, cy + dy));
    return random.choose(patch, FEATURE_CELLS);
  });
  const all = []; for (let a = 0; a < FEATURES; a++) for (let b = a + 1; b < FEATURES; b++) all.push([a, b]);
  return { features, usual: random.choose(all, PAIRS) };
}
// forming: each cell on gets a gate of the other cells on within r (a neighbour list), unless one of its gates is 80% on
function form(sub, near) {
  const on = []; for (let c = 0; c < N; c++) if (sub.on[c]) on.push(c);
  let formed = 0;
  for (const c of on) {
    if (sub.ownedGates[c].some((g) => sub.gateOn[g] >= EXPLAINED * sub.gateMembers[g].length)) continue;
    const members = []; for (const x of near[c]) if (sub.on[x]) members.push(x);
    if (members.length && sub.addGate(c, members) >= 0) formed++;
  }
  return formed;
}
function assembliesOf(sub, from, to) {
  const parent = Int32Array.from({ length: N }, (_, i) => i), find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const touched = new Uint8Array(N);
  for (let g = from; g < to; g++) { const o = sub.gateOwner[g]; touched[o] = 1; for (const m of sub.gateMembers[g]) { touched[m] = 1; parent[find(m)] = find(o); } }
  const groups = new Map(); for (let c = 0; c < N; c++) if (touched[c]) { const r = find(c); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(c); }
  return [...groups.values()].filter((g) => g.length >= MIN_ASSEMBLY);
}
const settle = (sub, random) => { for (let s = 0; s < TEST; s++) sub.sweep(random, dyn()); };
const shareOn = (sub, cells) => mean(cells.map((c) => sub.on[c]));
// grown assemblies cued by a third: completion of the rest
function testGrown(sub, grown, random) {
  return grown.slice(0, MAX_GROWN_TESTS).map((a) => {
    const anchor = a[random.below(a.length)], s = [...a].sort((p, q) => distance(p, anchor) - distance(q, anchor)), n = Math.round(a.length / 3);
    sub.clear(); sub.hold(s.slice(0, n)); settle(sub, random);
    return shareOn(sub, s.slice(n));
  });
}

say(`C272 · grown assemblies meet a world · arm: ${ARM} · 64 × 64 sheet; dynamics throughout: t ${T}, temperature ${TEMP}, rivalry from non-partners within ${REACH} at β ${BETA}`);
say(`world (C252's): ${FEATURES} features of ${FEATURE_CELLS} cells, ${PAIRS} usual pairs (${USUAL * 100}% of experiences); ${EXPERIENCES} experiences of two features ${SHOWN * 100}% shown, ${PRESENT} sweeps on a cleared sheet, then forming within ${WORLD_R}; ${TRIALS} trials`);
const started = Date.now();
for (let trial = 0; trial < TRIALS; trial++) {
  const world = makeWorld(makeRandom(4000000 + trial)), stream = makeRandom(4010000 + trial), random = makeRandom(4020000 + trial);
  const experiences = Array.from({ length: EXPERIENCES }, () => { const pair = stream.next() < USUAL ? world.usual[stream.below(PAIRS)] : stream.choose([...Array(FEATURES).keys()], 2); return pair.flatMap((f) => stream.choose(world.features[f], Math.round(SHOWN * FEATURE_CELLS))); });
  const sub = new GatedSubstrate(); sub.addColumn(sub.addPlace(), N); sub.seal();
  if (ARM !== 'blank') for (let c = 0; c < N; c++) sub.addGate(c, [...near2[c]]);
  const starting = sub.gateOwner.length;
  let grown = [], grownBefore = [], afterGrowth = starting;
  if (ARM === 'grown') { // C271's growth, reach 8, β 0.15
    const grow = makeRandom(4030000 + trial);
    for (let c = 0; c < N; c++) if (grow.next() < 0.2) sub.set(c, 1);
    for (let s = 1; s <= APPROACH + HOLD + BONDING; s++) {
      sub.sweep(grow, dyn(BETA * Math.min(1, s / APPROACH)));
      if (s > APPROACH + HOLD && s % FORM_EVERY === 0) form(sub, near4);
    }
    afterGrowth = sub.gateOwner.length;
    grown = assembliesOf(sub, starting, afterGrowth);
    grownBefore = testGrown(sub, grown, makeRandom(4040000 + trial));
  }
  const inFeature = new Set(world.features.flat());
  const featureSets = world.features.map((f) => new Set(f));
  say();
  say(`trial ${trial}: ${ARM === 'grown' ? `grown ${grown.length} assemblies (sizes ${grown.map((a) => a.length).sort((a, b) => b - a).slice(0, 6).join(', ')}, …), completing ${pct(mean(grownBefore))} from a third before the world` : 'nothing grown'}`);
  let shown = 0;
  for (const target of SNAPSHOTS) {
    while (shown < target) { sub.clear(); sub.hold(experiences[shown]); for (let s = 0; s < PRESENT; s++) sub.sweep(random, dyn()); sub.held.fill(0); form(sub, near4); shown++; }
    // what the world built
    let worldGates = 0, outside = 0; const touchedByWorld = new Uint8Array(N);
    for (let g = afterGrowth; g < sub.gateOwner.length; g++) { worldGates++; if (!inFeature.has(sub.gateOwner[g])) outside++; touchedByWorld[sub.gateOwner[g]] = 1; }
    // features cued by 30%
    const tr = makeRandom(4050000 + trial * 10 + target), acc = { own: [], partner: [], other: [], outside: [], pulled: [] };
    for (let f = 0; f < FEATURES; f++) {
      const partners = world.usual.filter(([a, b]) => a === f || b === f).map(([a, b]) => (a === f ? b : a)), others = [...Array(FEATURES).keys()].filter((g) => g !== f && !partners.includes(g));
      const overlapping = grown.filter((a) => a.some((c) => featureSets[f].has(c)));
      for (let k = 0; k < 3; k++) {
        const cue = tr.choose(world.features[f], Math.round(0.3 * FEATURE_CELLS)), rest = world.features[f].filter((c) => !cue.includes(c));
        sub.clear(); sub.hold(cue); settle(sub, tr);
        acc.own.push(shareOn(sub, rest));
        if (partners.length) acc.partner.push(mean(partners.map((g) => shareOn(sub, world.features[g]))));
        acc.other.push(mean(others.map((g) => shareOn(sub, world.features[g]))));
        let o = 0; for (let c = 0; c < N; c++) if (sub.on[c] && !inFeature.has(c)) o++; acc.outside.push(o / FEATURE_CELLS);
        if (overlapping.length) acc.pulled.push(mean(overlapping.map((a) => shareOn(sub, a.filter((c) => !featureSets[f].has(c))))));
      }
    }
    const row = { arm: ARM, trial, after: target, worldGates, outside, own: mean(acc.own), partner: mean(acc.partner), other: mean(acc.other), outsideOn: mean(acc.outside), pulled: acc.pulled.length ? mean(acc.pulled) : null };
    if (ARM === 'grown') {
      row.used = grown.filter((a) => a.some((c) => touchedByWorld[c])).length;
      row.underFeature = grown.filter((a) => a.some((c) => inFeature.has(c))).length;
      row.grownAfter = mean(testGrown(sub, grown, makeRandom(4060000 + trial * 10 + target)));
      // grown assemblies that overlap a feature, cued by a third: share of the overlapping features' other cells on
      const gr = makeRandom(4070000 + trial * 10 + target), lit = [];
      for (const a of grown.filter((x) => x.some((c) => inFeature.has(c))).slice(0, MAX_GROWN_TESTS)) {
        const inA = new Set(a), anchor = a[gr.below(a.length)], s = [...a].sort((p, q) => distance(p, anchor) - distance(q, anchor));
        sub.clear(); sub.hold(s.slice(0, Math.round(a.length / 3))); settle(sub, gr);
        const fs2 = world.features.filter((f) => f.some((c) => inA.has(c)));
        lit.push(mean(fs2.map((f) => shareOn(sub, f.filter((c) => !inA.has(c))))));
      }
      row.featuresFromGrown = mean(lit); row.grownBefore = mean(grownBefore); row.grownCount = grown.length;
    }
    results.push(row);
    say(`  after ${String(target).padStart(3)} | world gates ${String(worldGates).padStart(4)} (outside features ${outside}) | feature from 30%: rest ${pct(row.own)} · usual partners ${pct(row.partner)} · others ${pct(row.other)} · outside ${row.outsideOn.toFixed(2)} × feature${ARM === 'grown' ? ` | grown: under a feature ${row.underFeature} of ${grown.length}, used ${row.used}, pulled in by a feature ${pct(row.pulled ?? 0)}, cued grown lights its features ${pct(row.featuresFromGrown)}, grown completion ${pct(row.grownBefore)} → ${pct(row.grownAfter)}` : ''}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-${ARM}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${ARM}.json`), JSON.stringify(results, null, 1));

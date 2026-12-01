// C258 · A switch between learning and recall (built from C252's run.js; C252's check removed). See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE, distance } = require('./sheet.js');

const FEATURES = 12, FEATURE_CELLS = 20, FEATURE_RADIUS = 5, SHOWN = 0.6, PAIRS = 18, USUAL = 0.8;
const EXPERIENCES = 300, SNAPSHOTS = [50, 150, 300], PRESENT = 15, EXPLAINED = 0.8, TILE = 8;
const DYN = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const tileOf = (cell) => Math.floor((cell % SIDE) / TILE) + (SIDE / TILE) * Math.floor(Math.floor(cell / SIDE) / TILE);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);

// the world: features (patches) and usual pairs, made by the code
function makeWorld(random) {
  const features = Array.from({ length: FEATURES }, () => {
    const cx = random.below(SIDE), cy = random.below(SIDE), patch = [];
    for (let dy = -FEATURE_RADIUS; dy <= FEATURE_RADIUS; dy++) for (let dx = -FEATURE_RADIUS; dx <= FEATURE_RADIUS; dx++) if (dx * dx + dy * dy <= FEATURE_RADIUS ** 2) patch.push(cellAt(cx + dx, cy + dy));
    return random.choose(patch, FEATURE_CELLS);
  });
  const all = [];
  for (let a = 0; a < FEATURES; a++) for (let b = a + 1; b < FEATURES; b++) all.push([a, b]);
  const usual = random.choose(all, PAIRS);
  return { features, usual };
}

function applyCap(sub, k, random) {
  if (k === null) return;
  const tiles = new Map();
  for (let c = 0; c < sub.size; c++) { if (!sub.on[c] || sub.held[c]) continue; const g = tileOf(c); if (!tiles.has(g)) tiles.set(g, []); tiles.get(g).push(c); }
  for (const cells of tiles.values()) {
    if (cells.length <= k) continue;
    const scored = random.shuffle(cells).map((c) => [c, sub.bestMargin(c, DYN.t) - sub.tired[c]]);
    scored.sort((a, b) => b[1] - a[1]);
    for (const [c] of scored.slice(k)) sub.set(c, 0);
  }
}

// forming: every cell on gets a gate of the other cells on within r, unless one of its gates is already 80%+ on
function form(sub, r) {
  const on = [];
  for (let c = 0; c < sub.size; c++) if (sub.on[c]) on.push(c);
  let formed = 0;
  for (const c of on) {
    const explained = sub.ownedGates[c].some((g) => sub.gateOn[g] >= EXPLAINED * sub.gateMembers[g].length);
    if (explained) continue;
    const members = on.filter((m) => m !== c && distance(m, c) <= r);
    if (members.length && sub.addGate(c, members) >= 0) formed++;
  }
  return formed;
}

function survey(sub, world) {
  const inFeature = new Set(world.features.flat());
  let withGate = 0, outside = 0, sizes = [];
  for (let c = 0; c < sub.size; c++) {
    if (!sub.ownedGates[c].length) continue;
    withGate++;
    if (!inFeature.has(c)) outside++;
  }
  for (const m of sub.gateMembers) sizes.push(m.length);
  return { gates: sub.gateCount(), withGate, outside, size: mean(sizes) };
}

function completion(sub, world, cap, random) {
  const inFeature = new Set(world.features.flat());
  const partnersOf = (f) => world.usual.filter(([a, b]) => a === f || b === f).map(([a, b]) => (a === f ? b : a));
  const acc = { own: [], partner: [], other: [], outside: [] };
  for (let f = 0; f < FEATURES; f++) {
    const partners = partnersOf(f), others = [...Array(FEATURES).keys()].filter((g) => g !== f && !partners.includes(g));
    for (let t = 0; t < 5; t++) {
      const cue = random.choose(world.features[f], Math.round(0.3 * FEATURE_CELLS)), rest = world.features[f].filter((c) => !cue.includes(c));
      sub.clear(); sub.hold(cue);
      for (let s = 0; s < 40; s++) { sub.sweep(random, DYN); applyCap(sub, cap, random); }
      const share = (cells) => mean(cells.map((c) => sub.on[c]));
      acc.own.push(share(rest));
      if (partners.length) acc.partner.push(mean(partners.map((g) => share(world.features[g]))));
      acc.other.push(mean(others.map((g) => share(world.features[g]))));
      let o = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inFeature.has(c)) o++;
      acc.outside.push(o / FEATURE_CELLS);
    }
  }
  return { own: mean(acc.own), partner: mean(acc.partner), other: mean(acc.other), outside: mean(acc.outside) };
}

function pairRhythm(sub, world, cap, random, usualPair) {
  // a usual pair, or two features never shown together as a usual pair
  let pair;
  if (usualPair) pair = world.usual[random.below(world.usual.length)];
  else { do { pair = random.choose([...Array(FEATURES).keys()], 2); } while (world.usual.some(([a, b]) => (a === pair[0] && b === pair[1]) || (a === pair[1] && b === pair[0]))); }
  const cues = pair.map((f) => random.choose(world.features[f], Math.round(0.3 * FEATURE_CELLS)));
  const frees = pair.map((f, i) => world.features[f].filter((c) => !cues[i].includes(c)));
  sub.clear(); sub.hold(cues.flat());
  const dyn = { ...DYN, tiring: { rate: 0.25, recovery: 0.95 } };
  const xs = [[], []];
  for (let s = 0; s < 400; s++) { sub.sweep(random, dyn); applyCap(sub, cap, random); if (s >= 50) frees.forEach((f, i) => xs[i].push(mean(f.map((c) => sub.on[c])))); }
  const [x, y] = xs, mx = mean(x), my = mean(y);
  const sx = Math.sqrt(x.reduce((a, b) => a + (b - mx) ** 2, 0)), sy = Math.sqrt(y.reduce((a, b) => a + (b - my) ** 2, 0));
  if (!sx || !sy) return { corr: null, best: null, lag: null, on: [mx, my] };
  let best = -2, bestLag = 0, zero = 0;
  for (let lag = -100; lag <= 100; lag++) { let s = 0; for (let i = 0; i < x.length; i++) { const j = i + lag; if (j >= 0 && j < y.length) s += (x[i] - mx) * (y[j] - my); } const v = s / (sx * sy); if (lag === 0) zero = v; if (v > best) { best = v; bestLag = lag; } }
  return { corr: zero, best, lag: Math.abs(bestLag), on: [mx, my] };
}

say(`C258 · a switch between learning and recall · C252's world and forming; during each showing the gates count their members times a dial (1 = C252; 0 = no completion while learning); tests at 1 · a 64 × 64 sheet with no gates at the start; ${FEATURES} features (patches of ${FEATURE_CELLS} cells), experiences of two features (one of ${PAIRS} usual pairs ${USUAL * 100}% of the time), each feature ${SHOWN * 100}% shown; each experience held ${PRESENT} sweeps then forming (every cell on gets a gate of the cells on within r, unless already ${EXPLAINED * 100}% explained); gates t 0.5; temperature 0.25`);
say(`built: gates · cells with gates (of them outside every feature) · mean gate size · completing a feature from 30%: rest of the feature · usual partners · other features · cells on outside features (per feature size) · pair with tiring 0.25: correlation at lag 0, strongest match (lag), feature activity`);
const started = Date.now();
for (const r of [4, 8]) {
  for (const dial of [1, 0.5, 0]) {
    const cap = null;
    const random = makeRandom(1500000 + 10 * r); // C252's seed for no cap: the same stream of experiences for every dial
    const world = makeWorld(makeRandom(1500000)); // the same world for every setting
    const sub = new GatedSubstrate();
    sub.addColumn(sub.addPlace(), SIDE * SIDE);
    sub.seal();
    say();
    say(`r = ${r}, dial while learning ${dial}:`);
    say(`  after | gates  | cells with gates (outside) | size | feature: rest · partners · others · outside | usual pair: corr · match (lag) · on | unpaired: corr · match (lag) · on`);
    let shown = 0;
    for (const target of SNAPSHOTS) {
      while (shown < target) {
        const pair = random.next() < USUAL ? world.usual[random.below(PAIRS)] : random.choose([...Array(FEATURES).keys()], 2);
        const page = pair.flatMap((f) => random.choose(world.features[f], Math.round(SHOWN * FEATURE_CELLS)));
        sub.clear(); sub.hold(page);
        sub.completion = dial; // learning: completion turned down by the dial
        for (let s = 0; s < PRESENT; s++) { sub.sweep(random, DYN); applyCap(sub, cap, random); }
        form(sub, r);
        sub.completion = 1; // recall and tests: as built
        shown++;
      }
      const built = survey(sub, world);
      const comp = completion(sub, world, cap, makeRandom(1600000 + target));
      const rhythm = (usual) => { const rs = Array.from({ length: 6 }, (_, i) => pairRhythm(sub, world, cap, makeRandom(1700000 + 100 * i + target + (usual ? 0 : 50)), usual)); const valid = rs.filter((x) => x.corr !== null); return { corr: valid.length ? mean(valid.map((x) => x.corr)) : null, best: valid.length ? mean(valid.map((x) => x.best)) : null, lag: valid.length ? mean(valid.map((x) => x.lag)) : null, on: mean(rs.map((x) => mean(x.on))), n: valid.length }; };
      const ru = rhythm(true), rn = rhythm(false);
      results.push({ r, dial, after: target, built, comp, usualPair: ru, unpaired: rn });
      const fmt = (x) => (x.corr === null ? `   –   ·  –   (–)  · ${pct(x.on)}` : `${x.corr.toFixed(2).padStart(5)} · ${x.best.toFixed(2)} (${x.lag.toFixed(0).padStart(2)}) · ${pct(x.on)}`);
      say(`  ${String(target).padStart(5)} | ${String(built.gates).padStart(6)} | ${String(built.withGate).padStart(5)} (${String(built.outside).padStart(4)})               | ${built.size.toFixed(1).padStart(4)} | ${pct(comp.own)} · ${pct(comp.partner)} · ${pct(comp.other)} · ${comp.outside.toFixed(2).padStart(5)}            | ${fmt(ru)}            | ${fmt(rn)}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));


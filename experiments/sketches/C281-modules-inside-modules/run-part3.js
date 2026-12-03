// C281 · Modules inside modules · Part 3: bundled or scattered links between modules. See hypothesis-part3.md (written
// before this ran). Run one arm per command: ARM=N node run-part3.js (and O, F) ; then PART=3 node band.js. Copied from run-part2.js; changes: the wiring (gates carried by links), file names
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');

const { N, SIDE } = W;
const T = 0.5, R = 4, BETA = 1, POKE = 8, POKE_SWEEPS = 3, LIMIT = 200, QUIET = 3, STEADY = 3;
const TEMPS = Array.from({ length: 15 }, (_, i) => +(0.1 * (i + 1)).toFixed(1)); // 0.1 to 1.5, chosen beforehand (hypothesis-part2.md)
const WIRINGS = 2, POKES = 24, QUARTER = N / 4;
const ARM = process.env.ARM || 'N';
if (!['N', 'O', 'F'].includes(ARM)) throw new Error('ARM is N, O or F');

const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

// local inhibition's neighbourhood (C262's): every cell within R
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const BINS = []; for (let lo = 1; lo <= N; lo *= 2) BINS.push(lo);

// the wiring for this arm (Part 3): arm N with bundles drawn from the wiring's seed; O and F re-drawn from it, gate by gate
function wiringFor(k) {
  const n = W.nestedBundles(makeRandom(4200001 + k)).gates;
  if (ARM === 'N') return { gates: n, fallbacks: 0 };
  return ARM === 'O' ? W.bundlesScattered(n, makeRandom(4210001 + k)) : W.bundlesFlat(n, makeRandom(4220001 + k));
}

// where the counted cells sit on the ruler: level-1 blocks touched, and the smallest level whose one block holds them all
function placeOf(cells) {
  if (!cells.length) return { blocks: 0, level: 0 };
  const blocks = new Set(cells.map((c) => W.blockOf(c, 1))).size;
  let level = 1;
  while (level < 5 && new Set(cells.map((c) => W.blockOf(c, level))).size > 1) level++;
  return { blocks, level };
}

// C262's cascade: sweeps until QUIET sweeps with no switch, or LIMIT (the iteration limit); counts cells on for STEADY
// sweeps in a row (not `skip`)
function cascade(sub, random, temp, skip, heldSweeps) {
  const streak = new Uint8Array(N), counted = new Uint8Array(N);
  let s = 0, quiet = 0;
  const step = () => {
    const switched = sub.sweep(random, { t: T, beta: 0, temperature: temp, inhibition: { neighbours, beta: BETA } });
    for (let c = 0; c < N; c++) { if (sub.on[c]) { if (streak[c] < 255) streak[c]++; if (streak[c] >= STEADY) counted[c] = 1; } else streak[c] = 0; }
    return switched;
  };
  for (; s < heldSweeps; s++) step();
  sub.held.fill(0);
  for (; s < LIMIT && quiet < QUIET; s++) quiet = step() === 0 ? quiet + 1 : 0;
  const cells = []; for (let c = 0; c < N; c++) if (counted[c] && !skip.has(c)) cells.push(c);
  let left = 0; for (let c = 0; c < N; c++) left += sub.on[c];
  return { size: cells.length, left, length: s, limit: quiet < QUIET, ...placeOf(cells) };
}

const started = Date.now();
const built = Array.from({ length: WIRINGS }, (_, k) => {
  const { gates, fallbacks } = wiringFor(k), d = W.describe(gates.map((g) => Int32Array.from(g.flatMap((x) => [...x]))));
  const anchors = makeRandom(4130001 + k).choose([...Array(N).keys()], POKES); // the same anchors in every arm
  const pokes = anchors.map((a) => [...Array(N).keys()].sort((p, q) => W.offset(a, p).d2 - W.offset(a, q).d2 || p - q).slice(0, POKE));
  return { gates, fallbacks, d, pokes };
});
say(`C281 · Part 3 · arm ${ARM} (${{ N: 'nested modules, bundled links', O: 'modules, scattered links', F: 'flat' }[ARM]}) · 64 × 64 wrapping, 39 inputs per cell on five gates: block (15) and one bundle gate (6) per level 2 to 5 (t ${T} each; most open gate); inhibition between non-partners within ${R}, β ${BETA}; a poke: the ${POKE} cells nearest an anchor held ${POKE_SWEEPS} sweeps on a cleared sheet, then let go; run until ${QUIET} quiet sweeps or ${LIMIT}; size = cells on ${STEADY}+ sweeps in a row (not the poked); control: unpoked for ${LIMIT} sweeps; ${WIRINGS} wirings × ${POKES} pokes`);
built.forEach((b, k) => say(`  wiring ${k}: two-way links ${(100 * b.d.twoWay).toFixed(1)}% · mean length ${b.d.meanLength.toFixed(2)} · fallbacks ${b.fallbacks}`));

for (const temp of TEMPS) {
  const all = [], control = [];
  built.forEach((b, k) => {
    const sub = W.buildGates(b.gates), random = makeRandom(4140000 + k * 100 + Math.round(temp * 10)); // the same in every arm
    sub.clear(); control.push(cascade(sub, random, temp, new Set(), 0));
    for (const poke of b.pokes) { sub.clear(); sub.hold(poke); all.push(cascade(sub, random, temp, new Set(poke), POKE_SWEEPS)); }
  });
  const counts = BINS.map(() => 0); let zero = 0;
  for (const a of all) { if (a.size === 0) zero++; else counts[Math.floor(Math.log2(a.size))]++; }
  const levels = [0, 1, 2, 3, 4, 5].map((l) => all.filter((a) => a.level === l).length);
  const row = {
    arm: ARM, temp, n: all.length, fizzled: all.filter((a) => a.size < POKE).length / all.length, zero,
    bins: BINS.map((lo, k) => ({ from: lo, count: counts[k] })), mean: mean(all.map((a) => a.size)), largest: Math.max(...all.map((a) => a.size)),
    quarter: all.filter((a) => a.size >= QUARTER).length / all.length, limit: all.filter((a) => a.limit).length / all.length,
    length: mean(all.map((a) => a.length)), left: mean(all.map((a) => a.left)), blocks: mean(all.map((a) => a.blocks)), levels,
    control: control.map((c) => c.size), controlLeft: control.map((c) => c.left), avalanches: all,
  };
  results.push(row);
  say();
  say(`temperature ${temp.toFixed(1)}: fizzled ${pct(row.fizzled)} · mean ${row.mean.toFixed(0)} · largest ${row.largest} · a quarter ${pct(row.quarter)} · limit ${pct(row.limit)} · length ${row.length.toFixed(0)} · on at end ${row.left.toFixed(0)} | control: size ${row.control.join(', ')} (on at end ${row.controlLeft.join(', ')})`);
  say(`  sizes: 0 ${String(zero).padStart(2)}  ${row.bins.filter((b) => b.from <= 2048).map((b) => `${b.from}+ ${String(b.count).padStart(2)}`).join('  ')}`);
  say(`  where: level-1 blocks touched ${row.blocks.toFixed(1)} · smallest level holding it (none, 1 to 5): ${levels.join(', ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-part3-${ARM}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-part3-${ARM}.json`), JSON.stringify(results, null, 1));

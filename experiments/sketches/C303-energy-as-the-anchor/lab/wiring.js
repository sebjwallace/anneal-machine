// Lab wiring (C281; C282 added bundle presence; C283 adds bundle slots that can change: sprout and wither) · the wiring of a sheet, described on its own, apart from how a cell decides to light.
//
// A wiring is an array with one entry per cell: the cells it listens to (an Int32Array, no self, no duplicates).
// `build(wiring)` turns it into a gated substrate (lab/gated.js) with one gate per cell holding its inputs, so the
// lighting rule stays the lab's own. Arrangements are plain functions that return a wiring; a new experiment copies
// this file and adds its own arrangement beside these.
//
// The sheet wraps. The ruler is a fixed grid of nested blocks: level 1 is 4 × 4 cells, then 8 × 8, 16 × 16, 32 × 32, and
// level 5 is the whole 64 × 64 sheet.
'use strict';
const { GatedSubstrate } = require('./gated.js');

const SIDE = 64, N = SIDE * SIDE;
const BLOCK = [null, 4, 8, 16, 32, 64]; // BLOCK[level] = side of a block at that level
const xy = (cell) => [cell % SIDE, Math.floor(cell / SIDE)];
const cellAt = (x, y) => ((y % SIDE) + SIDE) % SIDE * SIDE + ((x % SIDE) + SIDE) % SIDE;
const wrap = (d) => ((d + SIDE / 2) % SIDE + SIDE) % SIDE - SIDE / 2; // a signed offset in [−32, 31]

// the signed offset from a to b on the wrapped sheet, and its squared length
function offset(a, b) {
  const [ax, ay] = xy(a), [bx, by] = xy(b);
  const dx = wrap(bx - ax), dy = wrap(by - ay);
  return { dx, dy, d2: dx * dx + dy * dy };
}
const distance = (a, b) => Math.sqrt(offset(a, b).d2);

// which block of a level the cell is in (an index, the same grid in every arm)
function blockOf(cell, level) {
  const side = BLOCK[level], [x, y] = xy(cell), across = SIDE / side;
  return Math.floor(y / side) * across + Math.floor(x / side);
}

// the cells of every block, per level
const BLOCK_CELLS = BLOCK.map((side, level) => {
  if (!side) return null;
  const blocks = Array.from({ length: (SIDE / side) ** 2 }, () => []);
  for (let c = 0; c < N; c++) blocks[blockOf(c, level)].push(c);
  return blocks;
});

// every offset on the sheet, grouped by squared length (each offset once: dx, dy in [−32, 31]), and the lengths sorted
const BY_LENGTH = new Map();
for (let dy = -SIDE / 2; dy < SIDE / 2; dy++) for (let dx = -SIDE / 2; dx < SIDE / 2; dx++) {
  if (!dx && !dy) continue;
  const d2 = dx * dx + dy * dy;
  if (!BY_LENGTH.has(d2)) BY_LENGTH.set(d2, []);
  BY_LENGTH.get(d2).push([dx, dy]);
}
const LENGTHS = [...BY_LENGTH.keys()].sort((a, b) => a - b);

// Arm N · modules inside modules: all other cells of the cell's level-1 block, then perLevel[level] cells drawn at random
// from its block at that level outside its block one level down (levels 2 to 5)
function nested(random, perLevel = { 2: 4, 3: 2, 4: 1, 5: 1 }) {
  const wiring = [];
  for (let c = 0; c < N; c++) {
    const inputs = BLOCK_CELLS[1][blockOf(c, 1)].filter((x) => x !== c);
    for (let level = 2; level <= 5; level++) {
      const inner = blockOf(c, level - 1);
      const outside = BLOCK_CELLS[level][blockOf(c, level)].filter((x) => blockOf(x, level - 1) !== inner);
      inputs.push(...random.choose(outside, perLevel[level]));
    }
    wiring.push(Int32Array.from(inputs));
  }
  return wiring;
}

// Re-draws links in random directions at the same length. `keep(cell, input)` says which links stay as they are.
// A replaced link takes an offset with exactly the same squared length at random; if every such offset would land on the
// cell itself or on one of its inputs, the nearest other length with a free offset (searched outwards through the sorted
// lengths, so the search is bounded by their number). Returns { wiring, fallbacks }.
// one link from c re-drawn at the length of its link to `old`, avoiding `taken`: { placed, fallback }
function redraw(c, old, taken, random) {
  const [cx, cy] = xy(c), want = offset(c, old).d2, at = LENGTHS.indexOf(want);
  for (let step = 0; step < LENGTHS.length; step++) { // bounded: one pass through the lengths at most
    for (const k of step === 0 ? [at] : [at - step, at + step]) {
      if (k < 0 || k >= LENGTHS.length) continue;
      for (const [dx, dy] of random.shuffle([...BY_LENGTH.get(LENGTHS[k])])) {
        const target = cellAt(cx + dx, cy + dy);
        if (!taken.has(target)) return { placed: target, fallback: step > 0 };
      }
    }
  }
  throw new Error('no free offset anywhere');
}

function sameLengths(source, random, keep = () => false) {
  let fallbacks = 0;
  const wiring = source.map((inputs, c) => {
    const kept = [...inputs].filter((x) => keep(c, x)), taken = new Set([c, ...kept]);
    for (const old of random.shuffle([...inputs].filter((x) => !keep(c, x)))) {
      const { placed, fallback } = redraw(c, old, taken, random);
      if (fallback) fallbacks++;
      taken.add(placed);
      kept.push(placed);
    }
    return Int32Array.from(kept);
  });
  return { wiring, fallbacks };
}

// Part 3 · wirings whose links each carry the gate they land on: per cell, a list of gates, each an Int32Array of inputs.
// Arm N with bundles: a block gate (the other 15 cells of the 4 × 4 block), then for each level 2 to 5 one source block,
// drawn once per receiving block among the 4 × 4 blocks inside its block at that level but outside its block one level
// down, and `perBundle` of the source block's cells (drawn per cell) on a bundle gate for that level.
// C282: `presence` (0 to 1) is the chance that a receiving block has its bundle at each level at all, decided once per
// block and level with `presenceRandom` (a separate generator, so the links drawn don't change with presence). An absent
// bundle leaves no gate: the block's cells simply have one gate fewer.
function nestedBundles(random, perBundle = 6, presence = 1, presenceRandom = null) {
  const source = BLOCK_CELLS[1].map((cells, b) => {
    const any = cells[0], bySource = {};
    for (let level = 2; level <= 5; level++) {
      const inner = blockOf(any, level - 1);
      const candidates = [...new Set(BLOCK_CELLS[level][blockOf(any, level)].filter((x) => blockOf(x, level - 1) !== inner).map((x) => blockOf(x, 1)))];
      bySource[level] = candidates[random.below(candidates.length)];
    }
    if (presence < 1) for (let level = 2; level <= 5; level++) if (presenceRandom.next() >= presence) bySource[level] = -1;
    return bySource;
  });
  const gates = [];
  for (let c = 0; c < N; c++) {
    const b = blockOf(c, 1), own = [Int32Array.from(BLOCK_CELLS[1][b].filter((x) => x !== c))];
    for (let level = 2; level <= 5; level++) {
      const drawn = Int32Array.from(random.choose(BLOCK_CELLS[1][source[b][level] < 0 ? 0 : source[b][level]], perBundle)); // drawn either way, so presence doesn't shift the draws
      if (source[b][level] >= 0) own.push(drawn);
    }
    gates.push(own);
  }
  return { gates, source };
}

// re-draws links at the same length in a random direction, each staying on its gate; `keepGate(cell, gate)` says which
// gates keep their links as they are. Returns { gates, fallbacks }.
function sameLengthsGates(source, random, keepGate = () => false) {
  let fallbacks = 0;
  const gates = source.map((cellGates, c) => {
    const taken = new Set([c]);
    cellGates.forEach((g, k) => { if (keepGate(c, k)) for (const x of g) taken.add(x); });
    return cellGates.map((g, k) => {
      if (keepGate(c, k)) return g;
      const drawn = [];
      for (const old of random.shuffle([...g])) {
        const { placed, fallback } = redraw(c, old, taken, random);
        if (fallback) fallbacks++;
        taken.add(placed);
        drawn.push(placed);
      }
      return Int32Array.from(drawn);
    });
  });
  return { gates, fallbacks };
}
const bundlesScattered = (n, random) => sameLengthsGates(n, random, (c, k) => k === 0); // arm O: block gate kept
const bundlesFlat = (n, random) => sameLengthsGates(n, random); // arm F

// a gated substrate from a wiring of gates (one gate per listed gate)
function buildGates(gates) {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N);
  sub.seal();
  gates.forEach((cellGates, c) => { for (const g of cellGates) sub.addGate(c, [...g]); });
  return sub;
}

// Arm O · one level of modules: arm N's level-1 blocks kept, every other link re-drawn at the same length
const oneLevel = (n, random) => sameLengths(n, random, (c, x) => blockOf(c, 1) === blockOf(x, 1));
// Arm F · flat: every link of arm N re-drawn at the same length
const flat = (n, random) => sameLengths(n, random);

// a gated substrate with one gate per cell holding its inputs (one place, one column of every cell: no exclusion)
function build(wiring) {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N);
  sub.seal();
  wiring.forEach((inputs, c) => sub.addGate(c, [...inputs]));
  return sub;
}

// Part 2: a gated substrate where each cell's inputs land on several gates, one per group named by `groupOf(cell, input)`
// (the cell is driven by its most open gate, the lab's rule). `byLength(limit)` is the grouping used in C281 Part 2: a
// near gate (inputs within `limit`) and a far gate (the rest).
function buildGrouped(wiring, groupOf) {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N);
  sub.seal();
  wiring.forEach((inputs, c) => {
    const groups = new Map();
    for (const x of inputs) { const key = groupOf(c, x); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(x); }
    for (const members of groups.values()) sub.addGate(c, members);
  });
  return sub;
}
const byLength = (limit) => (c, x) => (distance(c, x) <= limit ? 'near' : 'far');

// plain descriptions of a wiring: inputs per cell, the share of links that go both ways, mean length
function describe(wiring) {
  const sets = wiring.map((inputs) => new Set(inputs));
  let links = 0, twoWay = 0, length = 0;
  wiring.forEach((inputs, c) => { for (const x of inputs) { links++; if (sets[x].has(c)) twoWay++; length += distance(c, x); } });
  const counts = wiring.map((inputs) => inputs.length);
  return { links, minInputs: Math.min(...counts), maxInputs: Math.max(...counts), twoWay: twoWay / links, meanLength: length / links };
}

// C283 · bundle slots that change. slots[b][level] (level 2 to 5) is either null (empty) or { source, links }: a source
// module and the 6 of its cells this receiving module's cells listen to (the same 6 for every cell of the module, so a
// bundle is one thing that sprouts and withers whole). `sproutSlot` draws a source as nestedBundles does.
function sproutSlot(b, level, random, perBundle = 6) {
  const any = BLOCK_CELLS[1][b][0], inner = blockOf(any, level - 1);
  const candidates = [...new Set(BLOCK_CELLS[level][blockOf(any, level)].filter((x) => blockOf(x, level - 1) !== inner).map((x) => blockOf(x, 1)))];
  const source = candidates[random.below(candidates.length)];
  return { source, links: Int32Array.from(random.choose(BLOCK_CELLS[1][source], perBundle)) };
}
// the gates of every cell from the slots: its block gate, then one gate per full slot of its module
function gatesFromSlots(slots) {
  const gates = [];
  for (let c = 0; c < N; c++) {
    const b = blockOf(c, 1), own = [Int32Array.from(BLOCK_CELLS[1][b].filter((x) => x !== c))];
    for (let level = 2; level <= 5; level++) if (slots[b][level]) own.push(slots[b][level].links);
    gates.push(own);
  }
  return gates;
}

module.exports = { SIDE, N, BLOCK, xy, cellAt, offset, distance, blockOf, BLOCK_CELLS, nested, sameLengths, oneLevel, flat, build, buildGrouped, byLength, nestedBundles, sameLengthsGates, bundlesScattered, bundlesFlat, buildGates, sproutSlot, gatesFromSlots, describe };

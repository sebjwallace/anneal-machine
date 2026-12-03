// Lab wiring (C281) · tests for lab/wiring.js, and a description of the arms. Run: node lab/test-wiring.js
'use strict';
const assert = require('assert');
const { makeRandom } = require('./random.js');
const W = require('./wiring.js');

let passed = 0;
function test(name, body) { body(); passed++; console.log(`  ok  ${name}`); }
const lengthsOf = (wiring, c) => [...wiring[c]].map((x) => W.offset(c, x).d2).sort((a, b) => a - b);

test('the ruler: blocks of each level tile the sheet, and every block sits inside one block of the next level', () => {
  for (let level = 1; level <= 5; level++) {
    const blocks = W.BLOCK_CELLS[level];
    assert.strictEqual(blocks.length, (64 / W.BLOCK[level]) ** 2);
    assert(blocks.every((b) => b.length === W.BLOCK[level] ** 2));
    if (level < 5) for (const b of blocks) assert.strictEqual(new Set(b.map((c) => W.blockOf(c, level + 1))).size, 1);
  }
});

test('offsets wrap: neighbours across the edge are one apart, and the far side of the sheet is 32 away', () => {
  assert.strictEqual(W.offset(W.cellAt(63, 5), W.cellAt(0, 5)).d2, 1);
  assert.strictEqual(W.offset(W.cellAt(0, 0), W.cellAt(32, 0)).d2, 1024);
});

const random = makeRandom(4100001);
const n = W.nested(random), o = W.oneLevel(n, random), f = W.flat(n, random);

test('arm N: 23 distinct inputs per cell, never itself, with 15, 4, 2, 1, 1 at levels 1 to 5', () => {
  n.forEach((inputs, c) => {
    assert.strictEqual(inputs.length, 23);
    assert.strictEqual(new Set(inputs).size, 23);
    assert(!inputs.includes(c));
    const perLevel = [0, 0, 0, 0, 0, 0];
    for (const x of inputs) { let level = 1; while (W.blockOf(x, level) !== W.blockOf(c, level)) level++; perLevel[level]++; }
    assert.deepStrictEqual(perLevel.slice(1), [15, 4, 2, 1, 1]);
  });
});

test('arms O and F: 23 distinct inputs per cell, never itself; O keeps exactly N\'s level-1 block inputs', () => {
  for (const arm of [o.wiring, f.wiring]) arm.forEach((inputs, c) => {
    assert.strictEqual(inputs.length, 23);
    assert.strictEqual(new Set(inputs).size, 23);
    assert(!inputs.includes(c));
  });
  o.wiring.forEach((inputs, c) => {
    const block = (w) => [...w[c]].filter((x) => W.blockOf(x, 1) === W.blockOf(c, 1)).sort((a, b) => a - b);
    assert.deepStrictEqual(block(o.wiring), block(n));
  });
});

test('arms O and F keep every cell\'s lengths of links, apart from the counted fallbacks', () => {
  for (const arm of [o, f]) {
    let differing = 0;
    for (let c = 0; c < W.N; c++) {
      const a = lengthsOf(n, c), b = lengthsOf(arm.wiring, c);
      for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) { differing++; break; }
    }
    assert(differing <= arm.fallbacks, `${differing} cells differ, ${arm.fallbacks} fallbacks`);
  }
});

test('build: one gate per cell holding exactly its inputs', () => {
  const sub = W.build(f.wiring);
  assert.strictEqual(sub.gateCount(), W.N);
  for (const c of [0, 1, 777, 4095]) {
    assert.strictEqual(sub.ownedGates[c].length, 1);
    assert.deepStrictEqual([...sub.gateMembers[sub.ownedGates[c][0]]].sort((a, b) => a - b), [...f.wiring[c]].sort((a, b) => a - b));
  }
});

test('Part 2, buildGrouped by length: two gates per cell (near within 4.5, far), holding exactly its inputs; the same sizes in every arm', () => {
  const near = W.byLength(4.5), subs = [n, o.wiring, f.wiring].map((w) => W.buildGrouped(w, near));
  for (const c of [0, 1, 777, 2050, 4095]) {
    const sizes = subs.map((sub) => sub.ownedGates[c].map((g) => sub.gateMembers[g].length).sort((a, b) => a - b).join(','));
    assert(sizes.every((s) => s === sizes[0]), `cell ${c}: ${sizes.join(' | ')}`);
    subs.forEach((sub, k) => {
      const w = [n, o.wiring, f.wiring][k];
      const all = sub.ownedGates[c].flatMap((g) => [...sub.gateMembers[g]]).sort((a, b) => a - b);
      assert.deepStrictEqual(all, [...w[c]].sort((a, b) => a - b));
      for (const g of sub.ownedGates[c]) { const kinds = new Set([...sub.gateMembers[g]].map((x) => near(c, x))); assert.strictEqual(kinds.size, 1); }
    });
  }
});

const nb = W.nestedBundles(makeRandom(4200001)), ob = W.bundlesScattered(nb.gates, makeRandom(4210001)), fb = W.bundlesFlat(nb.gates, makeRandom(4220001));

test('Part 3, arm N with bundles: a block gate of 15, then per level 2 to 5 a gate of 6 from one source block, the same source for the whole block, at the right level', () => {
  nb.gates.forEach((gates, c) => {
    assert.strictEqual(gates.length, 5);
    assert.deepStrictEqual([...gates[0]].sort((a, b) => a - b), W.BLOCK_CELLS[1][W.blockOf(c, 1)].filter((x) => x !== c));
    for (let level = 2; level <= 5; level++) {
      const g = gates[level - 1], src = nb.source[W.blockOf(c, 1)][level];
      assert.strictEqual(g.length, 6);
      assert.strictEqual(new Set(g).size, 6);
      assert(g.every((x) => W.blockOf(x, 1) === src));
      assert.strictEqual(W.blockOf(g[0], level), W.blockOf(c, level));
      assert.notStrictEqual(W.blockOf(g[0], level - 1), W.blockOf(c, level - 1));
    }
    assert.strictEqual(new Set(gates.flatMap((g) => [...g])).size, 39);
  });
});

test('Part 3, arms O and F: the same gates of the same sizes, every link at its length (bar fallbacks), no self or duplicates; O keeps the block gate', () => {
  for (const arm of [ob, fb]) {
    let differing = 0;
    arm.gates.forEach((gates, c) => {
      assert.deepStrictEqual(gates.map((g) => g.length), [15, 6, 6, 6, 6]);
      const all = gates.flatMap((g) => [...g]);
      assert.strictEqual(new Set(all).size, 39);
      assert(!all.includes(c));
      gates.forEach((g, k) => {
        const a = [...nb.gates[c][k]].map((x) => W.offset(c, x).d2).sort((p, q) => p - q), b = [...g].map((x) => W.offset(c, x).d2).sort((p, q) => p - q);
        if (a.join() !== b.join()) differing++;
      });
    });
    assert(differing <= arm.fallbacks, `${differing} gates differ, ${arm.fallbacks} fallbacks`);
  }
  ob.gates.forEach((gates, c) => assert.deepStrictEqual([...gates[0]], [...nb.gates[c][0]]));
});

test('Part 3, buildGates: five gates per cell holding exactly the listed members', () => {
  const sub = W.buildGates(fb.gates);
  for (const c of [0, 99, 2050]) assert.deepStrictEqual(sub.ownedGates[c].map((g) => [...sub.gateMembers[g]].sort((a, b) => a - b).join()), fb.gates[c].map((g) => [...g].sort((a, b) => a - b).join()));
});

test('C283, slots: a sprouted bundle comes from one source module at the right level; gates follow the slots', () => {
  const r = makeRandom(4400001), slots = W.BLOCK_CELLS[1].map(() => ({}));
  for (let b = 0; b < slots.length; b++) for (let level = 2; level <= 5; level++) slots[b][level] = (b + level) % 3 ? W.sproutSlot(b, level, r) : null;
  for (let b = 0; b < slots.length; b++) for (let level = 2; level <= 5; level++) {
    const sl = slots[b][level]; if (!sl) continue;
    const any = W.BLOCK_CELLS[1][b][0];
    assert.strictEqual(sl.links.length, 6);
    assert(sl.links.every((x) => W.blockOf(x, 1) === sl.source));
    assert.strictEqual(W.blockOf(sl.links[0], level), W.blockOf(any, level));
    assert.notStrictEqual(W.blockOf(sl.links[0], level - 1), W.blockOf(any, level - 1));
  }
  const gates = W.gatesFromSlots(slots);
  for (const c of [0, 17, 4095]) {
    const b = W.blockOf(c, 1), full = [2, 3, 4, 5].filter((l) => slots[b][l]).length;
    assert.strictEqual(gates[c].length, 1 + full);
    assert.strictEqual(gates[c][0].length, 15);
  }
});

console.log(`${passed} tests passed`);
console.log('');
console.log('the arms (one wiring, seed 4100001):');
for (const [name, w, fb] of [['N nested', n, 0], ['O one level', o.wiring, o.fallbacks], ['F flat', f.wiring, f.fallbacks]]) {
  const d = W.describe(w);
  console.log(`  ${name.padEnd(12)} inputs ${d.minInputs} to ${d.maxInputs} · two-way links ${(100 * d.twoWay).toFixed(1)}% · mean length ${d.meanLength.toFixed(2)} · fallbacks ${fb}`);
}
console.log('');
console.log('Part 3 arms (seed 4200001): bundle gates whose 6 links all come from one 4 × 4 block (arm N: all of them)');
for (const [name, arm] of [['N bundled', { gates: nb.gates, fallbacks: 0 }], ['O scattered', ob], ['F flat', fb]]) {
  let one = 0, total = 0;
  arm.gates.forEach((gates) => gates.slice(1).forEach((g) => { total++; if (new Set([...g].map((x) => W.blockOf(x, 1))).size === 1) one++; }));
  const d = W.describe(arm.gates.map((gates) => Int32Array.from(gates.flatMap((g) => [...g]))));
  console.log(`  ${name.padEnd(12)} from one block ${(100 * one / total).toFixed(1)}% · two-way links ${(100 * d.twoWay).toFixed(1)}% · mean length ${d.meanLength.toFixed(2)} · fallbacks ${arm.fallbacks}`);
}

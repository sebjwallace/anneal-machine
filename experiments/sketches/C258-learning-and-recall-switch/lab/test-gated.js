// Lab substrate (C244) · tests for the gated substrate. Run: node lab/test-gated.js
'use strict';
const assert = require('assert');
const { makeRandom } = require('./random.js');
const { GatedSubstrate } = require('./gated.js');

let passed = 0;
function test(name, body) { body(); passed++; console.log(`  ok  ${name}`); }

function randomGated(random) {
  const sub = new GatedSubstrate();
  for (let p = 0; p < 3; p++) { const place = sub.addPlace(); for (let d = 0; d < 4; d++) sub.addColumn(place, 5); }
  sub.seal();
  for (let g = 0; g < 80; g++) sub.addGate(random.below(60), Array.from({ length: 1 + random.below(8) }, () => random.below(60)));
  return sub;
}

test('members-on counts stay equal to a recount through switching, sweeps and gates added while cells are on', () => {
  const random = makeRandom(31), sub = randomGated(random);
  for (let step = 0; step < 5000; step++) {
    sub.set(random.below(sub.size), random.below(2));
    if (step % 400 === 0) sub.sweep(random, { t: 0.5, beta: 3, temperature: 0.3 });
    if (step % 700 === 0) sub.addGate(random.below(60), [random.below(60), random.below(60)]);
    if (step % 250 === 0) {
      const r = sub.recount();
      assert.deepStrictEqual(sub.gateOn, r.gateOn);
      assert.deepStrictEqual(sub.activeInColumn, r.activeInColumn);
    }
  }
});

test('a cell listens to its most open gate, not the total', () => {
  const sub = new GatedSubstrate();
  const p = sub.addPlace();
  sub.addColumn(p, 7); // cells 0..6
  sub.seal();
  sub.addGate(0, [1, 2, 3]); // gate A
  sub.addGate(0, [4, 5, 6]); // gate B
  sub.set(1, 1); sub.set(4, 1); // one member of each on: two on in total, but each gate sees one
  assert.strictEqual(sub.bestMargin(0, 0.5), 1 - 1.5);
  sub.set(2, 1); // gate A now sees two of three
  assert.strictEqual(sub.bestMargin(0, 0.5), 2 - 1.5);
});

test('a cell with no gates never comes on; held cells never switch; strain is an open gate refused', () => {
  const sub = new GatedSubstrate();
  const p = sub.addPlace(), q = sub.addPlace();
  sub.addColumn(p, 1); // 0: the "4"
  sub.addColumn(p, 1); // 1: the "5"
  sub.addColumn(q, 2); // 2, 3
  sub.seal();
  sub.addGate(1, [2, 3]);
  sub.hold([0, 2, 3]);
  const random = makeRandom(5);
  for (let s = 0; s < 50; s++) sub.sweep(random, { t: 0.5, beta: 10, temperature: 0.1 });
  assert.deepStrictEqual([...sub.on], [1, 0, 1, 1]);
  assert.deepStrictEqual(sub.strainedCells(0.5), [1]);
});

test('tiring (C249): a free cell on tires, off recovers, held never tires; no tiring setting leaves it at zero', () => {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), 3);
  sub.seal();
  sub.addGate(0, [1, 2]);
  sub.hold([1, 2]);
  const random = makeRandom(9);
  sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.1 });
  assert.strictEqual(sub.tired[0], 0);
  for (let s = 0; s < 5; s++) sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.01, tiring: { rate: 0.1, recovery: 0.5 } });
  assert.ok(sub.tired[0] > 0.4 && sub.tired[1] === 0 && sub.tired[2] === 0);
  sub.set(0, 0); sub.held[0] = 1; sub.tire({ rate: 0.1, recovery: 0.5 }); // held: unchanged
  const before = sub.tired[0]; sub.held[0] = 0; sub.tire({ rate: 0.1, recovery: 0.5 });
  assert.ok(Math.abs(sub.tired[0] - before * 0.5) < 1e-12);
});

test('completion dial (C258): at 0 a gate never opens from its members; at 1 it behaves as before', () => {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), 3);
  sub.seal();
  sub.addGate(0, [1, 2]);
  sub.hold([1, 2]);
  assert.strictEqual(sub.bestMargin(0, 0.5), 1);
  sub.completion = 0;
  assert.strictEqual(sub.bestMargin(0, 0.5), -1);
  const random = makeRandom(6);
  for (let s = 0; s < 30; s++) sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.1 });
  assert.strictEqual(sub.on[0], 0);
});

console.log(`${passed} tests passed`);

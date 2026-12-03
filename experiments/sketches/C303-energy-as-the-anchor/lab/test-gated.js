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

test('bias (C253): a positive bias drives a half-open gate on, a negative one holds it off', () => {
  const make = () => { const sub = new GatedSubstrate(); sub.addColumn(sub.addPlace(), 3); sub.seal(); sub.addGate(0, [1, 2]); sub.hold([1]); return sub; };
  const up = make(), down = make(), random = makeRandom(3);
  let onUp = 0, onDown = 0;
  for (let s = 0; s < 200; s++) { up.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, bias: 2 }); down.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, bias: -2 }); onUp += up.on[0]; onDown += down.on[0]; }
  assert.ok(onUp > 190 && onDown < 10);
});

test('local inhibition (C255): a rival on nearby holds a cell off and strains it; a partner on nearby does not', () => {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), 4); // 0: the cell; 1, 2: its gate; 3: a rival
  sub.seal();
  sub.addGate(0, [1, 2]);
  const neighbours = [[1, 2, 3], [0], [0], [0]];
  sub.hold([1, 2, 3]);
  const random = makeRandom(4);
  for (let s = 0; s < 50; s++) sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.1, inhibition: { neighbours, beta: 5 } });
  assert.strictEqual(sub.on[0], 0);
  assert.deepStrictEqual(sub.strainedNear(0.5, neighbours), [0]);
  assert.strictEqual(sub.rivalsNear(0, neighbours), 1); // 1 and 2 are partners
  sub.held[3] = 0; sub.set(3, 0);
  for (let s = 0; s < 50; s++) sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.1, inhibition: { neighbours, beta: 5 } });
  assert.strictEqual(sub.on[0], 1);
});

test('temperature field (C259): a hot cell flips against its drive far more often than a cold one', () => {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), 4);
  sub.seal();
  sub.addGate(0, [2, 3]); sub.addGate(1, [2, 3]);
  sub.hold([2]); // each gate one member of two on: margin 0.5 × ... below open at t 0.75
  const field = Float64Array.from([5, 0.05, 1, 1]), random = makeRandom(8);
  let hot = 0, cold = 0;
  for (let s = 0; s < 400; s++) { sub.sweep(random, { t: 0.75, beta: 0, temperature: 1, temperatureField: field }); hot += sub.on[0]; cold += sub.on[1]; }
  assert.ok(hot > 100 && cold < 5);
});

test('per-cell offset (C275): a raised offset holds a cell off that would otherwise come on; a lowered one lets it on', () => {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), 4);
  sub.seal();
  sub.addGate(0, [2, 3]); sub.addGate(1, [2, 3]);
  sub.hold([2, 3]);
  sub.offset[0] = 5; sub.offset[1] = -5;
  const random = makeRandom(9);
  let a = 0, b = 0;
  for (let s = 0; s < 100; s++) { sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25 }); a += sub.on[0]; b += sub.on[1]; }
  assert.ok(a < 5 && b > 95);
  sub.clear();
  assert.strictEqual(sub.offset[0], 5);
});

test('C294: gates added locally and removed keep members-on counts and partner sets equal to a recount', () => {
  const random = makeRandom(77), sub = randomGated(random);
  const partnersFresh = (cell) => { const set = new Set(); for (const g of sub.ownedGates[cell]) for (const m of sub.gateMembers[g]) set.add(m); for (const g of sub.memberGates[cell]) set.add(sub.gateOwner[g]); return set; };
  const live = [];
  for (let step = 0; step < 3000; step++) {
    const r = random.next();
    if (r < 0.3) { const g = sub.addGateLocal(random.below(60), Array.from({ length: 1 + random.below(6) }, () => random.below(60))); if (g >= 0) live.push(g); }
    else if (r < 0.5 && live.length) { const k = random.below(live.length); sub.removeGate(live[k]); live.splice(k, 1); }
    else sub.set(random.below(60), random.below(2));
    if (step % 50 === 0) for (let c = 0; c < 60; c++) sub.partnersOf(c);
  }
  const { gateOn } = sub.recount();
  assert.deepStrictEqual(sub.gateOn, gateOn);
  for (let c = 0; c < 60; c++) assert.deepStrictEqual([...sub.partnersOf(c)].sort((a, b) => a - b), [...partnersFresh(c)].sort((a, b) => a - b));
});

console.log(`${passed} tests passed`);

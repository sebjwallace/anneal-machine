// Lab substrate · tests. Run: node lab/test.js
'use strict';
const assert = require('assert');
const { makeRandom } = require('./random.js');
const { Substrate } = require('./substrate.js');

let passed = 0;
function test(name, body) {
  body();
  passed++;
  console.log(`  ok  ${name}`);
}

test('the random generator repeats from the same seed and differs between seeds', () => {
  const a = makeRandom(7), b = makeRandom(7), c = makeRandom(8);
  const ra = Array.from({ length: 5 }, a.next), rb = Array.from({ length: 5 }, b.next), rc = Array.from({ length: 5 }, c.next);
  assert.deepStrictEqual(ra, rb);
  assert.notDeepStrictEqual(ra, rc);
  for (const x of ra) assert.ok(x >= 0 && x < 1);
});

test('the random generator does not fall into a short cycle (INC-18)', () => {
  const random = makeRandom(1), seen = new Set();
  for (let i = 0; i < 200000; i++) seen.add(random.next());
  assert.ok(seen.size > 199990);
});

test('choose gives distinct items', () => {
  const random = makeRandom(3), items = [...Array(20).keys()];
  for (let t = 0; t < 100; t++) assert.strictEqual(new Set(random.choose(items, 7)).size, 7);
});

function randomSubstrate(random) {
  const sub = new Substrate();
  for (let p = 0; p < 3; p++) {
    const place = sub.addPlace();
    for (let d = 0; d < 4; d++) sub.addColumn(place, 5);
  }
  for (let b = 0; b < 300; b++) sub.bond(random.below(60), random.below(60));
  return sub.seal();
}

test('a pair bonded twice is one bond, both ways', () => {
  const sub = new Substrate();
  const place = sub.addPlace();
  sub.addColumn(place, 3);
  sub.bond(0, 1);
  sub.bond(1, 0);
  sub.seal();
  assert.strictEqual(sub.bondCount(), 1);
  sub.set(0, 1);
  assert.strictEqual(sub.support[1], 1);
  assert.strictEqual(sub.support[2], 0);
});

test('support and column counts stay equal to a full recount through random switching and sweeps', () => {
  const random = makeRandom(11), sub = randomSubstrate(random);
  for (let step = 0; step < 5000; step++) {
    sub.set(random.below(sub.size), random.below(2));
    if (step % 500 === 0) sub.sweep(random, { theta: 1.5, beta: 3, temperature: 0.3, exclusion: step % 1000 ? 'byCell' : 'byColumn' });
    if (step % 250 === 0) {
      const r = sub.recount();
      assert.deepStrictEqual(sub.support, r.support);
      assert.deepStrictEqual(sub.activeInColumn, r.activeInColumn);
      assert.deepStrictEqual(sub.activeColumnsAtPlace, r.activeColumnsAtPlace);
      assert.deepStrictEqual(sub.activeAtPlace, r.activeAtPlace);
    }
  }
});

test('exclusion counts other columns at the place, not the cell\'s own', () => {
  const sub = new Substrate();
  const p0 = sub.addPlace(), p1 = sub.addPlace();
  sub.addColumn(p0, 2); // cells 0, 1
  sub.addColumn(p0, 2); // cells 2, 3
  sub.addColumn(p1, 2); // cells 4, 5
  sub.seal();
  sub.set(0, 1);
  assert.strictEqual(sub.rivalColumns(1), 0); // same column
  assert.strictEqual(sub.rivalColumns(2), 1); // other column, same place
  assert.strictEqual(sub.rivalColumns(4), 0); // other place
  sub.set(2, 1);
  assert.strictEqual(sub.rivalColumns(0), 1);
  assert.strictEqual(sub.activeColumnsAtPlace[p0], 2);
  sub.set(3, 1); // by cell: two rival cells for cell 0, one for cell 2
  assert.strictEqual(sub.rivalCells(0), 2);
  assert.strictEqual(sub.rivalCells(2), 1);
  assert.strictEqual(sub.rivalColumns(0), 1);
});

test('held cells never switch in a sweep; strain is called and refused', () => {
  const sub = new Substrate();
  const p = sub.addPlace(), q = sub.addPlace();
  sub.addColumn(p, 1); // 0: the "4"
  sub.addColumn(p, 1); // 1: the "5"
  sub.addColumn(q, 2); // 2, 3: two cells calling the "5"
  sub.bond(2, 1);
  sub.bond(3, 1);
  sub.seal();
  sub.hold([0, 2, 3]);
  const random = makeRandom(5);
  for (let s = 0; s < 50; s++) sub.sweep(random, { theta: 1.5, beta: 10, temperature: 0.1 });
  assert.deepStrictEqual([...sub.on], [1, 0, 1, 1]);
  assert.deepStrictEqual(sub.strainedCells(1.5), [1]);
  sub.clear();
  sub.hold([2, 3]);
  assert.deepStrictEqual(sub.strainedCells(1.5), []); // called but nothing refuses it
});

test('bonds added while cells are on keep support equal to a full recount (C239)', () => {
  const random = makeRandom(21), sub = randomSubstrate(random);
  for (let step = 0; step < 3000; step++) {
    if (step % 3) sub.set(random.below(sub.size), random.below(2));
    else sub.bond(random.below(sub.size), random.below(sub.size));
    if (step % 300 === 0) assert.deepStrictEqual(sub.support, sub.recount().support);
  }
  assert.deepStrictEqual(sub.support, sub.recount().support);
});

console.log(`${passed} tests passed`);

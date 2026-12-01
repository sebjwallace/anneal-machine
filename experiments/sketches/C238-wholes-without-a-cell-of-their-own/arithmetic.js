// C238 · sums laid on the lab substrate. Three places (first, second, result); each digit at each place is a column of
// K cells; each sum takes s cells at random from each of its three columns and bonds them pair by pair. No sum has a
// cell of its own. See hypothesis.md.
'use strict';
const { Substrate } = require('./lab/substrate.js');

const PLACES = ['first', 'second', 'result'];

// the 55 sums a + b = c with c at most 9 (C217's set)
function ordinarySums() {
  const sums = [];
  for (let a = 0; a <= 9; a++) for (let b = 0; a + b <= 9; b++) sums.push([a, b, a + b]);
  return sums;
}

// all B × B sums, the result wrapping round (clock arithmetic): a stand-in for a larger load
function clockSums(base) {
  const sums = [];
  for (let a = 0; a < base; a++) for (let b = 0; b < base; b++) sums.push([a, b, (a + b) % base]);
  return sums;
}

// builds the substrate. `digits` is how many digits each place has; `sums` a list of [a, b, c].
function buildArithmetic({ digits, sums, cellsPerColumn, cellsPerSum, random }) {
  const sub = new Substrate();
  const column = []; // column[place][digit]
  for (let p = 0; p < PLACES.length; p++) {
    const place = sub.addPlace();
    column.push([]);
    for (let d = 0; d < digits; d++) column[p].push(sub.addColumn(place, cellsPerColumn));
  }
  // each sum's own cells, place by place
  const sumCells = sums.map((sum) => sum.map((digit, p) => random.choose(sub.columnCells[column[p][digit]], cellsPerSum)));
  for (const cells of sumCells) sub.bondAll(cells.flat());
  sub.seal();

  const digitOfColumn = new Map();
  column.forEach((row, p) => row.forEach((c, d) => digitOfColumn.set(c, d)));

  return {
    sub,
    sums,
    sumCells,
    // the page writes a digit at a place: its whole column, held
    write(place, digit) {
      sub.hold(sub.columnCells[column[place][digit]]);
    },
    // digits with cells on at a place: [{ digit, cells }]
    digitsOn(place) {
      return sub.activeColumns(place).map(({ column: c, cells }) => ({ digit: digitOfColumn.get(c), cells }));
    },
    // which place and digit a cell sits in
    whereIs(cell) {
      const c = sub.cellColumn[cell];
      return { place: sub.columnPlace[c], digit: digitOfColumn.get(c) };
    },
  };
}

module.exports = { PLACES, ordinarySums, clockSums, buildArithmetic };

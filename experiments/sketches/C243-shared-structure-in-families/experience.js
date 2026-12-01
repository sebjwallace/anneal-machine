// C243 (copied from C242, with a weighted strain arm added) · experiences laid on the lab substrate, and forming. P places; each symbol at each place is a column of K
// cells. Showing an experience holds its symbols' whole columns (the page). Forming picks s cells in each held column by
// one of four arms and bonds every pair of them. See hypothesis.md.
'use strict';
const { Substrate } = require('./lab/substrate.js');

const ARMS = ['random', 'plain', 'felt', 'fewest'];

function buildLayout({ places, symbols, cellsPerColumn }) {
  const sub = new Substrate();
  const column = []; // column[place][symbol]
  for (let p = 0; p < places; p++) {
    const place = sub.addPlace();
    column.push([]);
    for (let a = 0; a < symbols; a++) column[p].push(sub.addColumn(place, cellsPerColumn));
  }
  sub.seal();
  const symbolOfColumn = new Map();
  column.forEach((row, p) => row.forEach((c, a) => symbolOfColumn.set(c, a)));
  const heldColumnAt = new Int32Array(places).fill(-1); // the page: which column is held at each place

  const layout = {
    sub,
    places,
    cellsOf: (place, symbol) => sub.columnCells[column[place][symbol]],

    // the page: an experience is an array of symbols, one per place (null: nothing written there)
    show(experience) {
      sub.clear();
      heldColumnAt.fill(-1);
      experience.forEach((symbol, place) => {
        if (symbol === null) return;
        sub.hold(layout.cellsOf(place, symbol));
        heldColumnAt[place] = column[place][symbol];
      });
    },

    // the own-cells page (C240): only the given cells are written and held, place by place (null: nothing written)
    showCells(cellsByPlace) {
      sub.clear();
      heldColumnAt.fill(-1);
      cellsByPlace.forEach((cells, place) => {
        if (!cells || !cells.length) return;
        sub.hold(cells);
        heldColumnAt[place] = sub.cellColumn[cells[0]];
      });
    },

    // a cell's partners that are off at a place the page holds with a different symbol
    refused(cell) {
      let count = 0;
      for (const partner of sub.partners[cell]) {
        if (sub.on[partner]) continue;
        const place = sub.cellPlace[partner];
        if (heldColumnAt[place] >= 0 && heldColumnAt[place] !== sub.cellColumn[partner]) count++;
      }
      return count;
    },

    // forming, with the experience on the page: in each held column the s most driven cells win; all pairs bonded.
    // Returns the chosen cells, place by place.
    // 'weighted' (C243): drive = support − lambda × refused; lambda 1 is 'felt', lambda 0 is 'plain'
    form(experience, arm, cellsPerSum, random, lambda = 1) {
      layout.show(experience);
      const chosen = experience.map((symbol, place) => {
        if (symbol === null) return [];
        const cells = random.shuffle([...layout.cellsOf(place, symbol)]); // random order breaks ties
        if (arm === 'random') return cells.slice(0, cellsPerSum);
        const drive = new Map(cells.map((cell) => {
          if (arm === 'plain') return [cell, sub.support[cell]];
          if (arm === 'felt') return [cell, sub.support[cell] - layout.refused(cell)];
          if (arm === 'weighted') return [cell, sub.support[cell] - lambda * layout.refused(cell)];
          if (arm === 'fewest') return [cell, -sub.partners[cell].length];
          throw new Error(`unknown arm: ${arm}`);
        }));
        return cells.sort((x, y) => drive.get(y) - drive.get(x)).slice(0, cellsPerSum); // stable: ties stay shuffled
      });
      sub.bondAll(chosen.flat());
      return chosen;
    },

    // symbols with cells on at a place: [{ symbol, cells }]
    symbolsOn(place) {
      return sub.activeColumns(place).map(({ column: c, cells }) => ({ symbol: symbolOfColumn.get(c), cells }));
    },
  };
  return layout;
}

module.exports = { ARMS, buildLayout };

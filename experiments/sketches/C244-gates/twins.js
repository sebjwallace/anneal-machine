// C244 · twin substrates from the same memories: pooled (every pair of a memory's cells bonded, as C238 to C243) or
// gated (each cell gets one gate per memory, holding that memory's other cells or a random sample of them).
// A memory is a list of cell lists, one per place. Both twins share the same layout of places, columns and cells.
'use strict';
const { Substrate } = require('./lab/substrate.js');
const { GatedSubstrate } = require('./lab/gated.js');

// arm: { kind: 'pooled' } or { kind: 'gated', t, gateSize: 'all' | number }
function buildTwin({ places, symbols, cellsPerColumn, memories, arm, random, temperature = 0.4, beta = 3, s = 4 }) {
  const sub = arm.kind === 'pooled' ? new Substrate() : new GatedSubstrate();
  const column = [];
  for (let p = 0; p < places; p++) {
    const place = sub.addPlace();
    column.push([]);
    for (let a = 0; a < symbols; a++) column[p].push(sub.addColumn(place, cellsPerColumn));
  }
  sub.seal();
  for (const memory of memories) {
    const cells = memory.flat();
    if (arm.kind === 'pooled') { sub.bondAll(cells); continue; }
    for (const owner of cells) {
      const others = cells.filter((c) => c !== owner);
      sub.addGate(owner, arm.gateSize === 'all' ? others : random.choose(others, Math.min(arm.gateSize, others.length)));
    }
  }
  const symbolOfColumn = new Map();
  column.forEach((row, p) => row.forEach((c, a) => symbolOfColumn.set(c, a)));
  const dynamics = arm.kind === 'pooled'
    ? { theta: 1.5 * s, beta, temperature, exclusion: 'byCell' }
    : { t: arm.t, beta, temperature, exclusion: 'byCell' };

  const layout = {
    sub,
    cellsOf: (place, symbol) => sub.columnCells[column[place][symbol]],
    show(page) { // a symbol per place (null: nothing): whole columns held
      sub.clear();
      page.forEach((symbol, place) => { if (symbol !== null) sub.hold(layout.cellsOf(place, symbol)); });
    },
    showCells(cellsByPlace) { // only these cells held
      sub.clear();
      cellsByPlace.forEach((cells) => { if (cells && cells.length) sub.hold(cells); });
    },
    sweep: (rnd) => sub.sweep(rnd, dynamics),
    strained: () => sub.strainedCells(arm.kind === 'pooled' ? dynamics.theta : arm.t),
    symbolsOn: (place) => sub.activeColumns(place).map(({ column: c, cells }) => ({ symbol: symbolOfColumn.get(c), cells })),
    release() { sub.held.fill(0); },
  };
  return layout;
}

module.exports = { buildTwin };

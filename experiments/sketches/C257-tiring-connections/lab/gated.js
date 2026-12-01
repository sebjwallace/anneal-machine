// Lab substrate (C244) · cells with gates instead of pooled bonds.
//
// Same places, columns and cells as substrate.js, and the same exclusion and noise. What differs is how a cell listens:
//   - A cell has gates. A gate is a set of member cells (in C244: one gate per memory the cell belongs to, holding that
//     memory's other cells, or a sample of them).
//   - A gate's margin is (members on − t × gate size): it is open when the margin is at least 0.
//   - A cell's drive is the margin of its MOST open gate, minus exclusion. Evidence is counted per gate, never added up
//     across gates. A cell with no gates is never driven on.
//   - Dynamics: each sweep, every free cell, one at a time in a random order, comes on with chance
//     1 / (1 + exp(−drive / temperature)).
//   - Strain: a free cell that is CALLED (its most open gate is open, exclusion aside) and REFUSED (off, with a rival
//     column on at its place). The same reading as substrate.js, with "support ≥ θ" replaced by "a gate is open".
//
// Members-on counts per gate are kept up to date as cells switch (lab/test-gated.js checks them against a recount).
'use strict';

class GatedSubstrate {
  constructor() {
    this.cellColumn = [];
    this.columnPlace = [];
    this.columnCells = [];
    this.placeColumns = [];
    this.gateOwner = [];      // gate → the cell it belongs to
    this.gateMembers = [];    // gate → its member cells
    this.sealed = false;
  }

  addPlace() {
    this.placeColumns.push([]);
    return this.placeColumns.length - 1;
  }

  addColumn(place, size) {
    if (this.sealed) throw new Error('cells are fixed after seal');
    const column = this.columnPlace.length;
    this.columnPlace.push(place);
    this.placeColumns[place].push(column);
    const cells = [];
    for (let k = 0; k < size; k++) {
      cells.push(this.cellColumn.length);
      this.cellColumn.push(column);
    }
    this.columnCells.push(cells);
    return column;
  }

  seal() {
    const n = this.cellColumn.length;
    this.cellPlace = Int32Array.from(this.cellColumn, (column) => this.columnPlace[column]);
    this.on = new Uint8Array(n);
    this.held = new Uint8Array(n);
    this.tired = new Float64Array(n); // C249: tiring (0 unless a sweep is given a tiring setting)
    this.ownedGates = Array.from({ length: n }, () => []);   // cell → gates it owns
    this.memberGates = Array.from({ length: n }, () => []);  // cell → gates it is a member of
    this.gateOn = [];                                        // gate → members on
    this.activeInColumn = new Int32Array(this.columnPlace.length);
    this.activeColumnsAtPlace = new Int32Array(this.placeColumns.length);
    this.activeAtPlace = new Int32Array(this.placeColumns.length);
    this.sealed = true;
    return this;
  }

  get size() {
    return this.cellColumn.length;
  }

  // adds a gate on `owner` with these members (the owner itself is never a member)
  addGate(owner, members) {
    if (!this.sealed) throw new Error('seal before adding gates');
    const list = [...new Set(members)].filter((m) => m !== owner);
    if (!list.length) return -1;
    const gate = this.gateOwner.length;
    this.gateOwner.push(owner);
    this.gateMembers.push(Int32Array.from(list));
    let on = 0;
    for (const m of list) { this.memberGates[m].push(gate); on += this.on[m]; }
    this.gateOn.push(on);
    if (!this.gateFactor) this.gateFactor = [];
    this.gateFactor.push(1); // C257: a connection's short-term factor (1 = as formed)
    this.ownedGates[owner].push(gate);
    return gate;
  }

  gateCount() {
    return this.gateOwner.length;
  }

  set(cell, value) {
    if (this.on[cell] === value) return;
    this.on[cell] = value;
    const change = value ? 1 : -1;
    for (const gate of this.memberGates[cell]) this.gateOn[gate] += change;
    const column = this.cellColumn[cell];
    const before = this.activeInColumn[column];
    this.activeInColumn[column] += change;
    const place = this.columnPlace[column];
    this.activeAtPlace[place] += change;
    if (before === 0 && value) this.activeColumnsAtPlace[place]++;
    if (before === 1 && !value) this.activeColumnsAtPlace[place]--;
  }

  clear() {
    for (let cell = 0; cell < this.size; cell++) if (this.on[cell]) this.set(cell, 0);
    this.held.fill(0);
    this.tired.fill(0);
  }

  hold(cells) {
    for (const cell of cells) {
      this.set(cell, 1);
      this.held[cell] = 1;
    }
  }

  rivalColumns(cell) {
    const column = this.cellColumn[cell];
    return this.activeColumnsAtPlace[this.columnPlace[column]] - (this.activeInColumn[column] > 0 ? 1 : 0);
  }

  rivalCells(cell) {
    const column = this.cellColumn[cell];
    return this.activeAtPlace[this.columnPlace[column]] - this.activeInColumn[column];
  }

  // the margin of the cell's most open gate (−Infinity with no gates)
  bestMargin(cell, t) {
    let best = -Infinity;
    for (const gate of this.ownedGates[cell]) {
      const margin = this.gateOn[gate] * (this.gateFactor ? this.gateFactor[gate] : 1) - t * this.gateMembers[gate].length;
      if (margin > best) best = margin;
    }
    return best;
  }

  // C257: `connections` = { mode: 'depress' | 'facilitate', rate, max, recovery }: after each sweep, every gate that was
  // used (its owner on, the gate open) changes its factor: 'depress' takes `rate` of it away; 'facilitate' moves it
  // `rate` of the way to `max`. Every gate not used moves `recovery` of the way back to 1. A gate counts its members on
  // times its factor. Short-term changes in the connections, not in the cells.
  sweep(random, { t, beta, temperature, exclusion = 'byCell', tiring = null, connections = null }) {
    const byCell = exclusion === 'byCell';
    if (!this.order || this.order.length !== this.size) this.order = Int32Array.from({ length: this.size }, (_, i) => i);
    random.shuffle(this.order);
    let switched = 0;
    for (const cell of this.order) {
      if (this.held[cell]) continue;
      const margin = this.bestMargin(cell, t);
      let value = 0;
      if (margin !== -Infinity) {
        const drive = margin - beta * (byCell ? this.rivalCells(cell) : this.rivalColumns(cell)) - this.tired[cell];
        value = random.next() < 1 / (1 + Math.exp(-drive / temperature)) ? 1 : 0;
      }
      if (value !== this.on[cell]) { this.set(cell, value); switched++; }
    }
    if (tiring) this.tire(tiring);
    if (connections) this.changeConnections(connections, t);
    return switched;
  }

  // C249: tiring. After a sweep, every free cell that is on tires by `rate`; every cell that is off recovers (its
  // tiredness multiplied by `recovery`). Held cells never tire. Tiredness is subtracted from a cell's drive.
  tire({ rate, recovery }) {
    for (let cell = 0; cell < this.size; cell++) {
      if (this.held[cell]) continue;
      if (this.on[cell]) this.tired[cell] += rate;
      else this.tired[cell] *= recovery;
    }
  }

  changeConnections({ mode, rate, max = 1, recovery }, t) {
    for (let g = 0; g < this.gateOwner.length; g++) {
      const used = this.on[this.gateOwner[g]] && this.gateOn[g] * this.gateFactor[g] - t * this.gateMembers[g].length >= 0;
      if (used && mode === 'depress') this.gateFactor[g] -= rate * this.gateFactor[g];
      else if (used && mode === 'facilitate') this.gateFactor[g] += rate * (max - this.gateFactor[g]);
      else this.gateFactor[g] += recovery * (1 - this.gateFactor[g]);
    }
  }

  strainedCells(t) {
    const strained = [];
    for (let cell = 0; cell < this.size; cell++) {
      if (this.held[cell] || this.on[cell]) continue;
      if (this.bestMargin(cell, t) >= 0 && this.rivalColumns(cell) > 0) strained.push(cell);
    }
    return strained;
  }

  activeColumns(place) {
    return this.placeColumns[place]
      .filter((column) => this.activeInColumn[column] > 0)
      .map((column) => ({ column, cells: this.activeInColumn[column] }));
  }

  recount() {
    const gateOn = this.gateMembers.map((members) => members.reduce((n, m) => n + this.on[m], 0));
    const activeInColumn = new Int32Array(this.columnPlace.length);
    for (let cell = 0; cell < this.size; cell++) if (this.on[cell]) activeInColumn[this.cellColumn[cell]]++;
    return { gateOn, activeInColumn };
  }
}

module.exports = { GatedSubstrate };

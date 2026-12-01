// Lab substrate · cells, bonds, columns and places, with C216's dynamics.
//
// What it is:
//   - A cell belongs to one column, and a column to one place. (In the arithmetic experiments a column is one digit at
//     one place: "the 2s in the first place".)
//   - Bonds join pairs of cells, both ways. A bond exists or doesn't: bonding a pair twice is still one bond. Bonds can
//     be added at any time, also while cells are on (forming); support is updated as they are.
//   - A cell's support is the number of its bonded partners that are on.
//   - Exclusion between columns at a place, in one of two ways (the `exclusion` setting of a sweep):
//       'byColumn': a cell loses `beta` for every OTHER column at its place that has any cell on;
//       'byCell':   a cell loses `beta` for every cell on in OTHER columns at its place.
//     Cells in the same column don't compete with each other.
//   - Held cells are written by the page and stay as they are. Free cells follow the dynamics.
//   - Dynamics (C216): each sweep, every free cell, one at a time in a random order, comes on with chance
//     1 / (1 + exp(-(support - exclusion - theta) / temperature)).
//   - Strain (C216, C217): a free cell that is CALLED (support at least theta, exclusion aside) and REFUSED (it is off,
//     and another column at its place has a cell on). The same reading under either exclusion.
//
// Support and the count of active cells per column are kept up to date as cells switch, never recounted by scanning
// (lab/test.js checks this against a full recount). Bonds are held as lists of partners, so the substrate can be large.
// Copied into each experiment folder that uses it, so each experiment stays standalone.
// C239's copy: bonds can be added after seal (forming while the page is held); C238's copy could not.
'use strict';

class Substrate {
  constructor() {
    this.cellColumn = [];      // cell → column
    this.columnPlace = [];     // column → place
    this.columnCells = [];     // column → its cells
    this.placeColumns = [];    // place → its columns
    this.partnerSets = [];     // cell → Set of bonded cells (while building)
    this.sealed = false;
  }

  // ── building ──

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
      this.partnerSets.push(new Set());
    }
    this.columnCells.push(cells);
    return column;
  }

  bond(a, b) {
    if (a === b || this.partnerSets[a].has(b)) return;
    this.partnerSets[a].add(b);
    this.partnerSets[b].add(a);
    if (!this.sealed) return;
    this.partners[a].push(b);
    this.partners[b].push(a);
    if (this.on[a]) this.support[b]++;
    if (this.on[b]) this.support[a]++;
  }

  // bonds every pair in the list: an assembly held by pair bonds alone
  bondAll(cells) {
    for (let i = 0; i < cells.length; i++) for (let j = i + 1; j < cells.length; j++) this.bond(cells[i], cells[j]);
  }

  // fixes the cells and sets up the state (all cells off, none held); bonds can still be added
  seal() {
    const n = this.cellColumn.length;
    this.partners = this.partnerSets.map((set) => [...set]);
    this.cellPlace = Int32Array.from(this.cellColumn, (column) => this.columnPlace[column]);
    this.on = new Uint8Array(n);
    this.held = new Uint8Array(n);
    this.tired = new Float64Array(n); // C249: tiring (0 unless a sweep is given a tiring setting)
    this.support = new Int32Array(n);
    this.activeInColumn = new Int32Array(this.columnPlace.length);
    this.activeColumnsAtPlace = new Int32Array(this.placeColumns.length);
    this.activeAtPlace = new Int32Array(this.placeColumns.length);
    this.sealed = true;
    return this;
  }

  get size() {
    return this.cellColumn.length;
  }

  bondCount() {
    let total = 0;
    for (const p of this.partners) total += p.length;
    return total / 2;
  }

  // ── state ──

  // switches a cell, keeping support and column counts up to date
  set(cell, value) {
    if (this.on[cell] === value) return;
    this.on[cell] = value;
    const change = value ? 1 : -1;
    for (const partner of this.partners[cell]) this.support[partner] += change;
    const column = this.cellColumn[cell];
    const before = this.activeInColumn[column];
    this.activeInColumn[column] += change;
    const place = this.columnPlace[column];
    this.activeAtPlace[place] += change;
    if (before === 0 && value) this.activeColumnsAtPlace[place]++;
    if (before === 1 && !value) this.activeColumnsAtPlace[place]--;
  }

  // every cell off and free
  clear() {
    for (let cell = 0; cell < this.size; cell++) if (this.on[cell]) this.set(cell, 0);
    this.held.fill(0);
    this.tired.fill(0);
  }

  // the page writes these cells on and holds them
  hold(cells) {
    for (const cell of cells) {
      this.set(cell, 1);
      this.held[cell] = 1;
    }
  }

  // other columns at this cell's place that have a cell on
  rivalColumns(cell) {
    const column = this.cellColumn[cell];
    const own = this.activeInColumn[column] > 0 ? 1 : 0;
    return this.activeColumnsAtPlace[this.columnPlace[column]] - own;
  }

  // cells on in other columns at this cell's place
  rivalCells(cell) {
    const column = this.cellColumn[cell];
    return this.activeAtPlace[this.columnPlace[column]] - this.activeInColumn[column];
  }

  // ── dynamics ──

  // one sweep: every free cell, in a random order, once. Returns how many cells switched.
  sweep(random, { theta, beta, temperature, exclusion = 'byColumn', tiring = null }) {
    const byCell = exclusion === 'byCell';
    if (!byCell && exclusion !== 'byColumn') throw new Error(`unknown exclusion: ${exclusion}`);
    if (!this.order || this.order.length !== this.size) this.order = Int32Array.from({ length: this.size }, (_, i) => i);
    random.shuffle(this.order);
    let switched = 0;
    for (const cell of this.order) {
      if (this.held[cell]) continue;
      const rivals = byCell ? this.rivalCells(cell) : this.rivalColumns(cell);
      const drive = this.support[cell] - beta * rivals - theta - this.tired[cell];
      const value = random.next() < 1 / (1 + Math.exp(-drive / temperature)) ? 1 : 0;
      if (value !== this.on[cell]) {
        this.set(cell, value);
        switched++;
      }
    }
    if (tiring) this.tire(tiring);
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

  // ── readings ──

  // free cells called (support ≥ theta) and refused (off, with a rival column on at their place)
  strainedCells(theta) {
    const strained = [];
    for (let cell = 0; cell < this.size; cell++) {
      if (this.held[cell] || this.on[cell]) continue;
      if (this.support[cell] >= theta && this.rivalColumns(cell) > 0) strained.push(cell);
    }
    return strained;
  }

  // columns at a place with any cell on, with how many cells each
  activeColumns(place) {
    return this.placeColumns[place]
      .filter((column) => this.activeInColumn[column] > 0)
      .map((column) => ({ column, cells: this.activeInColumn[column] }));
  }

  // ── for the tests ──

  recount() {
    const support = new Int32Array(this.size);
    const activeInColumn = new Int32Array(this.columnPlace.length);
    for (let cell = 0; cell < this.size; cell++) {
      if (!this.on[cell]) continue;
      activeInColumn[this.cellColumn[cell]]++;
      for (const partner of this.partners[cell]) support[partner]++;
    }
    const activeColumnsAtPlace = new Int32Array(this.placeColumns.length);
    const activeAtPlace = new Int32Array(this.placeColumns.length);
    for (let column = 0; column < activeInColumn.length; column++) {
      if (activeInColumn[column] > 0) activeColumnsAtPlace[this.columnPlace[column]]++;
      activeAtPlace[this.columnPlace[column]] += activeInColumn[column];
    }
    return { support, activeInColumn, activeColumnsAtPlace, activeAtPlace };
  }
}

module.exports = { Substrate };

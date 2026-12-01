// C261 (copied from C260) · a sheet of cells, wrapping round at the edges, with memories whose gates reach only within a radius.
'use strict';
const { GatedSubstrate } = require('./lab/gated.js');

const SIDE = 64;
const xy = (cell) => [cell % SIDE, Math.floor(cell / SIDE)];
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);

// distance on the wrapped sheet
function distance(a, b) {
  const [ax, ay] = xy(a), [bx, by] = xy(b);
  const dx = Math.min(Math.abs(ax - bx), SIDE - Math.abs(ax - bx));
  const dy = Math.min(Math.abs(ay - by), SIDE - Math.abs(ay - by));
  return Math.sqrt(dx * dx + dy * dy);
}

// a memory of `size` distinct cells: anywhere ('scattered'), or within `patch` of a centre ('local')
function makeMemory(shape, size, random, patch = 8) {
  if (shape === 'scattered') return random.choose([...Array(SIDE * SIDE).keys()], size);
  const [cx, cy] = [random.below(SIDE), random.below(SIDE)];
  const candidates = [];
  for (let dy = -patch; dy <= patch; dy++) for (let dx = -patch; dx <= patch; dx++) {
    if (dx * dx + dy * dy <= patch * patch) candidates.push(cellAt(cx + dx, cy + dy));
  }
  return random.choose(candidates, size);
}

// the substrate: one place, one column of every cell (no exclusion); each member gets a gate per memory holding the
// memory's other cells within `radius`
function buildSheet(memories, radius) {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), SIDE * SIDE);
  sub.seal();
  for (const memory of memories) {
    for (const owner of memory) sub.addGate(owner, memory.filter((m) => m !== owner && distance(m, owner) <= radius));
  }
  return sub;
}

// how many connected pieces a memory falls into at this radius, and the share of its cells with no fellow within reach
function pieces(memory, radius) {
  const parent = memory.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  let alone = 0;
  memory.forEach((a, i) => {
    let near = false;
    memory.forEach((b, j) => {
      if (i !== j && distance(a, b) <= radius) { near = true; parent[find(i)] = find(j); }
    });
    if (!near) alone++;
  });
  return { pieces: new Set(memory.map((_, i) => find(i))).size, alone: alone / memory.length };
}

module.exports = { SIDE, distance, makeMemory, buildSheet, pieces };

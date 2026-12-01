// C245 · Neighbourhoods. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { distance, makeMemory, buildSheet, pieces } = require('./sheet.js');

const SIZE = 48, TRIALS = 50, SWEEPS = 60;
const RADII = [1.5, 2, 3, 4, 6, 8, 12, 16, 24, 46];
const DYNAMICS = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

// holds `cue`, runs SWEEPS sweeps; returns the recall curve of `rest` and the spill (cells on outside the memory)
function cueAndWatch(sub, memory, cue, rest, random) {
  sub.clear();
  sub.hold(cue);
  const curve = [];
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, DYNAMICS);
    curve.push(rest.filter((c) => sub.on[c]).length / rest.length);
  }
  const inMemory = new Set(memory);
  let spill = 0;
  for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inMemory.has(c)) spill++;
  return { curve, spill: spill / SIZE };
}

// first sweep (1-based) at which the curve reaches a share of its final value (null if the final value is 0)
function sweepsTo(curve, share) {
  const final = curve[curve.length - 1];
  if (final === 0) return null;
  return curve.findIndex((v) => v >= share * final) + 1;
}

say(`C245 · neighbourhoods · a 64 × 64 sheet wrapping at the edges; memories of ${SIZE} cells; each member gets a gate for its memory holding the memory's other cells within radius r (t 0.5); no exclusion; temperature 0.25; ${TRIALS} trials × ${SWEEPS} sweeps`);
say(`pieces: connected pieces per memory · alone: cells with no fellow member within r · local cue: the third of the memory nearest one of its cells, held; recall of the rest (near half · far half); sweeps to reach half and nine tenths of the final recall · scattered cue: a random third, held; recall of the rest · spill: cells on outside the memory, per memory cell`);
const started = Date.now();
for (const shape of ['local', 'scattered']) {
  for (const M of [50, 200]) {
    say();
    say(`${shape} memories, M = ${M}:`);
    say(`     r | pieces | alone | local cue: near · far | sweeps to ½ · 9⁄10 | spill | scattered cue: recall | spill`);
    for (const r of RADII) {
      const random = makeRandom(800000 + (shape === 'local' ? 0 : 50000) + M);
      const memories = Array.from({ length: M }, () => makeMemory(shape, SIZE, random));
      const sub = buildSheet(memories, r);
      let pc = 0, al = 0;
      for (const m of memories) { const p = pieces(m, r); pc += p.pieces / M; al += p.alone / M; }
      const acc = { near: 0, far: 0, half: 0, nine: 0, timed: 0, spillL: 0, scattered: 0, spillS: 0 };
      for (let t = 0; t < TRIALS; t++) {
        const memory = memories[random.below(M)];
        // local cue: the third nearest one of its cells; the rest split into near and far halves by distance to that cell
        const anchor = memory[random.below(SIZE)];
        const byDistance = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor));
        const cue = byDistance.slice(0, SIZE / 3), rest = byDistance.slice(SIZE / 3);
        const near = rest.slice(0, rest.length / 2), far = rest.slice(rest.length / 2);
        const local = cueAndWatch(sub, memory, cue, rest, random);
        acc.near += near.filter((c) => sub.on[c]).length / near.length / TRIALS;
        acc.far += far.filter((c) => sub.on[c]).length / far.length / TRIALS;
        acc.spillL += local.spill / TRIALS;
        const h = sweepsTo(local.curve, 0.5), n = sweepsTo(local.curve, 0.9);
        if (h !== null) { acc.half += h; acc.nine += n; acc.timed++; }
        // scattered cue
        const shuffled = random.shuffle([...memory]);
        const scattered = cueAndWatch(sub, memory, shuffled.slice(0, SIZE / 3), shuffled.slice(SIZE / 3), random);
        acc.scattered += scattered.curve[SWEEPS - 1] / TRIALS;
        acc.spillS += scattered.spill / TRIALS;
      }
      const half = acc.timed ? acc.half / acc.timed : null, nine = acc.timed ? acc.nine / acc.timed : null;
      results.push({ shape, M, r, pieces: pc, alone: al, ...acc, half, nine });
      say(`  ${String(r).padStart(4)} | ${pc.toFixed(1).padStart(6)} | ${pct(al)}  | ${pct(acc.near)} · ${pct(acc.far)}          | ${half === null ? '   –' : half.toFixed(1).padStart(4)} · ${nine === null ? '   –' : nine.toFixed(1).padStart(4)}     | ${acc.spillL.toFixed(2).padStart(5)} | ${pct(acc.scattered)}                  | ${acc.spillS.toFixed(2).padStart(5)}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

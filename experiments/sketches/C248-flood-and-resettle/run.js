// C248 · Flood and resettle. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, TRIALS = 30, TILE = 8;
const PHASES = { cue: 20, sustain: 30, flood: 20, resettle: 40 };
const DYNAMICS = { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const tileOf = (cell) => Math.floor((cell % SIDE) / TILE) + (SIDE / TILE) * Math.floor(Math.floor(cell / SIDE) / TILE);

function applyCap(sub, k, random) {
  if (k === null) return;
  const tiles = new Map();
  for (let c = 0; c < sub.size; c++) {
    if (!sub.on[c] || sub.held[c]) continue;
    const g = tileOf(c);
    if (!tiles.has(g)) tiles.set(g, []);
    tiles.get(g).push(c);
  }
  for (const cells of tiles.values()) {
    if (cells.length <= k) continue;
    const scored = random.shuffle(cells).map((c) => [c, sub.bestMargin(c, DYNAMICS.t)]);
    scored.sort((a, b) => b[1] - a[1]);
    for (const [c] of scored.slice(k)) sub.set(c, 0);
  }
}

function run(sub, n, k, random) { for (let s = 0; s < n; s++) { sub.sweep(random, DYNAMICS); applyCap(sub, k, random); } }

// what is on: the set of cells on, the cued memory's share, and the memory with the largest share on
function read(sub, memories, cued) {
  const on = new Set();
  for (let c = 0; c < sub.size; c++) if (sub.on[c]) on.add(c);
  const shares = memories.map((m) => m.filter((c) => on.has(c)).length / m.length);
  let lead = -1, leadShare = 0.25; // a memory leads only with at least a quarter of its cells on
  shares.forEach((v, i) => { if (v > leadShare) { leadShare = v; lead = i; } });
  return { on, cuedShare: shares[cued], lead, count: on.size };
}
const overlap = (a, b) => { if (!a.size && !b.size) return 1; let both = 0; for (const c of a) if (b.has(c)) both++; return both / (a.size + b.size - both); };
const leadName = (lead, cued) => (lead === cued ? 'cued' : lead === -1 ? 'none' : 'other');

say(`C248 · flood and resettle · cue ${PHASES.cue} sweeps (held) → let go, sustain ${PHASES.sustain} → flood ${PHASES.flood} (no cap) → resettle ${PHASES.resettle} (cap back); control: cap throughout · local memories (${M} of ${SIZE} cells), gates t 0.5, temperature 0.25, cap k per 8 × 8 tile; ${TRIALS} trials`);
say(`A = state after sustain, B = state after resettle · cued: share of the cued memory's cells on · cells: cells on · lead: the memory with the largest share on (at least a quarter): cued / other / none · A→B: overlap of the cells on (shared over either) · changed: B led by a different memory than A`);
const started = Date.now();
for (const r of [4, 6, 8]) {
  const build = makeRandom(1000000);
  const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
  const sub = buildSheet(memories, r);
  say();
  say(`r = ${r}:`);
  say(`   k  | run     | A: cued · cells · lead (cued/other/none) | flood: cells | B: cued · cells · lead (cued/other/none) | A→B overlap | changed`);
  for (const k of [4, 8, 16]) {
    for (const withFlood of [true, false]) {
      const random = makeRandom(1010000 + 100 * r + k); // the same trials with and without the flood
      const acc = { aCued: 0, aCells: 0, aLead: { cued: 0, other: 0, none: 0 }, floodCells: 0, bCued: 0, bCells: 0, bLead: { cued: 0, other: 0, none: 0 }, overlap: 0, changed: 0 };
      for (let t = 0; t < TRIALS; t++) {
        const cued = random.below(M), memory = memories[cued], anchor = memory[random.below(SIZE)];
        const cue = [...memory].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, SIZE / 3);
        sub.clear();
        sub.hold(cue);
        run(sub, PHASES.cue, k, random);
        sub.held.fill(0); // let go
        run(sub, PHASES.sustain, k, random);
        const A = read(sub, memories, cued);
        if (withFlood) {
          run(sub, PHASES.flood, null, random);
          acc.floodCells += read(sub, memories, cued).count / TRIALS;
        } else run(sub, PHASES.flood, k, random);
        run(sub, PHASES.resettle, k, random);
        const B = read(sub, memories, cued);
        acc.aCued += A.cuedShare / TRIALS; acc.aCells += A.count / TRIALS; acc.aLead[leadName(A.lead, cued)]++;
        acc.bCued += B.cuedShare / TRIALS; acc.bCells += B.count / TRIALS; acc.bLead[leadName(B.lead, cued)]++;
        acc.overlap += overlap(A.on, B.on) / TRIALS;
        if (A.lead !== B.lead) acc.changed++;
      }
      results.push({ r, k, flood: withFlood, ...acc });
      const leads = (l) => `${l.cued}/${l.other}/${l.none}`;
      say(`  ${String(k).padStart(3)} | ${withFlood ? 'flood  ' : 'control'} | ${pct(acc.aCued)} · ${acc.aCells.toFixed(0).padStart(4)} · ${leads(acc.aLead).padEnd(8)}                | ${withFlood ? acc.floodCells.toFixed(0).padStart(6) : '     –'}       | ${pct(acc.bCued)} · ${acc.bCells.toFixed(0).padStart(4)} · ${leads(acc.bLead).padEnd(8)}                | ${pct(acc.overlap)}        | ${acc.changed} of ${TRIALS}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

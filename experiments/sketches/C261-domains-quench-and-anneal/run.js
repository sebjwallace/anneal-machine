// C261 · Domains: quench and anneal. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, makeMemory, buildSheet } = require('./sheet.js');

const SIZE = 48, R = 4, BETA = 1, T = 0.5, SWEEPS = 1024, TRIALS = 8, START_ON = 0.5;
const DENSITIES = [100, 300];
const CHECKS = [1, 4, 16, 64, 256, 1024];
const SCHEDULES = [
  { name: 'quench cold 0.1', at: () => 0.1 },
  { name: 'quench 0.25', at: () => 0.25 },
  { name: 'quench warm 0.5', at: () => 0.5 },
  { name: 'anneal 1.0 → 0.1', at: (s) => 1.0 - 0.9 * (s / (SWEEPS - 1)) },
];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}

function read(sub, memories, cellMemories, switched) {
  let on = 0; for (let c = 0; c < SIDE * SIDE; c++) on += sub.on[c];
  const strain = sub.strainedNear(T, neighbours).length;
  const share = memories.map((m) => mean(m.map((c) => sub.on[c])));
  const holding = share.map((s) => s >= 0.25), half = share.filter((s) => s >= 0.5).length;
  // territories: holding memories joined by sharing a cell
  const parent = memories.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (const list of cellMemories) {
    const h = list.filter((i) => holding[i]);
    for (let k = 1; k < h.length; k++) parent[find(h[k])] = find(h[0]);
  }
  const sizes = new Map();
  memories.forEach((_, i) => { if (holding[i]) sizes.set(find(i), (sizes.get(find(i)) || 0) + 1); });
  const largest = sizes.size ? Math.max(...sizes.values()) : 0;
  return { on, strain, quarter: holding.filter(Boolean).length, half, largest, groups: sizes.size, switched };
}

say(`C261 · domains: quench and anneal · 64 × 64 sheet, local memories of ${SIZE} (patch 8), gates r ${R} (t ${T}), inhibition β ${BETA}; no cues; start: ${START_ON * 100}% of cells on at random; ${SWEEPS} sweeps; ${TRIALS} trials`);
say(`readings: cells on · strain (strained cells) · memories with a quarter on / half on · largest territory (holders joined by shared cells) and number of groups · switches in that sweep`);
const started = Date.now();

for (const M of DENSITIES) {
  say();
  say(`── ${M} memories ──`);
  for (const schedule of SCHEDULES) {
    const acc = CHECKS.map(() => ({ on: 0, strain: 0, quarter: 0, half: 0, largest: 0, groups: 0, switched: 0 }));
    for (let trial = 0; trial < TRIALS; trial++) {
      const build = makeRandom(2610000 + M * 100 + trial); // the same memories for every schedule
      const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
      const cellMemories = Array.from({ length: SIDE * SIDE }, () => []);
      memories.forEach((m, i) => { for (const c of m) cellMemories[c].push(i); });
      const sub = buildSheet(memories, R);
      const start = makeRandom(2620000 + M * 100 + trial); // the same jumble for every schedule
      sub.clear();
      for (let c = 0; c < SIDE * SIDE; c++) if (start.next() < START_ON) sub.set(c, 1);
      const random = makeRandom(2630000 + M * 100 + trial);
      for (let s = 0; s < SWEEPS; s++) { // fixed number of sweeps
        const switched = sub.sweep(random, { t: T, beta: 0, temperature: schedule.at(s), inhibition: { neighbours, beta: BETA } });
        const k = CHECKS.indexOf(s + 1);
        if (k >= 0) { const r = read(sub, memories, cellMemories, switched); for (const key in r) acc[k][key] += r[key] / TRIALS; }
      }
    }
    results.push({ memories: M, schedule: schedule.name, checks: CHECKS.map((at, k) => ({ at, ...acc[k] })) });
    say(`  ${schedule.name}`);
    say(`    sweep |   on | strain | ¼ on · ½ on | largest · groups | switches`);
    CHECKS.forEach((at, k) => {
      const a = acc[k];
      say(`    ${String(at).padStart(5)} | ${a.on.toFixed(0).padStart(4)} | ${a.strain.toFixed(0).padStart(6)} | ${a.quarter.toFixed(1).padStart(5)} · ${a.half.toFixed(1).padStart(4)} | ${a.largest.toFixed(1).padStart(7)} · ${a.groups.toFixed(1).padStart(6)} | ${a.switched.toFixed(0).padStart(6)}`);
    });
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

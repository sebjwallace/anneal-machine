// C288 · check added after the run (disclosed in findings.md): recall rose during rest even at the same mean offset.
// Does the spread of offsets across cells change during rest? Reruns rest (learned substrate, temperature 0.2, learning
// off, deterministic: the same seed as rest.js) and reports the offsets' spread at the start and every 500 sweeps.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { N } = W, R = 4, LEVELS = [2, 3, 4, 5], out = [];
const say = (l = '') => { console.log(l); out.push(l); };
const state = JSON.parse(fs.readFileSync(path.join(__dirname, 'state-pairs-on.json'), 'utf8'));
const neighbours = [];
for (let c = 0; c < N; c++) { const [x, y] = W.xy(c), l = []; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) l.push(W.cellAt(x + dx, y + dy)); neighbours.push(Int32Array.from(l)); }
const slots = state.slots.map((sl) => Object.fromEntries(LEVELS.map((l) => [l, sl[l] ? { source: sl[l].source, links: Int32Array.from(sl[l].links) } : null])));
const offset = Float64Array.from(state.offset), avg = Float64Array.from(state.avg);
const sub = W.buildGates(W.gatesFromSlots(slots)), random = makeRandom(4900001 + 2 * 10 + 0);
sub.clear(); sub.offset.set(offset);
const spread = (s) => { const v = [...offset].sort((a, b) => a - b), m = v.reduce((a, b) => a + b, 0) / N, sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / N); return `${s}: mean ${m.toFixed(2)} · spread (sd) ${sd.toFixed(2)} · lowest tenth ${v[Math.floor(N * 0.1)].toFixed(2)} · highest tenth ${v[Math.floor(N * 0.9)].toFixed(2)} · cells under 2: ${v.filter((x) => x < 2).length}`; };
say('C288 · check (after the run): offsets across cells during rest, learned substrate, temperature 0.2, learning off');
say(spread(0));
for (let s = 1; s <= 3000; s++) { // fixed sweeps
  sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.2, inhibition: { neighbours, beta: 1 } });
  for (let c = 0; c < N; c++) { avg[c] += 0.01 * (sub.on[c] - avg[c]); offset[c] = Math.max(-10, Math.min(10, offset[c] + 0.05 * (avg[c] - 0.03))); }
  sub.offset.set(offset);
  if (s % 500 === 0) say(spread(s));
}
fs.writeFileSync(path.join(__dirname, 'out-check.txt'), out.join('\n') + '\n');

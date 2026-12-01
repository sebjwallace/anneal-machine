// C270 · diagnostic added after the runs (disclosed in findings.md): cells on through the pattern stage of the check
// (rivalry growing 0 → β), first run, R 4 and 8, no tiring. Changes nothing in the results. node diag-ramp.js
'use strict';
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE } = require('./sheet.js');
const N = SIDE * SIDE;
const within = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), list = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE)); return Int32Array.from(list); });
const near2 = within(2), lines = [];
for (const R of [4, 8]) {
  const reach = within(R), random = makeRandom(3600000), sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N); sub.seal(); for (let c = 0; c < N; c++) sub.addGate(c, [...near2[c]]);
  for (let c = 0; c < N; c++) if (random.next() < 0.2) sub.set(c, 1);
  const trace = [];
  for (let s = 1; s <= 300; s++) { sub.sweep(random, { t: 0.25, beta: 0, temperature: 0.3, inhibition: { neighbours: reach, beta: 0.5 * Math.min(1, s / 300) } }); let n = 0; for (let c = 0; c < N; c++) n += sub.on[c]; trace.push(n); }
  const firstDark = trace.findIndex((n, i) => i > 5 && n < 40);
  lines.push(`R ${R}: cells on at sweeps 1, 2, 5, 10, 50, 100, 150, 200, 250, 300: ${[1, 2, 5, 10, 50, 100, 150, 200, 250, 300].map((s) => trace[s - 1]).join(', ')}; first under 40 on at sweep ${firstDark + 1} (rivalry β ${(0.5 * (firstDark + 1) / 300).toFixed(3)}); sweeps it took from 4000+ to under 40: ${firstDark + 1 - trace.findLastIndex((n, i) => i < firstDark && n >= 4000) - 1}`);
}
console.log(lines.join('\n')); require('fs').writeFileSync(require('path').join(__dirname, 'out-diag.txt'), lines.join('\n') + '\n');

// C302 check, added after the run (disclosed): reads saved results only. In the world arm, are links between partners'
// modules enriched against the no-input arm at the same reach? Links counted at module level, by class of thing pair.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const M = W.BLOCK_CELLS[1].length, THINGS = 64, PER = 4;
const wr = makeRandom(4600001), order = wr.shuffle([...Array(M).keys()]);
const modulesOf = Array.from({ length: THINGS }, (_, k) => order.slice(k * PER, (k + 1) * PER));
const pairOrder = wr.shuffle([...Array(THINGS).keys()]);
const partner = new Int32Array(THINGS); for (let k = 0; k < THINGS; k += 2) { partner[pairOrder[k]] = pairOrder[k + 1]; partner[pairOrder[k + 1]] = pairOrder[k]; }
const thingOf = new Int32Array(M); modulesOf.forEach((ms, k) => ms.forEach((b) => { thingOf[b] = k; }));
const lines = [];
for (const arm of ['r16', 'r16-world']) {
  const { Wm } = JSON.parse(fs.readFileSync(path.join(__dirname, `results-${arm}.json`)));
  const o = { partner: 0, same: 0, other: 0 };
  for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) { const n = Wm[a][b]; if (!n) continue; const ta = thingOf[a], tb = thingOf[b]; o[ta === tb ? 'same' : partner[ta] === tb ? 'partner' : 'other'] += n; }
  const pairsP = THINGS * PER * PER, pairsS = THINGS * PER * (PER - 1), pairsO = M * M - M - pairsP - pairsS;
  lines.push(`${arm}: links partner ${o.partner} (${(o.partner / pairsP).toFixed(3)} per module pair) · same thing ${o.same} (${(o.same / pairsS).toFixed(3)}) · other ${o.other} (${(o.other / pairsO).toFixed(3)})`);
}
console.log(lines.join('\n')); fs.writeFileSync(path.join(__dirname, 'check-partners.txt'), lines.join('\n') + '\n');

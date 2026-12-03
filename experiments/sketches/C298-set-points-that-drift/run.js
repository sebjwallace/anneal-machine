// C298 · Set points that drift (backlog B-49). See hypothesis.md (written before this ran).
// A plain substrate (block gates only, no learning); each cell's target drifts towards its own running average.
// One run per command: DRIFT=0|0.0001|0.0003|0.001 node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length;
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, HOLD = 3, TIRING = { rate: 0.05, recovery: 0.9 };
const AVG = 0.01, SPEED = 0.05, BOUND = 10, TARGET = 0.03;
const SETTLE = 3000, BUSY = 6000, QUIET = 9000, EVERY_SHOW = 30, SHOWN = 8, WINDOW = 500; // chosen beforehand
const DRIFT = Number(process.env.DRIFT || 0);
if (![0, 0.0001, 0.0003, 0.001].includes(DRIFT)) throw new Error('bad DRIFT');

const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
const busyCell = new Uint8Array(N); for (const c of W.BLOCK_CELLS[4][0]) busyCell[c] = 1;
const busyModules = [...Array(M).keys()].filter((b) => busyCell[BLOCKS[b][0]]);

const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
for (let c = 0; c < N; c++) sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const random = makeRandom(6000001), world = makeRandom(6010001); // the same in every arm
const avg = new Float64Array(N), offset = new Float64Array(N), target = new Float64Array(N).fill(TARGET);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING };

function step(drift) {
  sub.sweep(random, opts);
  for (let c = 0; c < N; c++) {
    avg[c] += AVG * (sub.on[c] - avg[c]);
    if (drift) target[c] = Math.max(0, Math.min(1, target[c] + drift * (avg[c] - target[c])));
    offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c])));
  }
  sub.offset.set(offset);
}
const parts = () => { const o = { busy: { on: 0, target: 0, offset: 0, n: 0 }, rest: { on: 0, target: 0, offset: 0, n: 0 } }; for (let c = 0; c < N; c++) { const p = busyCell[c] ? o.busy : o.rest; p.on += sub.on[c]; p.target += target[c]; p.offset += offset[c]; p.n++; } return o; };

say(`C298 · set points that drift · drift ${DRIFT} per sweep (each cell's target towards its own running average${DRIFT ? '' : '; 0: fixed at 0.03, the control'}) · block gates only, no learning · tiring ${TIRING.rate}/${TIRING.recovery} · settle ${SETTLE}, busy ${BUSY} (a quarter of the sheet: ${SHOWN} of its ${busyModules.length} modules held ${HOLD} sweeps every ${EVERY_SHOW}), quiet ${QUIET}`);
say('sweep    phase  | busy quarter: activity  target  offset | rest: activity  target  offset');
const rows = [];
let s = 0, acc = { busy: 0, rest: 0, n: 0 };
const phaseOf = (t) => (t <= SETTLE ? 'settle' : t <= SETTLE + BUSY ? 'busy' : 'quiet');
for (let t = 1; t <= SETTLE + BUSY + QUIET; t++) {
  const phase = phaseOf(t);
  if (phase === 'busy' && (t - SETTLE - 1) % EVERY_SHOW === 0) for (const b of world.choose(busyModules, SHOWN)) sub.hold(BLOCKS[b]);
  if (phase === 'busy' && (t - SETTLE - 1) % EVERY_SHOW === HOLD) sub.held.fill(0);
  step(phase === 'settle' ? 0 : DRIFT);
  const p = parts(); acc.busy += p.busy.on / p.busy.n; acc.rest += p.rest.on / p.rest.n; acc.n++;
  if (t % WINDOW === 0) {
    const row = { t, phase, busy: { on: acc.busy / acc.n, target: p.busy.target / p.busy.n, offset: p.busy.offset / p.busy.n }, rest: { on: acc.rest / acc.n, target: p.rest.target / p.rest.n, offset: p.rest.offset / p.rest.n } };
    rows.push(row); acc = { busy: 0, rest: 0, n: 0 };
    say(`${String(t).padStart(5)}  ${phase.padEnd(6)} |        ${row.busy.on.toFixed(4)}  ${row.busy.target.toFixed(4)}  ${row.busy.offset.toFixed(2).padStart(6)} |       ${row.rest.on.toFixed(4)}  ${row.rest.target.toFixed(4)}  ${row.rest.offset.toFixed(2).padStart(6)}`);
  }
}
const quiet = rows.filter((r) => r.phase === 'quiet');
const ratio = quiet.map((r) => r.busy.on / Math.max(r.rest.on, 1e-9));
const gap0 = quiet[0].busy.target - quiet[0].rest.target, half = quiet.find((r) => r.busy.target - r.rest.target <= gap0 / 2);
const last = rows[rows.length - 1];
say('');
say(`quiet phase: busy quarter's activity ÷ the rest's, by window: ${ratio.map((x) => x.toFixed(2)).join(' ')}`);
say(`  highest ${Math.max(...ratio).toFixed(2)} (window ending ${quiet[ratio.indexOf(Math.max(...ratio))].t}); lowest ${Math.min(...ratio).toFixed(2)}`);
say(`set points: busy quarter's mean target minus the rest's at the start of quiet ${gap0.toFixed(4)}; halved by ${half ? `sweep ${half.t} (${half.t - SETTLE - BUSY} into quiet)` : 'never, within the quiet phase'}; at the end ${(last.busy.target - last.rest.target).toFixed(4)}`);
say(`at the end: rest's activity ${last.rest.on.toFixed(4)}, target ${last.rest.target.toFixed(4)} (started 0.03)`);
fs.writeFileSync(path.join(__dirname, `out-drift-${DRIFT}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-drift-${DRIFT}.json`), JSON.stringify({ DRIFT, rows }, null, 1));

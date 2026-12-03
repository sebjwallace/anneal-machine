// C299 · Two speeds (backlog B-51). See hypothesis.md (written before this ran).
// C298's plain substrate, no input; offset speed × set-point drift. One run per command: SPEED=… DRIFT=… node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1];
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, TIRING = { rate: 0.05, recovery: 0.9 };
const AVG = 0.01, BOUND = 10, TARGET = 0.03, SETTLE = 3000, RUN_SWEEPS = 30000, WIN = 50, REPORT = 3000; // chosen beforehand
const ON_BURST = 0.01, SILENT = 0.002, TAKE_PART = 0.005, LAST = 5000;
const SPEED = Number(process.env.SPEED || 0.05), DRIFT = Number(process.env.DRIFT || 0);
if (![0.025, 0.05, 0.1].includes(SPEED) || ![0, 0.0003, 0.001, 0.003].includes(DRIFT)) throw new Error('bad SPEED or DRIFT');
const RUN = `speed-${SPEED}-drift-${DRIFT}`;

const out = [];
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const neighbours = [];
for (let c = 0; c < N; c++) {
  const [x, y] = W.xy(c), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(W.cellAt(x + dx, y + dy));
  neighbours.push(Int32Array.from(list));
}
const blockOfCell = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 1));
const quarterOf = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 4));
const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
for (let c = 0; c < N; c++) sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const random = makeRandom(6100001); // the same in every run
const avg = new Float64Array(N), offset = new Float64Array(N), target = new Float64Array(N).fill(TARGET), lastOn = new Int32Array(N).fill(-1);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING };
function step(drift, t) {
  sub.sweep(random, opts);
  for (let c = 0; c < N; c++) {
    if (sub.on[c]) lastOn[c] = t;
    avg[c] += AVG * (sub.on[c] - avg[c]);
    if (drift) target[c] = Math.max(0, Math.min(1, target[c] + drift * (avg[c] - target[c])));
    offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c])));
  }
  sub.offset.set(offset);
}

say(`C299 · two speeds · offset speed ${SPEED} · set-point drift ${DRIFT} · plain substrate (block gates only), no input, tiring ${TIRING.rate}/${TIRING.recovery} · settle ${SETTLE} (no drift), then ${RUN_SWEEPS} sweeps`);
const wins = [], qwins = [];
let accAll = 0, accQ = [0, 0, 0, 0];
for (let t = 1; t <= SETTLE + RUN_SWEEPS; t++) {
  step(t > SETTLE ? DRIFT : 0, t);
  if (t <= SETTLE) continue;
  let n = 0; const q = [0, 0, 0, 0]; for (let c = 0; c < N; c++) if (sub.on[c]) { n++; q[quarterOf[c]]++; }
  accAll += n / N; for (let i = 0; i < 4; i++) accQ[i] += q[i] / (N / 4);
  if ((t - SETTLE) % WIN === 0) { wins.push(accAll / WIN); qwins.push(accQ.map((v) => v / WIN)); accAll = 0; accQ = [0, 0, 0, 0]; }
  if ((t - SETTLE) % REPORT === 0) say(`  ${String(t - SETTLE).padStart(5)}: activity (last ${WIN}) ${wins[wins.length - 1].toFixed(4)} · mean target ${mean([...target]).toFixed(4)} · mean offset ${mean([...offset]).toFixed(2)}`);
}
// bursts: start when a window rises above ON_BURST after at least one window below SILENT; end at the next silent window
const bursts = []; let silentSeen = true, cur = null;
for (let i = 0; i < wins.length; i++) {
  const a = wins[i];
  if (cur) { cur.peak = Math.max(cur.peak, a); for (let k = 0; k < 4; k++) if (qwins[i][k] > TAKE_PART) cur.quarters.add(k); if (a < SILENT) { cur.end = i; bursts.push(cur); cur = null; silentSeen = true; } continue; }
  if (a < SILENT) silentSeen = true;
  else if (a > ON_BURST && silentSeen) { cur = { start: i, peak: a, quarters: new Set() }; for (let k = 0; k < 4; k++) if (qwins[i][k] > TAKE_PART) cur.quarters.add(k); silentSeen = false; }
}
if (cur) { cur.end = null; bursts.push(cur); }
const starts = bursts.map((b) => b.start * WIN), intervals = starts.slice(1).map((s, i) => s - starts[i]);
const done = bursts.filter((b) => b.end !== null), burstLen = done.map((b) => (b.end - b.start) * WIN);
const silences = []; for (let i = 0; i + 1 < bursts.length; i++) if (bursts[i].end !== null) silences.push((bursts[i + 1].start - bursts[i].end) * WIN);
const corr = (i, j) => { const a = qwins.map((q) => q[i]), b = qwins.map((q) => q[j]), ma = mean(a), mb = mean(b); let num = 0, da = 0, db = 0; for (let k = 0; k < a.length; k++) { num += (a[k] - ma) * (b[k] - mb); da += (a[k] - ma) ** 2; db += (b[k] - mb) ** 2; } return da && db ? num / Math.sqrt(da * db) : 0; };
const cors = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) cors.push(corr(i, j));
const endT = SETTLE + RUN_SWEEPS, sealedTarget = [...target].filter((v) => v < 0.001).length, quietLast = [...lastOn].filter((v) => v < endT - LAST).length;
const allActivity = mean(wins), lastActivity = mean(wins.slice(-LAST / WIN));
say('');
say(`bursts: ${bursts.length} · interval between starts: mean ${intervals.length ? Math.round(mean(intervals)) : '–'} sweeps, spread (CV) ${intervals.length > 1 ? (sd(intervals) / mean(intervals)).toFixed(2) : '–'} · silence mean ${silences.length ? Math.round(mean(silences)) : '–'} · burst length mean ${burstLen.length ? Math.round(mean(burstLen)) : '–'} · peak activity mean ${bursts.length ? mean(bursts.map((b) => b.peak)).toFixed(3) : '–'}`);
say(`intervals: ${intervals.join(' ')}`);
say(`quarters: mean pairwise correlation of window activity ${mean(cors).toFixed(2)} · bursts with all four quarters taking part ${bursts.filter((b) => b.quarters.size === 4).length} of ${bursts.length}`);
say(`activity: whole run ${allActivity.toFixed(4)}, last ${LAST} sweeps ${lastActivity.toFixed(4)} · sealing: cells with target below 0.001 ${sealedTarget} of ${N}; cells never on in the last ${LAST} sweeps ${quietLast} of ${N} · mean target at the end ${mean([...target]).toFixed(4)}`);
fs.writeFileSync(path.join(__dirname, `out-${RUN}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${RUN}.json`), JSON.stringify({ SPEED, DRIFT, bursts: bursts.length, intervals, silences, burstLen, peak: bursts.map((b) => b.peak), quarterCorrelation: mean(cors), allFour: bursts.filter((b) => b.quarters.size === 4).length, activity: { all: allActivity, last: lastActivity }, sealedTarget, quietLast, wins }, null, 0));

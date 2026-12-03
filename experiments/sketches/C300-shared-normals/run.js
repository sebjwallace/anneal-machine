// C300 · Shared normals (backlog B-50). See hypothesis.md (written before this ran).
// C299's plain substrate, no input; each cell's target drifts towards a mix of its own and its neighbourhood's running average.
// One run per command: COND=dead|partial|total W=0|0.5|1 node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const W = require('./lab/wiring.js');
const { GatedSubstrate } = require('./lab/gated.js');

const { N } = W, BLOCKS = W.BLOCK_CELLS[1], M = BLOCKS.length, MS = 16; // 16 × 16 modules
const T = 0.5, R = 4, BETA = 1, TEMP = 0.2, TIRING = { rate: 0.05, recovery: 0.9 };
const AVG = 0.01, BOUND = 10, TARGET = 0.03, SETTLE = 8000, RUN_SWEEPS = 30000, WIN = 50, REPORT = 3000, LAST = 5000, HOOD = 2; // chosen beforehand
const CONDS = { dead: { speed: 0.05, drift: 0.0003 }, partial: { speed: 0.1, drift: 0.0003 }, total: { speed: 0.05, drift: 0.003 } };
const COND = process.env.COND || 'dead', SHARE = Number(process.env.W ?? 0.5);
if (!CONDS[COND] || ![0, 0.5, 1].includes(SHARE)) throw new Error('bad COND or W');
const { speed: SPEED, drift: DRIFT } = CONDS[COND], RUN = `${COND}-w${SHARE}`;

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
const quarterOf = Int32Array.from({ length: N }, (_, c) => W.blockOf(c, 4));
const mxy = BLOCKS.map((cells) => { const [x, y] = W.xy(cells[0]); return [x >> 2, y >> 2]; });
const hood = mxy.map(([mx, my]) => { const l = []; for (let b = 0; b < M; b++) { const [x, y] = mxy[b]; if (Math.abs(x - mx) <= HOOD && Math.abs(y - my) <= HOOD) l.push(b); } return l; });
const planted = (b) => quarterOf[BLOCKS[b][0]] === 0;
const ring = mxy.map(([mx, my], b) => { if (!planted(b)) return 0; let d = 99; for (let o = 0; o < M; o++) if (!planted(o)) d = Math.min(d, Math.max(Math.abs(mxy[o][0] - mx), Math.abs(mxy[o][1] - my))); return d; });

const sub = new GatedSubstrate();
sub.addColumn(sub.addPlace(), N); sub.seal();
for (let c = 0; c < N; c++) sub.addGate(c, BLOCKS[blockOfCell[c]].filter((x) => x !== c));
const random = makeRandom(6200001); // the same in every run
const avg = new Float64Array(N), offset = new Float64Array(N), target = new Float64Array(N).fill(TARGET), lastOn = new Int32Array(N).fill(-1);
const modAvg = new Float64Array(M), hoodAvg = new Float64Array(M);
const opts = { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA }, tiring: TIRING };
function step(drift, t) {
  sub.sweep(random, opts);
  for (let c = 0; c < N; c++) { if (sub.on[c]) lastOn[c] = t; avg[c] += AVG * (sub.on[c] - avg[c]); }
  if (drift) {
    for (let b = 0; b < M; b++) { let a = 0; for (const c of BLOCKS[b]) a += avg[c]; modAvg[b] = a / 16; }
    for (let b = 0; b < M; b++) { let a = 0; for (const o of hood[b]) a += modAvg[o]; hoodAvg[b] = a / hood[b].length; }
    for (let c = 0; c < N; c++) { const aim = (1 - SHARE) * avg[c] + SHARE * hoodAvg[blockOfCell[c]]; target[c] = Math.max(0, Math.min(1, target[c] + drift * (aim - target[c]))); }
  }
  for (let c = 0; c < N; c++) offset[c] = Math.max(-BOUND, Math.min(BOUND, offset[c] + SPEED * (avg[c] - target[c])));
  sub.offset.set(offset);
}

say(`C300 · shared normals · condition ${COND} (offset speed ${SPEED}, drift ${DRIFT}) · share w ${SHARE} (target towards ${1 - SHARE} × own average + ${SHARE} × the 5 × 5 modules' average) · plain substrate, no input · settle ${SETTLE} (fixed set points), then ${RUN_SWEEPS}${COND === 'dead' ? ' · top-left quarter planted dead at the end of the settle (cells off, targets 0)' : ''}`);
const RINGS = 8, ringWin = Array.from({ length: RINGS + 1 }, () => []), wins = [], qwins = [];
let acc = { all: 0, q: [0, 0, 0, 0], r: new Array(RINGS + 1).fill(0) };
const ringCells = new Array(RINGS + 1).fill(0); for (let c = 0; c < N; c++) ringCells[ring[blockOfCell[c]]]++;
for (let t = 1; t <= SETTLE + RUN_SWEEPS; t++) {
  if (t === SETTLE + 1 && COND === 'dead') { for (let c = 0; c < N; c++) if (quarterOf[c] === 0) { sub.set(c, 0); target[c] = 0; avg[c] = 0; } } // the planted dead quarter
  step(t > SETTLE ? DRIFT : 0, t);
  if (t <= SETTLE) continue;
  let n = 0; const q = [0, 0, 0, 0], r = new Array(RINGS + 1).fill(0);
  for (let c = 0; c < N; c++) if (sub.on[c]) { n++; q[quarterOf[c]]++; r[ring[blockOfCell[c]]]++; }
  acc.all += n / N; for (let i = 0; i < 4; i++) acc.q[i] += q[i] / (N / 4); for (let i = 0; i <= RINGS; i++) if (ringCells[i]) acc.r[i] += r[i] / ringCells[i];
  const k = t - SETTLE;
  if (k % WIN === 0) { wins.push(acc.all / WIN); qwins.push(acc.q.map((v) => v / WIN)); acc.r.forEach((v, i) => ringWin[i].push(v / WIN)); acc = { all: 0, q: [0, 0, 0, 0], r: new Array(RINGS + 1).fill(0) }; }
  if (k % REPORT === 0) {
    const tq = (quarter) => { let a = 0, m = 0; for (let c = 0; c < N; c++) if ((quarterOf[c] === 0) === quarter) { a += target[c]; m++; } return a / m; };
    const last = Math.round(REPORT / WIN), recent = (arr) => mean(arr.slice(-last));
    say(`  ${String(k).padStart(5)}: top-left quarter activity ${recent(qwins.map((x) => x[0])).toFixed(4)} target ${tq(true).toFixed(4)} | rest activity ${mean(qwins.slice(-last).map((x) => (x[1] + x[2] + x[3]) / 3)).toFixed(4)} target ${tq(false).toFixed(4)}${COND === 'dead' ? ` | rings 1–8 activity ${ringWin.slice(1).map((a) => recent(a).toFixed(3)).join(' ')}` : ''}`);
  }
}
const endT = SETTLE + RUN_SWEEPS;
const sealed = (pred) => { let n = 0, m = 0; for (let c = 0; c < N; c++) if (pred(c)) { m++; if (target[c] < 0.001 && lastOn[c] < endT - LAST) n++; } return [n, m]; };
const [sAll] = sealed(() => true), [sQ, mQ] = sealed((c) => quarterOf[c] === 0), [sR, mR] = sealed((c) => quarterOf[c] !== 0);
const corr = (i, j) => { const a = qwins.map((q) => q[i]), b = qwins.map((q) => q[j]), ma = mean(a), mb = mean(b); let num = 0, da = 0, db = 0; for (let k = 0; k < a.length; k++) { num += (a[k] - ma) * (b[k] - mb); da += (a[k] - ma) ** 2; db += (b[k] - mb) ** 2; } return da && db ? num / Math.sqrt(da * db) : 0; };
const cors = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) cors.push(corr(i, j));
const firstAlive = ringWin.map((a) => { const i = a.findIndex((v) => v > 0.01); return i < 0 ? null : (i + 1) * WIN; });
say('');
say(`sealed at the end (target below 0.001, never on in the last ${LAST}): ${sAll} of ${N} · top-left quarter ${sQ} of ${mQ} · rest ${sR} of ${mR}`);
say(`activity: whole run ${mean(wins).toFixed(4)}, last ${LAST} ${mean(wins.slice(-LAST / WIN)).toFixed(4)} · quarters' mean pairwise correlation ${mean(cors).toFixed(2)}`);
if (COND === 'dead') say(`planted quarter, rings 1 (border) to 8 (corner): first window above 0.01 at ${firstAlive.slice(1).map((v) => (v === null ? 'never' : v)).join(', ')} sweeps`);
fs.writeFileSync(path.join(__dirname, `out-${RUN}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-${RUN}.json`), JSON.stringify({ COND, SHARE, SPEED, DRIFT, sealed: { all: sAll, quarter: sQ, rest: sR }, correlation: mean(cors), firstAlive, wins }, null, 0));

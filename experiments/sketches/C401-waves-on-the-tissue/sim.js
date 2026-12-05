// C401 · Part 2: a random start fires a cell and its neighbours together (a patch). Waves on the tissue: excitable cells passing pulses to touching neighbours on a settled tissue. See hypothesis.md.
// node sim.js <tissue 1|2> <θ> <seed> → out/s<tissue>-t<θ>-r<seed>.json; one summary line on stdout
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const [tissue, THETA, seed] = process.argv.slice(2, 5).map(Number);
const rng = makeRandom(40100001 + tissue * 1000 + THETA * 100 + seed);
const STEPS = 4000, STOP = 2000, REST = 8, P_RANDOM = 2e-5, REACH_WINDOW = 80;
const cells = JSON.parse(fs.readFileSync(path.join(__dirname, `tissue/s${tissue}.json`))).cells, N = cells.length;
// neighbours: closer than 1.5 × mean nearest spacing
const d = (i, j) => Math.hypot(cells[i].x - cells[j].x, cells[i].y - cells[j].y);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, d(i, j)); sp += m; } sp /= N;
const nb = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (d(i, j) < 1.5 * sp) { nb[i].push(j); nb[j].push(i); }
// pieces of the contact graph
const piece = new Int32Array(N).fill(-1); let pieces = 0;
for (let i = 0; i < N; i++) { if (piece[i] >= 0) continue; const q = [i]; piece[i] = pieces; while (q.length) { const a = q.pop(); for (const b of nb[a]) if (piece[b] < 0) { piece[b] = pieces; q.push(b); } } pieces++; }
// state: 0 resting, 1 firing, 2..REST+1 resting-after-firing; wave label carried from a firing neighbour (lowest label), new label for a random start
let state = new Uint8Array(N), label = new Int32Array(N).fill(-1);
const fires = new Uint32Array(N), waves = [], events = [];
let lastActive = -1; const starts = [];
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  const next = new Uint8Array(N), nextLabel = new Int32Array(N).fill(-1);
  for (let i = 0; i < N; i++) {
    if (state[i] === 1) { next[i] = 2; continue; }
    if (state[i] > 1) { next[i] = state[i] < REST + 1 ? state[i] + 1 : 0; continue; }
    let k = 0, lab = Infinity; for (const j of nb[i]) if (state[j] === 1) { k++; lab = Math.min(lab, label[j]); }
    if (k >= THETA) { next[i] = 1; nextLabel[i] = lab; }
    else if (t < STOP && rng.next() < P_RANDOM) { starts.push(i); }
  }
  for (const i of starts) { const w = waves.length, patch = [i, ...nb[i]].filter((j) => next[j] === 0); waves.push({ t, cell: i, cells: new Set(patch) }); for (const j of patch) { next[j] = 1; nextLabel[j] = w; } }
  starts.length = 0;
  state = next; label = nextLabel;
  let active = 0;
  for (let i = 0; i < N; i++) if (state[i] === 1) { active++; events.push([t, i]); if (t < STOP) fires[i]++; const w = waves[label[i]]; if (w && t - w.t <= REACH_WINDOW) w.cells.add(i); }
  if (active) lastActive = t;
}
// readings
const mean = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length), med = (a) => { const b = [...a].sort((p, q) => p - q); return b.length ? b[Math.floor(b.length / 2)] : null; };
const mainPiece = [...Array(pieces).keys()].sort((a, b) => piece.filter((v) => v === b).length - piece.filter((v) => v === a).length)[0], inMain = (i) => piece[i] === mainPiece;
const rateAll = mean([...fires]) * 1000 / STOP, rateMain = mean([...fires].filter((_, i) => inMain(i))) * 1000 / STOP;
const groupBy = (key) => { const g = {}; cells.forEach((c, i) => { const k = key(c); (g[k] = g[k] || []).push(i); }); return Object.fromEntries(Object.entries(g).map(([k, is]) => [k, { cells: is.length, rate: +(mean(is.map((i) => fires[i])) * 1000 / STOP).toFixed(3), relRate: +(mean(is.map((i) => fires[i])) * 1000 / STOP / rateAll).toFixed(2), relRateMain: +(mean(is.filter(inMain).map((i) => fires[i])) * 1000 / STOP / rateMain).toFixed(2), inMain: is.filter(inMain).length, contacts: +mean(is.map((i) => nb[i].length)).toFixed(2) }])); };
const launched = waves.filter((w) => w.cells.size > 1 + nb[w.cell].length), reach = launched.map((w) => w.cells.size / N);
const res = { tissue, theta: THETA, seed, N, spacing: +sp.toFixed(5), pieces, pieceSizes: [...Array(pieces).keys()].map((p) => piece.filter((v) => v === p).length).sort((a, b) => b - a).slice(0, 5),
  meanContacts: +mean(nb.map((n) => n.length)).toFixed(2), rate: +rateAll.toFixed(3), rateMain: +rateMain.toFixed(3), byRegion: groupBy((c) => `region ${c.region}`), byRole: groupBy((c) => c.role),
  starts: waves.length, launched: launched.length, medianReach: launched.length ? +med(reach).toFixed(3) : null, reachShareOver90: +(reach.filter((r) => r >= 0.9).length / Math.max(1, reach.length)).toFixed(3),
  lastActive, sustainedAfterStop: Math.max(0, lastActive - STOP + 1), lastCells: events.filter(([t]) => t >= Math.max(STOP, lastActive - 200)).map(([, i]) => i).filter((v, k, a) => a.indexOf(v) === k).slice(0, 400), fires: [...fires] };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', `s${tissue}-t${THETA}-r${seed}.json`), JSON.stringify(res));
fs.writeFileSync(path.join(__dirname, 'out', `events-s${tissue}-t${THETA}-r${seed}.json`), JSON.stringify(events));
const rr = (g) => Object.entries(g).map(([k, v]) => `${k} ${v.relRate}/${v.relRateMain}`).join(', ');
console.log(`s${tissue} θ${THETA} r${seed} · pieces ${pieces} (${res.pieceSizes}) · contacts ${res.meanContacts} · rate ${res.rate}/cell/1000 · starts ${waves.length} launched ${launched.length} · median reach ${res.medianReach} (≥90%: ${res.reachShareOver90}) · after stop ${res.sustainedAfterStop} steps · regions: ${rr(res.byRegion)} · roles: ${rr(res.byRole)}`);

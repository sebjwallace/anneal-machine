// C405 · Natural sources: modules' centres or ring compartments fire on their own beats; waves are shared (cancel) or per-source channels (pass through). See hypothesis.md.
// node sim.js <modules|rings> <shared|channels> → out/<sources>-<mode>.json (+ events for video)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const SRC = process.argv[2], MODE = process.argv[3], rng = makeRandom(40500001 + (SRC === 'rings' ? 100 : 0));
const STEPS = 3000, REST = 8, TOUCH = 1.5, LAST = 500;
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'tissue/s2.json'))).cells, N = C.length;
const d = (i, j) => Math.hypot(C[i].x - C[j].x, C[i].y - C[j].y);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, d(i, j)); sp += m; } sp /= N;
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (d(i, j) < TOUCH * sp) { nb[i].push(j); nb[j].push(i); }
const piece = new Int32Array(N).fill(-1); let pc = 0; for (let i = 0; i < N; i++) { if (piece[i] >= 0) continue; const q = [i]; piece[i] = pc; while (q.length) { const a = q.pop(); for (const b of nb[a]) if (piece[b] < 0) { piece[b] = pc; q.push(b); } } pc++; }
const sizes = new Array(pc).fill(0); for (const p of piece) sizes[p]++; const main = sizes.indexOf(Math.max(...sizes)), inMain = (i) => piece[i] === main, nMain = sizes[main];
// sources: module centres (units 24 to 30, role centre) or ring compartments (units 0 to 23)
const units = [...new Set(C.map((c) => c.unit))].filter((u) => (SRC === 'modules' ? u >= 24 : u >= 0 && u < 24)).sort((a, b) => a - b);
const sources = units.map((u) => ({ unit: u, cells: [...Array(N).keys()].filter((i) => C[i].unit === u && (SRC === 'modules' ? C[i].role === 'centre' : true)), period: 60 + Math.floor(rng.next() * 61), phase: 0 }));
for (const s of sources) s.phase = Math.floor(rng.next() * s.period);
const S = sources.length;
// state: shared → one state per cell; channels → one state per cell per source
const K = MODE === 'shared' ? 1 : S, state = Array.from({ length: K }, () => new Uint8Array(N)), label = new Int16Array(N).fill(-1);
const firedBy = Array.from({ length: N }, () => new Uint32Array(S)), firstArrival = Array.from({ length: S }, () => new Int32Array(N).fill(-1)), events = [];
const lastBeat = new Int32Array(S).fill(-1);
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  for (let k = 0; k < K; k++) {
    const st = state[k], next = new Uint8Array(N), nextLabel = MODE === 'shared' ? new Int16Array(N).fill(-1) : null;
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; }
      let fired = false; const votes = MODE === 'shared' ? new Map() : null;
      for (const j of nb[i]) if (st[j] === 1) { fired = true; if (votes) votes.set(label[j], (votes.get(label[j]) || 0) + 1); }
      if (fired) { next[i] = 1; if (votes) { let b = -1, bv = -1; for (const [l, v] of votes) if (v > bv || (v === bv && l < b)) { b = l; bv = v; } nextLabel[i] = b; } } }
    // beats: source s fires its cells (in its own channel, or in the shared state)
    for (let s = 0; s < S; s++) { if ((t - sources[s].phase) % sources[s].period !== 0 || t < sources[s].phase) continue; if (MODE === 'channels' && s !== k) continue; if (k === 0 || MODE === 'channels') lastBeat[s] = t;
      for (const i of sources[s].cells) if (next[i] === 0) { next[i] = 1; if (nextLabel) nextLabel[i] = s; } }
    state[k] = next; if (nextLabel) label.set(nextLabel);
    for (let i = 0; i < N; i++) if (next[i] === 1) { const s = MODE === 'shared' ? nextLabel[i] : k; if (s < 0) continue; if (t >= STEPS - LAST) firedBy[i][s]++; if (firstArrival[s][i] < 0) firstArrival[s][i] = t - Math.max(0, sources[s].phase); events.push([t, i, s]); }
  }
}
// readings
const territory = new Array(S).fill(0); for (let i = 0; i < N; i++) { if (!inMain(i)) continue; let b = -1, bv = 0; for (let s = 0; s < S; s++) if (firedBy[i][s] > bv) { bv = firedBy[i][s]; b = s; } if (b >= 0) territory[b]++; }
const fastest = sources.reduce((b, s, k) => (s.period < sources[b].period ? k : b), 0);
const reach = sources.map((_, s) => +(firstArrival[s].filter((v, i) => v >= 0 && inMain(i)).length / nMain).toFixed(3));
let located = null;
if (MODE === 'channels') { const M = [...Array(N).keys()].filter((i) => inMain(i) && sources.every((_, s) => firstArrival[s][i] >= 0)); let ok = 0;
  for (const i of M) { let best = -1, bd = Infinity; for (const j of M) { if (j === i) continue; let q = 0; for (let s = 0; s < S; s++) q += (firstArrival[s][i] - firstArrival[s][j]) ** 2; if (q < bd) { bd = q; best = j; } } if (best >= 0 && d(i, best) < 2 * sp) ok++; }
  located = +(ok / M.length).toFixed(3); }
const res = { sources: SRC, mode: MODE, S, nMain, periods: sources.map((s) => s.period), units: sources.map((s) => s.unit), sourceSizes: sources.map((s) => s.cells.length), territory: territory.map((v) => +(v / nMain).toFixed(3)), fastest, fastestShare: +(territory[fastest] / nMain).toFixed(3), reach, located };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', `${SRC}-${MODE}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `events-${SRC}-${MODE}.json`), JSON.stringify(events));
console.log(`${SRC} ${MODE} · sources ${S} · periods ${res.periods.join(',')} · territory ${res.territory.join(',')} · fastest #${fastest} (period ${sources[fastest].period}) holds ${res.fastestShare} · reach min ${Math.min(...reach)} · located ${located}`);

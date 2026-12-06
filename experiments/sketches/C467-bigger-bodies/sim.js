// C467 · Bigger bodies (C466's rule unchanged; a disc of 700 and a strip 12 cells wide). C466 · Pulses change type: one class to start; C463's charge (gain, drain through touching cells, fire, rest, kick). Each cell keeps a slow tally of the kicks it receives
// (an average over gene.types.memory steps); a type-0 cell whose tally rises above `up` becomes type 1, a type-1 cell whose tally falls below `down` goes back to type 0.
// The type decides the cell's forces (the gene's pair table, read by the engine from the kind array each step) and how strongly it relays a wave (its kick).
// node sim.js <gene> <disc|strip> <seed>   (env TYPES=off: no type changes, to measure exposure; PACELOG=on: log where cells fire on their own)
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const GENE = process.argv[2], SHAPE = process.argv[3], SEED = Number(process.argv[4] || 1), ARM = `${GENE}-${SHAPE}`;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${GENE}.json`))), C = gene.charge, TY = gene.types, SETTLE = 300, RUN = gene.run || 12000, TYPES = process.env.TYPES !== 'off', PACELOG = process.env.PACELOG === 'on', paceLog = [];
const ROWS_S = 12, COLS_S = 50, N = SHAPE === 'strip' ? ROWS_S * COLS_S : 700; gene.count = N; gene.steps = SETTLE + RUN;
const jr = makeRandom(46700001 + SEED * 1000);
const v = new Float64Array(N), rest = new Uint16Array(N), tally = new Float64Array(N), changes = new Uint32Array(N);
let kind = null, nb = [], t = 0; const frames = [], track = []; let win = { firings: 0, flipsUp: 0, flipsDown: 0, selfFirers: new Set() }; const kicked = new Uint16Array(N).fill(999);
const init = (x, y, k) => { const s = 0.037; let pts = [];
  if (SHAPE === 'strip') { for (let r = 0; r < ROWS_S; r++) for (let c = 0; c < COLS_S; c++) pts.push([(c + (r % 2) * 0.5 - (COLS_S - 1) / 2) * s, (r - (ROWS_S - 1) / 2) * s * 0.866]); }
  else { for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N); }
  for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (jr.next() - 0.5) * 0.004; y[i] = pts[i][1] + (jr.next() - 0.5) * 0.004; k[i] = 0; }
  kind = k; }; // the engine's own kind array: changing it changes the cell's forces from the next step
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
const measures = (x, y) => { let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } mx /= N; my /= N; let s2 = 0, sxx = 0, syy = 0; const r = [0, 0], n = [0, 0]; for (let i = 0; i < N; i++) { const d = Math.hypot(x[i] - mx, y[i] - my); s2 += d * d; sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; r[kind[i]] += d; n[kind[i]]++; }
  const seen = new Uint8Array(N), patches = []; for (let i = 0; i < N; i++) { if (seen[i] || kind[i] !== 1) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b] && kind[b] === 1) { seen[b] = 1; q.push(b); } } patches.push(c); }
  const seen2 = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen2[i]) continue; let c = 0; const q = [i]; seen2[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen2[b]) { seen2[b] = 1; q.push(b); } } if (c >= 10) pieces++; }
  const tl = [...tally].sort((a, b) => a - b);
  return { type1: n[1], type1Patches: patches.filter((c) => c >= 3).sort((a, b) => b - a).slice(0, 6), type1OutOverType0: n[1] && n[0] ? +((r[1] / n[1]) / (r[0] / n[0])).toFixed(2) : null, size: +Math.sqrt(s2 / N).toFixed(3), wOverH: +Math.sqrt(sxx / syy).toFixed(2), pieces,
    tally: { p10: +tl[Math.floor(N * 0.1)].toFixed(2), median: +tl[Math.floor(N * 0.5)].toFixed(2), p90: +tl[Math.floor(N * 0.9)].toFixed(2) } }; };
const external = (x, y) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [], hit = new Uint8Array(N); // hit: how many touching cells fired this step
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gain - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; win.firings++; if (kicked[i] > 5) { win.selfFirers.add(i); if (PACELOG) paceLog.push([k, i, nb[i].length, kind[i], +Math.hypot(x[i], y[i]).toFixed(3)]); } }
    for (const i of fire) for (const j of nb[i]) { hit[j]++; if (rest[j] === 0) { v[j] += TY.kick[kind[i]]; kicked[j] = 0; } }
    // the slow tally: an average of kicks received per step over about `memory` steps, scaled to kicks per 1,000 steps
    for (let i = 0; i < N; i++) tally[i] += (hit[i] * 1000 - tally[i]) / TY.memory;
    if (TYPES && k > TY.memory) for (let i = 0; i < N; i++) { if (kind[i] === 0 && tally[i] > TY.up) { kind[i] = 1; changes[i]++; win.flipsUp++; } else if (kind[i] === 1 && tally[i] < TY.down) { kind[i] = 0; changes[i]++; win.flipsDown++; } }
    if (k % 500 === 499) { track.push({ step: k + 1, firings: win.firings, selfFirers: win.selfFirers.size, flipsUp: win.flipsUp, flipsDown: win.flipsDown, ...measures(x, y) }); win = { firings: 0, flipsUp: 0, flipsDown: 0, selfFirers: new Set() }; }
    if (k % 20 === 0) frames.push([k, Array.from(x, (vx, i) => [Math.round(vx * 1e4), Math.round(y[i] * 1e4), kind[i], Math.round(Math.min(1, v[i]) * 100), Math.round(tally[i])])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(46700501 + SEED * 1000), { external, noSettle: true, init });
const res = { arm: ARM, seed: SEED, types: TYPES, track, changes: Array.from(changes), finalKind: Array.from(kind), tally: Array.from(tally, (q) => +q.toFixed(2)) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}${TYPES ? '' : '-notypes'}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}${TYPES ? '' : '-notypes'}.json`), JSON.stringify(frames));
if (PACELOG) fs.writeFileSync(path.join(__dirname, 'out', `pacemakers-${ARM}-s${SEED}.json`), JSON.stringify(paceLog)); // [step, cell, touching cells, type, distance from the origin]
console.log(`${ARM} s${SEED}${TYPES ? '' : ' (no type changes)'} · cells that ever changed type ${[...changes].filter((c) => c > 0).length} · changes in all ${changes.reduce((a, b) => a + b, 0)}`);
for (const i of [0, 3, 7, 11, 15, 19, 23]) { const T = track[i]; if (!T) continue; console.log(`   to step ${T.step}: firings ${T.firings}, pacemakers ${T.selfFirers}, flips up ${T.flipsUp} down ${T.flipsDown}, type 1 ${T.type1} (patches ${T.type1Patches.join(' ')}), type 1 out/type 0 ${T.type1OutOverType0}, size ${T.size}, w/h ${T.wOverH}, pieces ${T.pieces}, tally p10/median/p90 ${T.tally.p10}/${T.tally.median}/${T.tally.p90}`); }

// C419 · Settling: C417 plus cells that stop reacting (state fixed) after hearing a set number of waves (SETTLE_MODE all: 60; some: 30 to 300 each). From C417:
// C417 · Segments from pulses: a catalogue gene (one kind, type-blind cohesion, a blend push between cells of different state) expressed by the engine; the signal layer
// Part 2: world radius 2.0 (WORLD env; Part 1: 1.05).
// sets each cell's state from the timing of the waves through it. See hypothesis.md. node sim.js <target|spiral> <seed> <all|some> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], MODE = process.argv[4] || 'all', seed = Number(process.argv[3]), SETTLE = 300, PULSE_STEPS = 6000;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/segments-from-pulses.json')));
const N = gene.count, sg = gene.signal, SP = sg.stateFromPhase, rng = makeRandom(41700001 + seed * 1000), lrng = makeRandom(41700501 + seed * 1000);
let t = 0, nb = [], st = new Uint8Array(N), pacers = [], period = SP.pacePeriod;
const heard = new Uint16Array(N), settleAt = Uint16Array.from({ length: N }, () => (MODE === 'all' ? 60 : 30 + Math.floor(lrng.next() * 271))), settled = new Uint8Array(N);
const lastFire = new Float64Array(N).fill(-1), interval = new Float64Array(N).fill(0), target = new Float64Array(N).fill(1), frames = [], randomState = Float64Array.from({ length: N }, () => (lrng.next() < 0.5 ? 1 : 0));
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const external = (x, y, fx, fy, u) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k < 0) { u.fill(1); t++; return; } // before pulses: one group
  if (k === 0) { const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N; pacers = [...Array(N).keys()].filter((i) => Math.hypot(x[i] - mx, y[i] - my) < 2 * sg.touch); }
  const next = new Uint8Array(N);
  for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[0] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
  if (ARM === 'spiral' && k === 0) { const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N, w = 2 * sg.touch; for (let i = 0; i < N; i++) if (y[i] < my) { if (x[i] >= mx && x[i] < mx + w) next[i] = 1; else if (x[i] >= mx - 2 * w && x[i] < mx) next[i] = 2; } }
  if (ARM !== 'spiral' && k % SP.pacePeriod === 0) for (const i of pacers) if (next[i] === 0) next[i] = 1;
  for (let i = 0; i < N; i++) if (next[i] === 1) { if (lastFire[i] >= 0) interval[i] = k - lastFire[i]; lastFire[i] = k; }
  if (ARM === 'spiral' && k % 50 === 0) { const iv = [...interval].filter((v) => v > 0).sort((a, b) => a - b); if (iv.length > N / 4) period = iv[Math.floor(iv.length / 2)]; }
  for (let i = 0; i < N; i++) { if (settled[i]) continue; if (next[i] === 1) { const ph = ((k % period) + period) % period / period; target[i] = ph < 0.5 ? 1 : 0; if (++heard[i] >= settleAt[i]) settled[i] = 1; } }
  for (let i = 0; i < N; i++) if (!settled[i]) u[i] += SP.rate * (target[i] - u[i]); // a settled cell's state stays where it is
  st = next;
  if (k % 10 === 0) frames.push([k, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, +u[i].toFixed(2)])]);
  t++;
};
gene.steps = SETTLE + PULSE_STEPS;
const START_R = 1.05, init = (x, y, kind, r) => { for (let i = 0; i < x.length; i++) { const a = 2 * Math.PI * r.next(), q = START_R * Math.sqrt(r.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } }; // Part 2: start in the original disc inside the larger world
const out = express(gene, { kind: 'disc', radius: Number(process.env.WORLD || 2.0) }, rng, { external, noSettle: true, init });
rebuild(out.x, out.y);
const hi = (i) => out.u[i] >= 0.5; let same = 0, cnt = 0; for (let i = 0; i < N; i++) if (nb[i].length) { same += nb[i].filter((j) => hi(j) === hi(i)).length / nb[i].length; cnt++; }
const seen = new Uint8Array(N), pieces = []; for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } pieces.push(n); }
const res = { arm: ARM + ' · ' + MODE + ' settle', settledShare: +(settled.reduce((a, b) => a + b, 0) / N).toFixed(3), seed, period, grouping: +(same / cnt).toFixed(3), pieces: pieces.filter((n) => n >= 5).length, largest: Math.max(...pieces), stateHigh: +([...out.u].filter((v) => v >= 0.5).length / N).toFixed(3), pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4), +out.u[i].toFixed(2)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-${MODE}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-${MODE}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} ${MODE}-settle s${seed} · settled ${res.settledShare} · period ${period} · grouping ${res.grouping} · pieces ${res.pieces} (largest ${res.largest}) · share in state 1 ${res.stateHigh}`);

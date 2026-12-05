// C420 · Local pacemakers: C417's random-state tissue (sorts and splits) expressed by the engine; pulses on one shared channel started only by cells whose inner timer
// runs out (escape); attending cells crawl towards where each wave came from. See hypothesis.md. node sim.js <all|none|half> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 300, PULSE_STEPS = 6000, REST = 8, CRAWL = 0.1, CRAWL_FOR = 6;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/segments-from-pulses.json')));
const N = gene.count, TOUCH = gene.signal.touch, rng = makeRandom(42000001 + seed * 1000), lrng = makeRandom(42000501 + seed * 1000);
const state = Float64Array.from({ length: N }, () => (lrng.next() < 0.5 ? 1 : 0)), timer = Uint16Array.from({ length: N }, () => 80 + Math.floor(lrng.next() * 41));
const attends = Uint8Array.from({ length: N }, () => (ARM === 'all' ? 1 : ARM === 'none' ? 0 : lrng.next() < 0.5 ? 1 : 0));
const since = new Uint16Array(N).fill(0); let st = new Uint8Array(N), nb = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N);
const selfFired = new Uint32Array(N), frames = [], track = []; let windowSelf = new Set();
const rebuild = (x, y) => { const R = TOUCH, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const piecesOf = () => { const id = new Int32Array(N).fill(-1), sizes = []; for (let i = 0; i < N; i++) { if (id[i] >= 0) continue; const q = [i]; id[i] = sizes.length; let n = 0; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (id[b] < 0) { id[b] = sizes.length; q.push(b); } } sizes.push(n); } return { id, sizes }; };
const external = (x, y, fx, fy, u) => {
  for (let i = 0; i < N; i++) u[i] = state[i]; // fixed random states (they drive the blend push)
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) { if (next[i] === 0 && st[i] === 0 && since[i] >= timer[i]) { next[i] = 1; selfFired[i]++; windowSelf.add(i); } } // escape: the inner timer ran out
    for (let i = 0; i < N; i++) { if (next[i] === 1) { since[i] = 0; if (attends[i]) { let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = vx / m; cy[i] = vy / m; cl[i] = CRAWL_FOR; } } } else since[i] = Math.min(65000, since[i] + 1); }
    st = next;
    if (k % 500 === 499) { const { id, sizes } = piecesOf(), big = sizes.map((n, p) => [n, p]).filter(([n]) => n >= 20).map(([, p]) => p), withPace = new Set([...windowSelf].map((i) => id[i]));
      track.push({ step: k + 1, pieces5: sizes.filter((n) => n >= 5).length, pieces20: big.length, pacemakers: windowSelf.size, pieces20WithPacemaker: big.filter((p) => withPace.has(p)).length }); windowSelf = new Set(); }
    if (k % 10 === 0) frames.push([k, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, state[i]])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += CRAWL * cx[i]; fy[i] += CRAWL * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + PULSE_STEPS;
const init = (x, y, kind, r) => { for (let i = 0; i < x.length; i++) { const a = 2 * Math.PI * r.next(), q = 1.05 * Math.sqrt(r.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } };
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const last = track[track.length - 1], first = track[0];
const res = { arm: ARM, seed, track, pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4), state[i], attends[i], selfFired[i] > 0 ? 1 : 0]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · first 500 steps: ${first.pacemakers} pacemakers, ${first.pieces20} pieces ≥20 · end: ${last.pieces20} pieces ≥20 (${last.pieces5} ≥5), ${last.pieces20WithPacemaker} with their own pacemaker, ${last.pacemakers} pacemaker cells · track ${track.map((q) => q.pieces20 + '/' + q.pieces20WithPacemaker).join(' ')}`);

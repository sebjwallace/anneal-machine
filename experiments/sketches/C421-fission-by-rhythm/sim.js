// C421 · Fission by rhythm: one-kind engine tissue that grows (birth with room after 3 waves; parking through the hook, C418); pulses only from escape timers (C420);
// attending cells crawl towards each wave's source. See hypothesis.md. node sim.js <short-attend|short-ignore|long-attend> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SIDE = 8, CX = 2, CY = 2, N0 = 200, SETTLE = 200, STEPS = 6000, REST = 8, CRAWL = 0.1, CRAWL_FOR = 6, BIRTH_AFTER = 3, ROOM = 5;
const [P0, P1] = ARM.startsWith('short') ? [30, 40] : [200, 250], ATTEND = ARM.endsWith('attend');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/birth-and-death.json')));
const N = gene.count, TOUCH = gene.signal.touch, RS = gene.personal.radius, rng = makeRandom(42100001 + seed * 1000), lrng = makeRandom(42100501 + seed * 1000 + ['short-attend', 'short-ignore', 'long-attend'].indexOf(ARM) * 10);
const parkX = (i) => 4.5 + (i % 41) * 0.08, parkY = (i) => 0.2 + Math.floor(i / 41) * 0.08;
const alive = new Uint8Array(N), period = Uint16Array.from({ length: N }, () => P0 + Math.floor(lrng.next() * (P1 - P0 + 1))), since = Uint16Array.from({ length: N }, () => Math.floor(lrng.next() * P0)), waves = new Uint16Array(N);
let st = new Uint8Array(N), nb = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), track = [], frames = []; let windowSelf = new Set();
const init = (x, y) => { for (let i = 0; i < N; i++) { if (i < N0) { const a = 2 * Math.PI * lrng.next(), q = 0.27 * Math.sqrt(lrng.next()); x[i] = CX + q * Math.cos(a); y[i] = CY + q * Math.sin(a); alive[i] = 1; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { const R = TOUCH, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) if (alive[i]) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { if (!alive[i]) continue; const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const pieces = () => { const id = new Int32Array(N).fill(-1), sizes = []; for (let i = 0; i < N; i++) { if (!alive[i] || id[i] >= 0) continue; const q = [i]; id[i] = sizes.length; let n = 0; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (id[b] < 0) { id[b] = sizes.length; q.push(b); } } sizes.push(n); } return { id, sizes }; };
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  for (let i = 0; i < N; i++) if (!alive[i]) { x[i] = parkX(i); y[i] = parkY(i); fx[i] = 0; fy[i] = 0; }
  const k = t - SETTLE;
  if (k >= 0) { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) if (alive[i] && next[i] === 0 && st[i] === 0 && since[i] >= period[i]) { next[i] = 1; windowSelf.add(i); }
    const free = []; for (let i = N - 1; i >= 0; i--) if (!alive[i]) free.push(i);
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; if (next[i] !== 1) { since[i] = Math.min(65000, since[i] + 1); continue; } since[i] = 0;
      if (ATTEND) { let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = vx / m; cy[i] = vy / m; cl[i] = CRAWL_FOR; } }
      if (++waves[i] >= BIRTH_AFTER && nb[i].length < ROOM && free.length) { waves[i] = 0; const j = free.pop(), a = 2 * Math.PI * lrng.next(); x[j] = x[i] + 0.5 * RS * Math.cos(a); y[j] = y[i] + 0.5 * RS * Math.sin(a); alive[j] = 1; waves[j] = 0; since[j] = 0; next[j] = 2; } }
    st = next;
    if (k % 500 === 499) { rebuild(x, y); const { id, sizes } = pieces(), big = new Set(sizes.map((n, p) => [n, p]).filter(([n]) => n >= 20).map(([, p]) => p)); const byPiece = new Map(); for (const i of windowSelf) { if (!big.has(id[i])) continue; if (!byPiece.has(id[i])) byPiece.set(id[i], []); byPiece.get(id[i]).push(i); }
      let multi = 0; for (const [, cs] of byPiece) { let far = false; for (let a = 0; a < cs.length && !far; a++) for (let b = a + 1; b < cs.length; b++) if (Math.hypot(x[cs[a]] - x[cs[b]], y[cs[a]] - y[cs[b]]) > 10 * RS) { far = true; break; } if (far) multi++; }
      track.push({ step: k + 1, living: alive.reduce((a, b) => a + b, 0), pieces20: big.size, piecesWithPacemaker: byPiece.size, pacemakers: windowSelf.size, piecesWithFarPacemakers: multi }); windowSelf = new Set(); }
    if (k % 10 === 0) frames.push([k, [...Array(N).keys()].filter((i) => alive[i]).map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0 && alive[i]) { fx[i] += CRAWL * cx[i]; fy[i] += CRAWL * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + STEPS;
const out = express(gene, { kind: 'box', side: SIDE }, rng, { external, noSettle: true, init });
const L = [...Array(N).keys()].filter((i) => alive[i]);
const res = { arm: ARM, seed, track, pos: L.map((i) => [+out.x[i].toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
const e = track[track.length - 1];
console.log(`${ARM} s${seed} · end: living ${e.living} · pieces≥20 ${e.pieces20} (with own pacemaker ${e.piecesWithPacemaker}) · pacemakers ${e.pacemakers} · pieces with far-apart pacemakers ${e.piecesWithFarPacemakers} · track living/pieces/multi ${track.map((q) => q.living + '/' + q.pieces20 + '/' + q.piecesWithFarPacemakers).join(' ')}`);

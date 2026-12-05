// C429 Part 2 · Bonds in a driven tissue: C427's sim (no setting) with the bond genes of Part 1 (engine bonds section). From C427:
// C427 · Setting in motion: C426 with C421's crawl towards each wave's source for fluid cells; a growing one-kind engine tissue (birth with room after 3 waves; parking through the hook, C418/C421); pulses from escape timers;
// a cell sets (u = 1, which switches on the gene's blend bond between set cells) once it has received setAfter waves since birth; set cells stop dividing and stop crawling.
// See hypothesis.md, Part 2. node sim2.js <liquid|elastic|plastic|soft> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), GENE = 'driven-' + ARM, CX = 2, CY = 2, N0 = 200, SETTLE = 200, STEPS = 6000, REST = 8, BIRTH_AFTER = 3, ROOM = 5, P0 = 30, P1 = 40;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${GENE}.json`)));
const SET_AFTER = Infinity, TAG = 'driven-' + ARM;
const N = gene.count, TOUCH = gene.signal.touch, RS = gene.personal.radius, rng = makeRandom(42910001 + seed * 1000), lrng = makeRandom(42910501 + seed * 1000);
const parkX = (i) => 4.5 + (i % 41) * 0.08, parkY = (i) => 0.2 + Math.floor(i / 41) * 0.08;
const alive = new Uint8Array(N), set = new Uint8Array(N), period = Uint16Array.from({ length: N }, () => P0 + Math.floor(lrng.next() * (P1 - P0 + 1))), since = Uint16Array.from({ length: N }, () => Math.floor(lrng.next() * P0)), waves = new Uint16Array(N), life = new Uint16Array(N);
let st = new Uint8Array(N), nb = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), CRAWL = 0.1, CRAWL_FOR = 6; let touch0 = null; const track = [], frames = []; let snap = null;
const init = (x, y) => { for (let i = 0; i < N; i++) { if (i < N0) { const a = 2 * Math.PI * lrng.next(), q = 0.27 * Math.sqrt(lrng.next()); x[i] = CX + q * Math.cos(a); y[i] = CY + q * Math.sin(a); alive[i] = 1; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { const R = TOUCH, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) if (alive[i]) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { if (!alive[i]) continue; const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const pieces = () => { const id = new Int32Array(N).fill(-1), sizes = []; for (let i = 0; i < N; i++) { if (!alive[i] || id[i] >= 0) continue; const q = [i]; id[i] = sizes.length; let n = 0; while (q.length) { const a = q.pop(); n++; for (const b of nb[a]) if (id[b] < 0) { id[b] = sizes.length; q.push(b); } } sizes.push(n); } return sizes.filter((n) => n >= 20).length; };
const external = (x, y, fx, fy, u) => {
  if (t % 5 === 0) rebuild(x, y);
  for (let i = 0; i < N; i++) { u[i] = set[i] ? 1 : 0; if (!alive[i]) { x[i] = parkX(i); y[i] = parkY(i); fx[i] = 0; fy[i] = 0; } }
  const k = t - SETTLE;
  if (k >= 0) { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) if (alive[i] && next[i] === 0 && st[i] === 0 && since[i] >= period[i]) next[i] = 1;
    const free = []; for (let i = N - 1; i >= 0; i--) if (!alive[i]) free.push(i);
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; if (next[i] !== 1) { since[i] = Math.min(65000, since[i] + 1); continue; } since[i] = 0;
      if (++life[i] >= SET_AFTER) { set[i] = 1; cl[i] = 0; }
      if (!set[i]) { let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = vx / m; cy[i] = vy / m; cl[i] = CRAWL_FOR; } }
      if (!set[i] && ++waves[i] >= BIRTH_AFTER && nb[i].length < ROOM && free.length) { waves[i] = 0; const j = free.pop(), a = 2 * Math.PI * lrng.next(); x[j] = x[i] + 0.5 * RS * Math.cos(a); y[j] = y[i] + 0.5 * RS * Math.sin(a); alive[j] = 1; waves[j] = 0; life[j] = 0; since[j] = 0; next[j] = 2; } }
    st = next;
    if (k % 500 === 499) { rebuild(x, y); let ms = 0, ns = 0, mf = 0, nf = 0;
      if (snap) for (let i = 0; i < N; i++) if (alive[i] && snap.alive[i]) { const d = Math.hypot(x[i] - snap.x[i], y[i] - snap.y[i]); if (set[i] && snap.set[i]) { ms += d; ns++; } else if (!set[i] && !snap.set[i]) { mf += d; nf++; } }
      const living = alive.reduce((a, b) => a + b, 0), rim = [...Array(N).keys()].filter((i) => alive[i] && nb[i].length < 4).length;
      const tp = new Set(); for (let i = 0; i < N; i++) if (alive[i]) for (const j of nb[i]) if (j > i) tp.add(i * N + j); let kp = 0, kn = 0; if (snap && snap.tp) for (const key of snap.tp) { kn++; if (tp.has(key)) kp++; }
      track.push({ step: k + 1, neighboursKept: kn ? +(kp / kn).toFixed(3) : null, living, set: set.reduce((a, b) => a + b, 0), moveSet: ns ? +(ms / ns).toFixed(4) : null, moveFluid: nf ? +(mf / nf).toFixed(4) : null, outline: +(rim / Math.sqrt(living)).toFixed(3), pieces: pieces() });
      snap = { tp, x: Float64Array.from(x), y: Float64Array.from(y), alive: Uint8Array.from(alive), set: Uint8Array.from(set) }; }
    if (k % 10 === 0) frames.push([k, [...Array(N).keys()].filter((i) => alive[i]).map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, set[i]])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0 && alive[i] && !set[i]) { fx[i] += CRAWL * cx[i]; fy[i] += CRAWL * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + STEPS;
const out = express(gene, { kind: 'box', side: 8 }, rng, { external, noSettle: true, init });
const L = [...Array(N).keys()].filter((i) => alive[i]), e = track[track.length - 1];
const res = { arm: TAG, seed, track, set: L.map((i) => set[i]), pos: L.map((i) => [+out.x[i].toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${TAG}-s${seed}.json`), JSON.stringify(frames));
console.log(`${TAG} s${seed} · end: living ${e.living} · set ${e.set} · moved in last 500 steps: set ${e.moveSet} fluid ${e.moveFluid} · outline ${e.outline} · pieces ${e.pieces} · neighbours kept per 500 steps ${track.map((q) => q.neighboursKept).join(' ')} · moved ${track.map((q) => q.moveFluid).join(' ')}`);

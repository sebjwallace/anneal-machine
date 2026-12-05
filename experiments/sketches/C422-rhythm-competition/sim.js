// C422 · Rhythm competition: two kinds with identical cohesion, differing only in escape period (fast, slow), start as two touching bodies; pulses only from escape;
// attending cells crawl towards each wave's source. See hypothesis.md. node sim.js <fast-slow|equal|ignore> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 200, STEPS = 5000;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/two-bodies.json')));
if (ARM === 'equal') gene.signal.escape = [[30, 35], [30, 35]];
if (ARM === 'ignore') gene.signal.respond = [[0], [0]];
const N = gene.count, sg = gene.signal, rng = makeRandom(42200001 + seed * 1000), lrng = makeRandom(42200501 + seed * 1000 + ['fast-slow', 'equal', 'ignore'].indexOf(ARM) * 10);
const kind = new Uint8Array(N); for (let i = N / 2; i < N; i++) kind[i] = 1;
const period = Uint16Array.from({ length: N }, (_, i) => sg.escape[kind[i]][0] + Math.floor(lrng.next() * (sg.escape[kind[i]][1] - sg.escape[kind[i]][0] + 1))), since = Uint16Array.from({ length: N }, (_, i) => Math.floor(lrng.next() * period[i]));
let st = new Uint8Array(N), nb = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), track = [], frames = []; let selfByKind = [0, 0];
const init = (x, y) => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * lrng.next(), q = 0.55 * Math.sqrt(lrng.next()); x[i] = (kind[i] ? 0.56 : -0.56) + q * Math.cos(a); y[i] = q * Math.sin(a); } };
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const centre = (x, y, kk) => { let sx = 0, sy = 0, n = 0; for (let i = 0; i < N; i++) if (kind[i] === kk) { sx += x[i]; sy += y[i]; n++; } return [sx / n, sy / n]; };
let d0 = null;
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k === 0) { const a = centre(x, y, 0), b = centre(x, y, 1); d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); }
  if (k >= 0) { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[kind[i]] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) if (next[i] === 0 && st[i] === 0 && since[i] >= period[i]) { next[i] = 1; selfByKind[kind[i]]++; }
    for (let i = 0; i < N; i++) { if (next[i] !== 1) { since[i] = Math.min(65000, since[i] + 1); continue; } since[i] = 0; if (!sg.respond[kind[i]][0]) continue;
      let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = vx / m; cy[i] = vy / m; cl[i] = sg.crawlFor; } }
    st = next;
    if (k % 500 === 499) { const a = centre(x, y, 0), b = centre(x, y, 1); track.push({ step: k + 1, selfFast: selfByKind[0], selfSlow: selfByKind[1], dist: +(Math.hypot(a[0] - b[0], a[1] - b[1]) / d0).toFixed(3) }); selfByKind = [0, 0]; }
    if (k % 10 === 0) frames.push([k, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, kind[i]])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + STEPS;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
rebuild(out.x, out.y); let mix = 0, cnt = 0; for (let i = 0; i < N; i++) if (nb[i].length) { mix += nb[i].filter((j) => kind[j] !== kind[i]).length / nb[i].length; cnt++; }
const last2 = track.slice(-2), fastShare = last2.reduce((a, q) => a + q.selfFast, 0) / Math.max(1, last2.reduce((a, q) => a + q.selfFast + q.selfSlow, 0));
const res = { arm: ARM, seed, track, fastShareLast1000: +fastShare.toFixed(3), distEnd: track[track.length - 1].dist, mixing: +(mix / cnt).toFixed(3), kind: Array.from(kind), pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · own-firing by the fast kind (last 1,000 steps) ${res.fastShareLast1000} · centre distance (start 1) ${res.distEnd} · mixing ${res.mixing} · track ${track.map((q) => q.selfFast + ':' + q.selfSlow + '@' + q.dist).join(' ')}`);

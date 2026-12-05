// C424 Part 2 · Coloured waves: a wave carries its source's kind; a cell relays only waves of kinds in relay[kind]; a cell touching a firing cell of a wave it does not relay
// senses it (crawls along respond[kind][wave kind], away) without firing; a cell firing in its own kind's wave crawls towards its source. See hypothesis.md, Part 2.
// node sim2.js <mixed-coloured|pair-coloured> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 200, STEPS = 5000;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/coloured-waves.json')));
const N = gene.count, sg = gene.signal, RL = sg.relay, RS = sg.respond, rng = makeRandom(42400001 + seed * 1000), lrng = makeRandom(42400501 + seed * 1000 + ['mixed-coloured', 'pair-coloured'].indexOf(ARM) * 10 + 100);
const kind = new Uint8Array(N); for (let i = N / 2; i < N; i++) kind[i] = 1;
const period = Uint16Array.from({ length: N }, (_, i) => sg.escape[kind[i]][0] + Math.floor(lrng.next() * (sg.escape[kind[i]][1] - sg.escape[kind[i]][0] + 1))), since = Uint16Array.from({ length: N }, (_, i) => Math.floor(lrng.next() * period[i]));
let st = new Uint8Array(N), col = new Uint8Array(N), nb = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), track = [], frames = []; let selfByKind = [0, 0];
const init = (x, y) => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * lrng.next();
  if (ARM.startsWith('pair')) { const q = 0.55 * Math.sqrt(lrng.next()); x[i] = (kind[i] ? 0.56 : -0.56) + q * Math.cos(a); y[i] = q * Math.sin(a); }
  else { const q = 0.78 * Math.sqrt(lrng.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } } };
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const centre = (x, y, kk) => { let sx = 0, sy = 0, n = 0; for (let i = 0; i < N; i++) if (kind[i] === kk) { sx += x[i]; sy += y[i]; n++; } return [sx / n, sy / n]; };
const mixing = () => { let m = 0, c = 0; for (let i = 0; i < N; i++) if (nb[i].length) { m += nb[i].filter((j) => kind[j] !== kind[i]).length / nb[i].length; c++; } return +(m / c).toFixed(3); };
const pieces = () => { const id = new Int32Array(N).fill(-1), out = []; for (let i = 0; i < N; i++) { if (id[i] >= 0) continue; const q = [i]; id[i] = out.length; const n = [0, 0]; while (q.length) { const a = q.pop(); n[kind[a]]++; for (const b of nb[a]) if (id[b] < 0) { id[b] = out.length; q.push(b); } } out.push(n); }
  return out.filter((n) => n[0] + n[1] >= 20).map((n) => ({ size: n[0] + n[1], fast: n[0], slow: n[1], purity: +(Math.max(n[0], n[1]) / (n[0] + n[1])).toFixed(3) })).sort((a, b) => b.size - a.size); };
let d0 = null;
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k === 0) { const a = centre(x, y, 0), b = centre(x, y, 1); d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); }
  if (k >= 0) { const next = new Uint8Array(N), ncol = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; ncol[i] = col[i]; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[kind[i]] + 1 ? st[i] + 1 : 0; ncol[i] = col[i]; continue; }
      for (const j of nb[i]) if (st[j] === 1 && RL[kind[i]][col[j]]) { next[i] = 1; ncol[i] = col[j]; break; } }
    for (let i = 0; i < N; i++) if (next[i] === 0 && st[i] === 0 && since[i] >= period[i]) { next[i] = 1; ncol[i] = kind[i]; selfByKind[kind[i]]++; }
    for (let i = 0; i < N; i++) {
      if (next[i] === 1) { since[i] = 0; let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1 && col[j] === ncol[i]) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const r = RS[kind[i]][ncol[i]], m = Math.hypot(vx, vy); if (m > 0 && r) { cx[i] = r * vx / m; cy[i] = r * vy / m; cl[i] = sg.crawlFor; } continue; }
      since[i] = Math.min(65000, since[i] + 1);
      if (st[i] === 0 && cl[i] === 0) { let vx = 0, vy = 0, rr = 0; for (const j of nb[i]) if (st[j] === 1 && !RL[kind[i]][col[j]]) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); rr = RS[kind[i]][col[j]]; if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0 && rr) { cx[i] = rr * vx / m; cy[i] = rr * vy / m; cl[i] = sg.crawlFor; } } }
    st = next; col = ncol;
    if (k % 500 === 499) { rebuild(x, y); const a = centre(x, y, 0), b = centre(x, y, 1), P = pieces(); track.push({ step: k + 1, selfFast: selfByKind[0], selfSlow: selfByKind[1], mixing: mixing(), pieces: P.map((p) => p.fast + 'f/' + p.slow + 's'), dist: +(Math.hypot(a[0] - b[0], a[1] - b[1]) / d0).toFixed(3) }); selfByKind = [0, 0]; }
    if (k % 10 === 0) frames.push([k, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, kind[i]])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + STEPS;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
rebuild(out.x, out.y); const P = pieces(), e = track[track.length - 1];
const res = { arm: ARM, seed, track, pieces: P, mixing: mixing(), dist: e.dist, kind: Array.from(kind), pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · end: mixing ${res.mixing} · pieces ${P.map((p) => p.fast + 'f/' + p.slow + 's').join(' ')} · centre distance ${res.dist} · track ${track.map((q) => q.selfFast + ':' + q.selfSlow + ' m' + q.mixing + ' p' + q.pieces.length + ' d' + q.dist).join(' | ')}`);

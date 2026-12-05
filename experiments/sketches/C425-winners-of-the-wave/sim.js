// C425 · Winners of the wave: a pacemaker at the centre sends waves through a one-kind engine tissue; cells that fire in the same wave compete (each holds back
// those within reach with lower levels); winners switch type, pull or push their neighbours. See hypothesis.md.
// node sim.js <switch-quick|switch-slow|switch-nowave|pull-quick|pull-nowave|push-quick> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 200, STEPS = 2500;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/winners-of-the-wave.json')));
const [ACT, MODE] = ARM.split('-'); gene.signal.winners.act = ACT; if (MODE === 'slow') gene.signal.inhibit.window = 10;
const N = gene.count, sg = gene.signal, W = sg.inhibit.window, REACH = sg.inhibit.reach, rng = makeRandom(42500001 + seed * 1000), lrng = makeRandom(42500501 + seed * 1000);
const level = Float64Array.from({ length: N }, () => lrng.next()), lastFire = new Int32Array(N).fill(-99999), switched = new Uint8Array(N);
let st = new Uint8Array(N), nb = [], far = [], pacers = [], t = 0; const cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), frames = []; let ccx = 0, ccy = 0, wins = 0;
const init = (x, y) => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * lrng.next(), q = 1.0 * Math.sqrt(lrng.next()); x[i] = q * Math.cos(a); y[i] = q * Math.sin(a); } };
const lists = (x, y, R) => { const g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000, L = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { L[i].push(j); L[j].push(i); } } } return L; };
const act = (i, x, y) => { wins++;
  if (ACT === 'switch') { switched[i] = 1; return; }
  const s = ACT === 'pull' ? 1 : -1; for (const j of far[i]) { const dx = x[i] - x[j], dy = y[i] - y[j], d = Math.hypot(dx, dy); if (d > 0) { cx[j] = s * dx / d; cy[j] = s * dy / d; cl[j] = sg.crawlFor; } } };
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) { nb = lists(x, y, sg.touch); far = lists(x, y, REACH); }
  const k = t - SETTLE;
  if (k === 0) { ccx = x.reduce((a, b) => a + b, 0) / N; ccy = y.reduce((a, b) => a + b, 0) / N; pacers = [...Array(N).keys()].filter((i) => Math.hypot(x[i] - ccx, y[i] - ccy) < 2 * sg.touch); }
  if (k >= 0) {
    if (MODE === 'nowave') { if (k % sg.pacemakerPeriod === 0) for (let i = 0; i < N; i++) lastFire[i] = k; }
    else { const next = new Uint8Array(N);
      for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[0] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
      if (k % sg.pacemakerPeriod === 0) for (const i of pacers) if (next[i] === 0) next[i] = 1;
      for (let i = 0; i < N; i++) if (next[i] === 1) lastFire[i] = k; st = next; }
    // the competition: cells that fired W steps ago are judged against those within reach that fired within W steps of them
    for (let i = 0; i < N; i++) { if (lastFire[i] !== k - W) continue; if (ACT === 'switch' && switched[i]) continue; let win = true;
      for (const j of far[i]) { if (ACT === 'switch' && switched[j]) { win = false; break; } if (Math.abs(lastFire[j] - lastFire[i]) <= W && (level[j] > level[i])) { win = false; break; } }
      if (win) act(i, x, y); }
    if (k % 10 === 0) frames.push([k, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : 0, switched[i]])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + STEPS;
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const X = out.x, Y = out.y, S = [...Array(N).keys()].filter((i) => switched[i]);
let spacing = null, align = null;
if (S.length > 2) { const ds = [], tang = []; for (const i of S) { let bd = 1e9, bj = -1; for (const j of S) if (j !== i) { const d = Math.hypot(X[j] - X[i], Y[j] - Y[i]); if (d < bd) { bd = d; bj = j; } } ds.push(bd);
    const rx = X[i] - ccx, ry = Y[i] - ccy, rr = Math.hypot(rx, ry); if (rr > 0.15) { const c = Math.abs(((X[bj] - X[i]) * rx + (Y[bj] - Y[i]) * ry) / (bd * rr)); tang.push(c < 0.5 ? 1 : 0); } }
  const m = ds.reduce((a, b) => a + b, 0) / ds.length; spacing = { mean: +m.toFixed(4), cv: +(Math.sqrt(ds.reduce((a, b) => a + (b - m) ** 2, 0) / ds.length) / m).toFixed(3) }; align = +(tang.reduce((a, b) => a + b, 0) / tang.length).toFixed(3); }
const F = lists(X, Y, REACH), cnt = F.map((l) => l.length), cm = cnt.reduce((a, b) => a + b, 0) / N, clump = +(Math.sqrt(cnt.reduce((a, b) => a + (b - cm) ** 2, 0) / N) / cm).toFixed(3);
const res = { arm: ARM, seed, switchedCount: S.length, wins, spacing, align, clump, centre: [ccx, ccy], switched: Array.from(switched), pos: Array.from(X, (v, i) => [+v.toFixed(4), +Y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · switched ${S.length} · wins ${wins} · spacing ${JSON.stringify(spacing)} · row alignment ${align} · clumping ${clump}`);

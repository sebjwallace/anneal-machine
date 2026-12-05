// C416 · Spiral streams: one-kind type-blind tissue (a catalogue gene) expressed by the engine; pulses on one shared channel through its per-step hook; cells crawl towards
// where each wave came from. A rotating wave is started by a one-off half-line stimulus (Part 2) (or a central pacemaker sends rings). See hypothesis.md.
// node sim.js <spiral-crawl|target-crawl|spiral-still> <seed> → out/<arm>-s<seed>.json, out/frames-<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 300, PULSE_STEPS = 6000, PACE = 25;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/spiral-streams.json')));
if (ARM === 'spiral-still') gene.signal.respond = [[0]];
const N = gene.count, sg = gene.signal, rng = makeRandom(41600001 + seed * 1000);
let t = 0, nb = [], st = new Uint8Array(N), cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), active = 0, steps = 0, s2At = -1, x0 = null, y0 = null, pacers = [];
const frames = [];
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  const u = t - SETTLE;
  if (u === 0) { x0 = Float64Array.from(x); y0 = Float64Array.from(y); const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N; pacers = [...Array(N).keys()].filter((i) => Math.hypot(x[i] - mx, y[i] - my) < 2 * sg.touch); }
  if (u >= 0) { const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[0] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    if (ARM.startsWith('spiral') && u === 0) { const mx = x.reduce((a, b) => a + b, 0) / N, my = y.reduce((a, b) => a + b, 0) / N, w = 2 * sg.touch; s2At = 0;
      // Part 2: a half-line from the bottom edge to the centre fires; the strip just to its left is set resting, so the wave goes right only and its top end is free
      for (let i = 0; i < N; i++) if (y[i] < my) { if (x[i] >= mx && x[i] < mx + w) next[i] = 1; else if (x[i] >= mx - 2 * w && x[i] < mx) next[i] = 2; } }
    else if (u % PACE === 0) for (const i of pacers) if (next[i] === 0) next[i] = 1;
    active = 0; for (let i = 0; i < N; i++) { if (next[i] !== 1) continue; active++; if (!sg.respond[0][0]) continue; let vx = 0, vy = 0;
      for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = vx / m; cy[i] = vy / m; cl[i] = sg.crawlFor; } }
    st = next; if (active) steps++;
    if (u % 10 === 0) frames.push([u, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i] === 1 ? 1 : st[i] > 1 ? 2 : 0])]); }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + PULSE_STEPS;
const out = express(gene, { kind: 'disc', radius: 1.05 }, rng, { external, noSettle: true });
// readings: gathering centre = the densest spot (cells within 3 touches); spiral form: per ring round it, the angle where cells are densest (Fourier phase of the strongest of 1 to 3 arms), against distance
const X = out.x, Y = out.y; let best = 0, bc = 0; for (let i = 0; i < N; i += 3) { let c = 0; for (let j = 0; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 3 * sg.touch) c++; if (c > bc) { bc = c; best = i; } }
const ccx = X[best], ccy = Y[best], meanDist = (xs, ys, px, py) => +(Array.from(xs, (v, i) => Math.hypot(v - px, ys[i] - py)).reduce((a, b) => a + b, 0) / N).toFixed(4);
const ringW = 2 * sg.touch, rings = []; for (let k = 2; k < 14; k++) { const r0 = k * ringW, r1 = r0 + ringW; const as = []; for (let i = 0; i < N; i++) { const r = Math.hypot(X[i] - ccx, Y[i] - ccy); if (r >= r0 && r < r1) as.push(Math.atan2(Y[i] - ccy, X[i] - ccx)); } if (as.length < 20) continue;
  let bm = 1, bamp = -1, bph = 0; for (let m = 1; m <= 3; m++) { const C = as.reduce((s, a) => s + Math.cos(m * a), 0) / as.length, S = as.reduce((s, a) => s + Math.sin(m * a), 0) / as.length, amp = Math.hypot(C, S); if (amp > bamp) { bamp = amp; bm = m; bph = Math.atan2(S, C) / m; } } rings.push({ r: +((r0 + r1) / 2).toFixed(3), m: bm, amp: +bamp.toFixed(3), phase: bph }); }
// fit: unwrap the phase of the most common arm count across rings, then a straight line in distance
let fit = null; if (rings.length >= 4) { const mc = [1, 2, 3].map((m) => rings.filter((q) => q.m === m).length), M = mc.indexOf(Math.max(...mc)) + 1, use = rings.filter((q) => q.m === M); const ph = use.map((q) => q.phase * M); for (let k = 1; k < ph.length; k++) { while (ph[k] - ph[k - 1] > Math.PI) ph[k] -= 2 * Math.PI; while (ph[k] - ph[k - 1] < -Math.PI) ph[k] += 2 * Math.PI; }
  const rs = use.map((q) => q.r), n = rs.length, mr = rs.reduce((a, b) => a + b, 0) / n, mp = ph.reduce((a, b) => a + b, 0) / n, sxy = rs.reduce((s, r, k) => s + (r - mr) * (ph[k] - mp), 0), sxx = rs.reduce((s, r) => s + (r - mr) ** 2, 0), syy = ph.reduce((s, p) => s + (p - mp) ** 2, 0);
  fit = { arms: M, rings: n, slope: +(sxy / sxx).toFixed(2), r2: syy > 0 ? +((sxy * sxy) / (sxx * syy)).toFixed(3) : 0, meanAmp: +(use.reduce((a, q) => a + q.amp, 0) / n).toFixed(3) }; }
const res = { arm: ARM, seed, activeSteps: steps, secondStimulusAt: s2At, gatherCentre: [ccx, ccy], distStart: meanDist(x0, y0, ccx, ccy), distEnd: meanDist(X, Y, ccx, ccy), spiral: fit, rings, pos: Array.from(X, (v, i) => [+v.toFixed(4), +Y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · active ${steps} of ${PULSE_STEPS} steps · second stimulus at ${s2At} · distance to gathering centre ${res.distStart} → ${res.distEnd} · spiral fit ${JSON.stringify(fit)}`);

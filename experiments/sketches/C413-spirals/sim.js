// C413 · Spirals: a catalogue gene (genes/spiral-medium.json) expressed by gene-catalogue/engine.js, with the gene's signal section run as a layer through the engine's
// per-step hook. See hypothesis.md. node sim.js <uniform|mixed|mixed-move> <seed> → out/<arm>-s<seed>.json, out/frames-<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/spiral-medium.json')));
if (ARM !== 'uniform') gene.signal.rest = [8, 16];
if (ARM === 'mixed-move') gene.signal.respond = [[1], [1]]; else gene.signal.respond = [[0], [0]];
const rng = makeRandom(41300001 + seed * 1000), srng = makeRandom(41300501 + seed * 1000 + ['uniform', 'mixed', 'mixed-move'].indexOf(ARM) * 10);
// the signal layer: one shared channel; a cell fires on one firing neighbour, rests rest[kind] steps; random starts; firing cells crawl towards earlier-firing neighbours if respond[kind][0]
function signalLayer(g, N) {
  const sg = g.signal, kind = new Uint8Array(N); { let i = 0; const c = g.count / g.kinds; for (let k = 0; k < g.kinds; k++) for (let n = 0; n < c; n++) kind[i++] = k; }
  const st = new Uint8Array(N), cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), frames = [], activity = [];
  let t = 0, nb = [], lastActive = -1, x0 = null, y0 = null;
  const rebuild = (x, y) => { const R = sg.touch, gmap = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
    for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!gmap.has(k)) gmap.set(k, []); gmap.get(k).push(i); }
    for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = gmap.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
  const external = (x, y, fx, fy) => {
    if (t === 300) { x0 = Float64Array.from(x); y0 = Float64Array.from(y); }
    if (t % 5 === 0) rebuild(x, y);
    const live = t >= 300, next = new Uint8Array(N);
    if (live) { for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < sg.rest[kind[i]] + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
      if (t < 300 + sg.startsUntil) for (let i = 0; i < N; i++) if (next[i] === 0 && st[i] === 0 && srng.next() < sg.start[kind[i]]) next[i] = 1;
      let a = 0; for (let i = 0; i < N; i++) { if (next[i] !== 1) continue; a++;
        if (sg.respond[kind[i]][0]) { let vx = 0, vy = 0; for (const j of nb[i]) if (st[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = sg.respond[kind[i]][0] * vx / m; cy[i] = sg.respond[kind[i]][0] * vy / m; cl[i] = sg.crawlFor; } } }
      st.set(next); activity.push(a); if (a) lastActive = t; }
    for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
    if (live && t % 6 === 0) frames.push([t - 300, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[i]])]);
    t++;
  };
  return { external, kind, frames, activity, get lastActive() { return lastActive; }, get start() { return [x0, y0]; } };
}
const layer = signalLayer(gene, gene.count);
gene.steps = gene.steps + 300; // 300 steps to settle before pulses start
const out = express(gene, { kind: 'disc', radius: 0.75 }, rng, { external: layer.external, noSettle: true });
// readings
const stopAt = gene.signal.startsUntil, act = layer.activity, after = act.slice(stopAt), lastAfter = layer.lastActive - 300 - stopAt;
const densityCV = (x, y) => { const c = new Map(); for (let i = 0; i < x.length; i++) { const k = Math.floor(x[i] / 0.1) * 100 + Math.floor(y[i] / 0.1); c.set(k, (c.get(k) || 0) + 1); } const v = [...c.values()], m = v.reduce((a, b) => a + b, 0) / v.length; return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) / m; };
const [x0, y0] = layer.start;
const res = { arm: ARM, seed, steps: out.steps, sustainedAfterStop: Math.max(0, lastAfter + 1), meanActiveLast1000: +(act.slice(-1000).reduce((a, b) => a + b, 0) / 1000).toFixed(1), densityCVstart: +densityCV(x0, y0).toFixed(3), densityCVend: +densityCV(out.x, out.y).toFixed(3), kind: Array.from(layer.kind) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(layer.frames));
console.log(`${ARM} s${seed} · steps ${out.steps} · activity after starts stop: ${res.sustainedAfterStop} of 2000 steps · mean active (last 1000) ${res.meanActiveLast1000} · density unevenness ${res.densityCVstart} → ${res.densityCVend}`);

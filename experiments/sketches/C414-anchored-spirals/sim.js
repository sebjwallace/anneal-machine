// C414 · Anchored spirals: a catalogue gene with a staged signal section (sort by pulses, then a shared excitable medium with fast and slow kinds), expressed by
// gene-catalogue/engine.js with the signal layer through its per-step hook. See hypothesis.md. node sim.js <sorted|unsorted> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]), SETTLE = 300;
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/sort-then-pulse.json')));
if (ARM === 'unsorted') gene.signal.stages[0].respond = [[0, 0], [0, 0]];
const rng = makeRandom(41400001 + seed * 1000), srng = makeRandom(41400501 + seed * 1000 + (ARM === 'unsorted' ? 10 : 0));
const N = gene.count, sg = gene.signal, kind = new Uint8Array(N); { let i = 0; const c = N / gene.kinds; for (let k = 0; k < gene.kinds; k++) for (let n = 0; n < c; n++) kind[i++] = k; }
let t = 0, nb = [], st = [], cx = new Float64Array(N), cy = new Float64Array(N), cl = new Uint16Array(N), lastActive = -1, sortingAfterStage1 = null, stage = -1;
const frames = [], activity = [];
const rebuild = (x, y) => { const R = sg.touch, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000; nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) { const k = key(Math.floor(x[i] / R), Math.floor(y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(x[i] / R), gy = Math.floor(y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) { nb[i].push(j); nb[j].push(i); } } } };
const sorting = () => { let s = 0, n = 0; for (let i = 0; i < N; i++) if (nb[i].length) { s += nb[i].filter((j) => kind[j] === kind[i]).length / nb[i].length; n++; } return +((s / n - 0.5) / 0.5).toFixed(3); };
const external = (x, y, fx, fy) => {
  if (t % 5 === 0) rebuild(x, y);
  const u = t - SETTLE, s1 = sg.stages[0].steps, newStage = u < 0 ? -1 : u < s1 ? 0 : 1;
  if (newStage !== stage) { if (newStage === 1) { sortingAfterStage1 = sorting(); } stage = newStage; const S = sg.stages[Math.max(0, stage)]; st = Array.from({ length: S.channels === 'per-kind' ? gene.kinds : 1 }, () => new Uint8Array(N)); }
  if (stage >= 0) { const S = sg.stages[stage], us = stage === 0 ? u : u - s1; let active = 0;
    for (let k = 0; k < st.length; k++) { const s = st[k], next = new Uint8Array(N);
      for (let i = 0; i < N; i++) { if (s[i] === 1) { next[i] = 2; continue; } if (s[i] > 1) { next[i] = s[i] < S.rest[kind[i]] + 1 ? s[i] + 1 : 0; continue; } for (const j of nb[i]) if (s[j] === 1) { next[i] = 1; break; } }
      if (S.startsFor === undefined || us < S.startsFor) for (let i = 0; i < N; i++) if (next[i] === 0 && s[i] === 0 && (S.channels === 'shared' || kind[i] === k) && srng.next() < S.start[kind[i]]) next[i] = 1;
      for (let i = 0; i < N; i++) { if (next[i] !== 1) continue; active++; const w = S.respond[kind[i]][k]; if (!w) continue; let vx = 0, vy = 0;
        for (const j of nb[i]) if (s[j] === 1) { const dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } } const m = Math.hypot(vx, vy); if (m > 0) { cx[i] = w * vx / m; cy[i] = w * vy / m; cl[i] = sg.crawlFor; } }
      s.set(next); }
    if (stage === 1) { activity.push(active); if (active) lastActive = us; if (us % 4 === 0) frames.push([us, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4), st[0][i]])]); } }
  for (let i = 0; i < N; i++) if (cl[i] > 0) { fx[i] += sg.crawl * cx[i]; fy[i] += sg.crawl * cy[i]; cl[i]--; }
  t++;
};
gene.steps = SETTLE + sg.stages[0].steps + sg.stages[1].steps;
const out = express(gene, { kind: 'disc', radius: 0.75 }, rng, { external, noSettle: true });
const S2 = sg.stages[1], after = Math.max(0, lastActive - S2.startsFor + 1);
const res = { arm: ARM, seed, sortingAfterStage1, sustainedAfterStop: after, meanActiveLast1000: +(activity.slice(-1000).reduce((a, b) => a + b, 0) / 1000).toFixed(1), kind: Array.from(kind), pos: Array.from(out.x, (v, i) => [+v.toFixed(4), +out.y[i].toFixed(4)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · sorting after stage 1 ${sortingAfterStage1} · stage 2 activity after starts stop ${after} of ${S2.steps - S2.startsFor} · mean active last 1000 ${res.meanActiveLast1000}`);

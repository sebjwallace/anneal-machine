// C322 · Phases: settle, freeze, spawn, repeat (backlog B-70, the particle tangent). See hypothesis.md (written before this ran).
// node run.js → out.txt, results.json; frames to FRAMES_DIR (default /tmp/c322-frames).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10;
const PART2 = process.env.PART === '2'; // Part 2: peak measured after the birth burst (from step 100), minimum 400 steps
const KINDS = 8, PHASES = 4, N1 = 120, CHILDREN = 2, MAXSTEPS = 4000, MINSTEPS = PART2 ? 400 : 200, AVG = 50, SETTLE = 0.02, FRAME_EVERY = 20, PEAK_FROM = PART2 ? 100 : 0;
const ARMS = { same: [0.1, 0.1, 0.1, 0.1], shrinking: [0.1, 0.07, 0.05, 0.035] };
const SEEDS = [1, 2, 3];
const FRAMES_DIR = process.env.FRAMES_DIR || (PART2 ? '/tmp/c322-frames-p2' : '/tmp/c322-frames');
fs.mkdirSync(FRAMES_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);

function runOne(armName, seed) {
  const ranges = ARMS[armName];
  const tr = makeRandom(32200001 + seed * 1000), r = makeRandom(32250001 + seed * 1000);
  const M = []; for (let a = 0; a < KINDS; a++) M.push(new Array(KINDS).fill(0));
  for (let a = 0; a < KINDS; a++) for (let b = a; b < KINDS; b++) { const v = 2 * tr.next() - 1; M[a][b] = v; M[b][a] = v; }
  const P = []; // particles: { x, y, vx, vy, kind, phase, frozen, parent }
  for (let i = 0; i < N1; i++) { const ang = 2 * Math.PI * r.next(), rad = 0.2 * Math.sqrt(r.next()); P.push({ x: 0.5 + rad * Math.cos(ang), y: 0.5 + rad * Math.sin(ang), vx: 0, vy: 0, kind: i % 2, phase: 0, frozen: false, parent: -1 }); }
  const frames = [], phaseLog = [];
  const G = 10; // grid at the largest range (0.1)
  function step() {
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(P.length);
    for (let i = 0; i < P.length; i++) { const c = (Math.floor(P[i].y * G) % G) * G + Math.floor(P[i].x * G) % G; next[i] = head[c]; head[c] = i; }
    let sp = 0, movers = 0;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; if (p.frozen) continue;
      let fx = 0, fy = 0; const cx = Math.floor(p.x * G) % G, cy = Math.floor(p.y * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j === i) continue; const q = P[j]; let dx = wrap(q.x - p.x), dy = wrap(q.y - p.y); const d = Math.hypot(dx, dy);
        const R = ranges[Math.max(p.phase, q.phase)];
        if (d > 0 && d < R) { const f = profile(d / R, M[p.kind][q.kind]) * R; fx += dx / d * f; fy += dy / d * f; }
      }
      p.vx = p.vx * FRICTION + fx * FORCE * DT; p.vy = p.vy * FRICTION + fy * FORCE * DT;
    }
    for (const p of P) { if (p.frozen) continue; p.x = ((p.x + p.vx * DT) % 1 + 1) % 1; p.y = ((p.y + p.vy * DT) % 1 + 1) % 1; sp += Math.hypot(p.vx, p.vy); movers++; }
    return sp / movers;
  }
  const snap = () => { const f = new Float32Array(P.length * 3); P.forEach((p, i) => { f[3 * i] = p.x; f[3 * i + 1] = p.y; f[3 * i + 2] = p.kind + (p.frozen ? 8 : 0); }); return f; };
  let totalSteps = 0;
  for (let ph = 0; ph < PHASES; ph++) {
    if (ph > 0) { // the particles of the phase just frozen each spawn CHILDREN of this phase's two kinds, within 0.01 of the parent
      const parents = P.map((p, i) => [p, i]).filter(([p]) => p.phase === ph - 1);
      for (const [p, i] of parents) for (let c = 0; c < CHILDREN; c++) {
        const ang = 2 * Math.PI * r.next(), rad = 0.01 * Math.sqrt(r.next());
        P.push({ x: ((p.x + rad * Math.cos(ang)) % 1 + 1) % 1, y: ((p.y + rad * Math.sin(ang)) % 1 + 1) % 1, vx: 0, vy: 0, kind: 2 * ph + r.below(2), phase: ph, frozen: false, parent: i });
      }
    }
    const speeds = []; let peak = 0, steps = 0, settled = false;
    while (steps < MAXSTEPS) { // bounded
      if (totalSteps % FRAME_EVERY === 0) frames.push(snap());
      const s = step(); speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++; totalSteps++;
      if (steps >= MINSTEPS) { const avg = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (avg < SETTLE * peak) { settled = true; break; } }
    }
    for (const p of P) p.frozen = true;
    frames.push(snap());
    phaseLog.push({ phase: ph + 1, steps, settled, particles: P.filter((p) => p.phase === ph).length });
  }
  // readings per phase
  const readings = [];
  for (let ph = 0; ph < PHASES; ph++) {
    const idx = P.map((p, i) => i).filter((i) => P[i].phase === ph), R = ranges[ph], link = 0.4 * R;
    const par = new Map(idx.map((i) => [i, i])); const find = (a) => { while (par.get(a) !== a) { par.set(a, par.get(par.get(a))); a = par.get(a); } return a; };
    for (const i of idx) for (const j of idx) if (j > i && Math.hypot(wrap(P[j].x - P[i].x), wrap(P[j].y - P[i].y)) < link) par.set(find(i), find(j));
    const groups = new Map(); for (const i of idx) { const g = find(i); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(i); }
    const cl = [...groups.values()].filter((g) => g.length >= 5);
    const radius = (g) => { const ang = (v) => 2 * Math.PI * v; const cx = Math.atan2(g.reduce((s, i) => s + Math.sin(ang(P[i].x)), 0), g.reduce((s, i) => s + Math.cos(ang(P[i].x)), 0)) / (2 * Math.PI);
      const cy = Math.atan2(g.reduce((s, i) => s + Math.sin(ang(P[i].y)), 0), g.reduce((s, i) => s + Math.cos(ang(P[i].y)), 0)) / (2 * Math.PI);
      return g.reduce((s, i) => s + Math.hypot(wrap(P[i].x - cx), wrap(P[i].y - cy)), 0) / g.length; };
    const earlier = P.filter((p) => p.phase < ph);
    const onScaffold = ph === 0 ? null : idx.filter((i) => earlier.some((q) => Math.hypot(wrap(q.x - P[i].x), wrap(q.y - P[i].y)) < R)).length / idx.length;
    const fromParent = ph === 0 ? null : idx.reduce((s, i) => s + Math.hypot(wrap(P[P[i].parent].x - P[i].x), wrap(P[P[i].parent].y - P[i].y)), 0) / idx.length;
    readings.push({ phase: ph + 1, clusters: cl.length, medianSize: cl.length ? cl.map((g) => g.length).sort((a, b) => a - b)[Math.floor(cl.length / 2)] : 0,
      meanRadius: cl.length ? cl.reduce((s, g) => s + radius(g), 0) / cl.length : 0, inClusters: cl.reduce((s, g) => s + g.length, 0) / idx.length, onScaffold, fromParent });
  }
  // outline: share of 20 × 20 box cells occupied by phase 1 that are occupied at the end, and share of end-occupied cells that phase 1 occupies
  const occ = (pred) => { const s = new Set(); P.forEach((p) => { if (pred(p)) s.add(Math.floor(p.y * 20) * 20 + Math.floor(p.x * 20)); }); return s; };
  const o1 = occ((p) => p.phase === 0), oAll = occ(() => true), outsideP1 = [...oAll].filter((c) => !o1.has(c)).length / oAll.size;
  const label = `${armName}-s${seed}`;
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.bin`), Buffer.concat(frames.map((f) => Buffer.from(f.buffer))));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.json`), JSON.stringify({ sizes: frames.map((f) => f.length / 3) }));
  say(`${label}  table ${M.map((row) => row.map((v) => v.toFixed(2)).join(' ')).join(' | ')}`);
  for (const l of phaseLog) { const rd = readings[l.phase - 1];
    say(`  phase ${l.phase}: ${String(l.particles).padStart(4)} particles, ${l.settled ? 'settled' : 'LIMIT'} in ${String(l.steps).padStart(4)} steps · clusters ${String(rd.clusters).padStart(3)}, median size ${rd.medianSize}, mean radius ${rd.meanRadius.toFixed(4)}, in clusters ${rd.inClusters.toFixed(2)}${rd.onScaffold === null ? '' : `, on scaffold ${rd.onScaffold.toFixed(2)}, from parent ${rd.fromParent.toFixed(3)}`}`); }
  say(`  outline: share of final occupied area outside phase 1's ${outsideP1.toFixed(2)}`);
  return { arm: armName, seed, M, phases: phaseLog, readings, outsideP1 };
}

const t0 = Date.now(), results = [];
say(`C322 · ${PHASES} phases · ${N1} particles, then ${CHILDREN} children each · settle below ${SETTLE * 100}% of peak (avg ${AVG}), limit ${MAXSTEPS} · ranges ${JSON.stringify(ARMS)}`);
for (const arm of Object.keys(ARMS)) for (const s of SEEDS) results.push(runOne(arm, s));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, PART2 ? 'results-part2.json' : 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, PART2 ? 'out-part2.txt' : 'out.txt'), out.join('\n') + '\n');

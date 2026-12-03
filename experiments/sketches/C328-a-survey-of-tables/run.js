// C328 · A survey of tables (backlog B-75). C327's code unchanged except the settings: bias 0.15, seeds 1 to 60, no cut. See hypothesis.md.
// CUT=0 node run.js → out-uncut.txt, results-uncut.json; frames to FRAMES_DIR (default /tmp/c328-frames). Then python3 analyse.py.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, R = 0.1, K = 4;
const COOL = 0.3, HOTS = [3], SMOOTH = 1 / 50;
const COOL_STEPS = 100, WAIT = 200, MIN_AGE = 100, HOT_STEPS = 150, CAP = 1500, N0 = 60, STEPS = 4000, CUT_AT = 2500, FRAME_EVERY = 20, BIRTH_DIST = 0.065;
const BIASES = [0.15], SEEDS = Array.from({ length: 60 }, (_, i) => i + 1);
const FRAMES_DIR = process.env.FRAMES_DIR || '/tmp/c328-frames';
fs.mkdirSync(FRAMES_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);
const clip = (v) => Math.max(-1, Math.min(1, v));

function runOne(bias, seed, cut, HOT) {
  const tr = makeRandom(32500001 + seed * 1000), r = makeRandom(32550001 + seed * 1000);
  const M = []; for (let a = 0; a < K; a++) M.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = clip(2 * tr.next() - 1 + bias); M[a][b] = v; M[b][a] = v; }
  let P = [];
  const make = (x, y, kind) => ({ x, y, vx: 0, vy: 0, kind, heat: 0, strain: 0, age: 0, coolRun: 0, hotRun: 0, wait: 0 });
  for (let i = 0; i < N0; i++) { const ang = 2 * Math.PI * r.next(), rad = 0.1 * Math.sqrt(r.next()); P.push(make(0.5 + rad * Math.cos(ang), 0.5 + rad * Math.sin(ang), r.below(K))); }
  const pop = [], frames = []; let births = 0, deaths = 0, youngDeaths = 0, edgeBirths = 0, capHit = false, beforeCut = 0, afterCut = 0;
  const birthsAfterCut = { n: 0 }, deathsAfterCut = { n: 0 };
  for (let t = 0; t < STEPS; t++) {
    if (cut && t === CUT_AT) { beforeCut = P.length; const cx = P.reduce((s, p) => s + p.x, 0) / P.length; P = P.filter((p) => p.x >= cx); afterCut = P.length; }
    if (t % FRAME_EVERY === 0) { const f = new Float32Array(P.length * 3); P.forEach((p, i) => { f[3 * i] = p.x; f[3 * i + 1] = p.y; f[3 * i + 2] = p.kind + 0.99 * Math.min(1, p.heat / HOT); }); frames.push(f); }
    // forces (grid on the open plane)
    const grid = new Map(), key = (cx, cy) => cx * 100003 + cy, n = P.length;
    for (let i = 0; i < n; i++) { const k = key(Math.floor(P[i].x / R), Math.floor(P[i].y / R)); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
    for (let i = 0; i < n; i++) {
      const p = P[i]; let fx = 0, fy = 0, st = 0; const cx = Math.floor(p.x / R), cy = Math.floor(p.y / R);
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) { const cell = grid.get(key(cx + ox, cy + oy)); if (!cell) continue;
        for (const j of cell) { if (j === i) continue; const q = P[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
          if (d > 0 && d < R) { const pr = profile(d / R, M[p.kind][q.kind]), f = pr * R; fx += dx / d * f; fy += dy / d * f; st += Math.abs(pr); } } }
      p.strain = st;
      p.vx = p.vx * FRICTION + fx * FORCE * DT; p.vy = p.vy * FRICTION + fy * FORCE * DT;
    }
    const cxAll = P.reduce((s, p) => s + p.x, 0) / n, cyAll = P.reduce((s, p) => s + p.y, 0) / n;
    const dists = P.map((p) => Math.hypot(p.x - cxAll, p.y - cyAll)), edgeCut = [...dists].sort((a, b) => a - b)[Math.floor(n * 2 / 3)];
    const born = [];
    for (let i = 0; i < n; i++) {
      const p = P[i]; p.x += p.vx * DT; p.y += p.vy * DT; p.age++;
      p.heat += SMOOTH * (p.strain - p.heat);
      p.coolRun = p.heat < COOL ? p.coolRun + 1 : 0; p.hotRun = p.heat > HOT ? p.hotRun + 1 : 0; if (p.wait > 0) p.wait--;
      if (p.coolRun >= COOL_STEPS && p.wait === 0 && n + born.length < CAP) {
        const ang = 2 * Math.PI * r.next(); born.push(make(p.x + BIRTH_DIST * Math.cos(ang), p.y + BIRTH_DIST * Math.sin(ang), r.below(K)));
        p.wait = WAIT; p.coolRun = 0; births++; if (dists[i] >= edgeCut) edgeBirths++; if (cut && t >= CUT_AT) birthsAfterCut.n++;
      } else if (p.coolRun >= COOL_STEPS && p.wait === 0) capHit = true;
    }
    const before = P.length; for (const p of P) if (p.age >= MIN_AGE && p.hotRun >= HOT_STEPS && p.age < 300) youngDeaths++; P = P.filter((p) => !(p.age >= MIN_AGE && p.hotRun >= HOT_STEPS)); const died = before - P.length; deaths += died; if (cut && t >= CUT_AT) deathsAfterCut.n += died;
    P.push(...born);
    pop.push(P.length);
  }
  const end = P.length, last = pop[STEPS - 1], at3500 = pop[3499];
  const label = `H${HOT}-b${bias}-s${seed}${cut ? '-cut' : ''}`;
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.bin`), Buffer.concat(frames.map((f) => Buffer.from(f.buffer))));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.json`), JSON.stringify({ sizes: frames.map((f) => f.length / 3) }));
  const res = { H: HOT, bias, seed, cut, M, youngShare: deaths ? youngDeaths / deaths : 0, births, deaths, edgeShare: births ? edgeBirths / births : 0, end, capHit, growthLast500: (last - at3500) / at3500, beforeCut, afterCut,
    recovery: cut ? end / beforeCut : null, birthsAfterCut: birthsAfterCut.n, deathsAfterCut: deathsAfterCut.n, popCurve: pop.filter((_, i) => i % 50 === 0) };
  say(`${label.padEnd(18)} population ${String(pop[499]).padStart(4)} @500 ${String(pop[1499]).padStart(4)} @1500 ${String(pop[2499]).padStart(4)} @2500 ${String(end).padStart(4)} end · births ${births} deaths ${deaths} (${births ? (100 * deaths / births).toFixed(0) : 0}%, young ${(100 * res.youngShare).toFixed(0)}%) · edge births ${(100 * res.edgeShare).toFixed(0)}% · last-500 growth ${(100 * res.growthLast500).toFixed(1)}%${capHit ? ' · CAP' : ''}${cut ? ` · cut ${beforeCut}→${afterCut}, end ${end} (recovery ${res.recovery.toFixed(2)})` : ''}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C328 · a survey of tables · ${N0} to start, ${K} kinds, cool < ${COOL} for ${COOL_STEPS} → spawn (wait ${WAIT}); hot > H (${HOTS}) for ${HOT_STEPS} → die; cap ${CAP}; cut at ${CUT_AT}`);
const pick = process.env.CUT === '1' ? [true] : process.env.CUT === '0' ? [false] : [false, true];
for (const cut of pick) for (const H of HOTS) for (const b of BIASES) for (const s of SEEDS) results.push(runOne(b, s, cut, H));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const tag = process.env.CUT === '1' ? '-cut' : process.env.CUT === '0' ? '-uncut' : '';
fs.writeFileSync(path.join(__dirname, `results${tag}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out${tag}.txt`), out.join('\n') + '\n');

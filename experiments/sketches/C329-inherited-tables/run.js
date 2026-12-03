// C329 · Inherited tables (backlog B-75). C327's rule (heat as strain, H 3) with each particle carrying its own table, inherited with mutation. See hypothesis.md.
// MUT=0.05 or MUT=0 node run.js → out-mut<..>.txt, results-mut<..>.json; frames to FRAMES_DIR (default /tmp/c329-frames).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, R = 0.1, K = 4;
const COOL = 0.3, HOTS = [3], SMOOTH = 1 / 50;
const COOL_STEPS = 100, WAIT = 200, MIN_AGE = 100, HOT_STEPS = 150, CAP = 1500, N0 = 60, STEPS = 6000, CUT_AT = Infinity, FRAME_EVERY = 30, BIRTH_DIST = 0.065;
const MUT = Number(process.env.MUT ?? 0.05), BIAS0 = 0.15, SAMPLE_EVERY = 250;
const BIASES = [BIAS0], SEEDS = [1, 2, 3, 4];
const FRAMES_DIR = process.env.FRAMES_DIR || '/tmp/c329-frames';
fs.mkdirSync(FRAMES_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);
const clip = (v) => Math.max(-1, Math.min(1, v));

function runOne(bias, seed, cut, HOT) {
  const tr = makeRandom(32500001 + seed * 1000), r = makeRandom(32550001 + seed * 1000);
  const M = null; // no shared table: each particle carries its own (a flat 4 × 4, symmetric)
  const gauss = () => { let u = 0; while (u === 0) u = tr.next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * tr.next()); };
  const randomTable = () => { const T = new Float64Array(16); for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = clip(2 * tr.next() - 1 + bias); T[a * 4 + b] = v; T[b * 4 + a] = v; } return T; };
  const mutate = (T) => { const C = Float64Array.from(T); if (MUT) for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = clip(T[a * 4 + b] + MUT * gauss()); C[a * 4 + b] = v; C[b * 4 + a] = v; } return C; };
  let P = [];
  const make = (x, y, kind, T, line) => ({ x, y, vx: 0, vy: 0, kind, T, line, heat: 0, strain: 0, age: 0, coolRun: 0, hotRun: 0, wait: 0 });
  for (let i = 0; i < N0; i++) { const ang = 2 * Math.PI * r.next(), rad = 0.1 * Math.sqrt(r.next()); P.push(make(0.5 + rad * Math.cos(ang), 0.5 + rad * Math.sin(ang), r.below(K), randomTable(), i)); }
  const founders = P.map((p) => p.T);
  const pop = [], frames = [], track = []; let births = 0, deaths = 0, youngDeaths = 0, edgeBirths = 0, capHit = false, beforeCut = 0, afterCut = 0;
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
          if (d > 0 && d < R) { const pr = profile(d / R, (p.T[p.kind * 4 + q.kind] + q.T[q.kind * 4 + p.kind]) / 2), f = pr * R; fx += dx / d * f; fy += dy / d * f; st += Math.abs(pr); } } }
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
        const ang = 2 * Math.PI * r.next(); born.push(make(p.x + BIRTH_DIST * Math.cos(ang), p.y + BIRTH_DIST * Math.sin(ang), r.below(K), mutate(p.T), p.line));
        p.wait = WAIT; p.coolRun = 0; births++; if (dists[i] >= edgeCut) edgeBirths++; if (cut && t >= CUT_AT) birthsAfterCut.n++;
      } else if (p.coolRun >= COOL_STEPS && p.wait === 0) capHit = true;
    }
    const before = P.length; for (const p of P) if (p.age >= MIN_AGE && p.hotRun >= HOT_STEPS && p.age < 300) youngDeaths++; P = P.filter((p) => !(p.age >= MIN_AGE && p.hotRun >= HOT_STEPS)); const died = before - P.length; deaths += died; if (cut && t >= CUT_AT) deathsAfterCut.n += died;
    P.push(...born);
    pop.push(P.length);
    if ((t + 1) % SAMPLE_EVERY === 0 && P.length > 1) { let s = 0, m = 0; for (let k = 0; k < 300; k++) { const a = P[r.below(P.length)].T, b = P[r.below(P.length)].T; let dd = 0; for (let e = 0; e < 16; e++) dd += Math.abs(a[e] - b[e]); s += dd / 16; m++; }
      track.push({ t: t + 1, pop: P.length, diversity: s / m, lines: new Set(P.map((p) => p.line)).size }); }
    if (P.length === 0) break;
  }
  const end = P.length, last = pop[pop.length - 1], at3500 = pop[Math.max(0, pop.length - 501)];
  const tstats = (Ts) => { if (!Ts.length) return null; let sp = 0, cp = 0; for (const T of Ts) { for (let a = 0; a < K; a++) for (let b = 0; b < K; b++) { if (a === b) sp += T[a * 4 + b] / K; else cp += T[a * 4 + b] / (K * (K - 1)); } } return { self: sp / Ts.length, cross: cp / Ts.length }; };
  const fStats = tstats(founders), eStats = tstats(P.map((p) => p.T));
  const label = `mut${MUT}-s${seed}`;
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}-final.json`), JSON.stringify(P.map((p) => [p.x, p.y, p.kind, p.line])));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.bin`), Buffer.concat(frames.map((f) => Buffer.from(f.buffer))));
  fs.writeFileSync(path.join(FRAMES_DIR, `${label}.json`), JSON.stringify({ sizes: frames.map((f) => f.length / 3) }));
  const res = { mut: MUT, seed, track, founders: fStats, evolved: eStats, linesLeft: new Set(P.map((p) => p.line)).size, youngShare: deaths ? youngDeaths / deaths : 0, births, deaths, edgeShare: births ? edgeBirths / births : 0, end, capHit, growthLast500: (last - at3500) / at3500, beforeCut, afterCut,
    recovery: cut ? end / beforeCut : null, birthsAfterCut: birthsAfterCut.n, deathsAfterCut: deathsAfterCut.n, popCurve: pop.filter((_, i) => i % 50 === 0) };
  say(`${label.padEnd(18)} population ${String(pop[1499] ?? 0).padStart(4)} @1500 ${String(pop[2999] ?? 0).padStart(4)} @3000 ${String(end).padStart(4)} end · lineages ${res.linesLeft} · diversity ${track[0] ? track[0].diversity.toFixed(3) : '-'}→${track.length ? track[track.length - 1].diversity.toFixed(3) : '-'} · self ${fStats.self.toFixed(2)}→${eStats ? eStats.self.toFixed(2) : '-'} cross ${fStats.cross.toFixed(2)}→${eStats ? eStats.cross.toFixed(2) : '-'} · births ${births} deaths ${deaths} (${births ? (100 * deaths / births).toFixed(0) : 0}%, young ${(100 * res.youngShare).toFixed(0)}%) · edge births ${(100 * res.edgeShare).toFixed(0)}% · last-500 growth ${(100 * res.growthLast500).toFixed(1)}%${capHit ? ' · CAP' : ''}${cut ? ` · cut ${beforeCut}→${afterCut}, end ${end} (recovery ${res.recovery.toFixed(2)})` : ''}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C329 · inherited tables · mutation ${MUT} · ${N0} to start, ${K} kinds, cool < ${COOL} for ${COOL_STEPS} → spawn (wait ${WAIT}); hot > H (${HOTS}) for ${HOT_STEPS} → die; cap ${CAP}; cut at ${CUT_AT}`);
const pick = [false];
for (const cut of pick) for (const H of HOTS) for (const b of BIASES) for (const s of SEEDS) results.push(runOne(b, s, cut, H));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const tag = `-mut${MUT}`;
fs.writeFileSync(path.join(__dirname, `results${tag}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out${tag}.txt`), out.join('\n') + '\n');

// C480 · Cores set the pace, the rim passes it on. C479 Part 2 with a charge per role (genes/core-pace.json): core fast with a wide spread,
// middle as before, rim just below threshold (fires only when kicked). Kick = kick × sender's × receiver's conduction. See hypothesis.md.
// node sim.js <rim conduction> <seed>  → out/c<c>-s<seed>.json, out/frames-c<c>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const RC = Number(process.argv[2]), SEED = Number(process.argv[3] || 1);
const G = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/core-pace.json'))).charge;
const T = JSON.parse(fs.readFileSync(path.join(__dirname, `tissue/s${SEED}.json`))), cells = T.cells, N = cells.length, sp = T.sp;
const x = cells.map((c) => c[0]), y = cells.map((c) => c[1]), role = cells.map((c) => c[2]);
const cond = role.map((r) => (r === 2 ? RC : 1));
const rng = makeRandom(48000001 + SEED * 1000 + Math.round(RC * 100));
const RN = ['core', 'middle', 'rim']; const gain = Float64Array.from({ length: N }, (_, i) => G.gain[RN[role[i]]] * (1 + G.gainSpread[RN[role[i]]] * (2 * rng.next() - 1)));
const d2 = (i, j) => Math.hypot(x[j] - x[i], y[j] - y[i]);
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (d2(i, j) < G.touchInSpacings * sp) { nb[i].push(j); nb[j].push(i); }
// modules: core clusters (C375: core cells within 1.5 sp, clusters of at least 3); each cell's module = nearest cluster centre
const core = [...Array(N).keys()].filter((i) => role[i] === 0), lab = new Map(); let nc = 0;
for (const i of core) { if (lab.has(i)) continue; const q = [i]; lab.set(i, nc); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && d2(a, b) < 1.5 * sp) { lab.set(b, nc); q.push(b); } } nc++; }
const cl = Array.from({ length: nc }, (_, k) => core.filter((i) => lab.get(i) === k)).filter((m) => m.length >= 3);
const cen = cl.map((m) => [m.reduce((t, i) => t + x[i], 0) / m.length, m.reduce((t, i) => t + y[i], 0) / m.length]);
const home = Array.from({ length: N }, (_, i) => { let b = -1, bd = Infinity; cen.forEach((c, k) => { const d = Math.hypot(c[0] - x[i], c[1] - y[i]); if (d < bd) { bd = d; b = k; } }); return b; });
const M = cen.length;
const v = new Float64Array(N).map(() => rng.next() * 0.9), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), lastKicker = new Int32Array(N).fill(-1), src = new Int32Array(N).fill(-1);
const RUN = 8000, FROM = 2000;
let own = new Float64Array(M), tot = new Float64Array(M); const starts = [], coreFire = Array.from({ length: M }, () => []), frames = []; let rimFires = 0, rimCells = role.filter((r) => r === 2).length;
for (let t = 0; t < RUN; t++) { // bounded by RUN
  const fire = [];
  for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += gain[i] - G.leak * v[i]; if (v[i] >= G.threshold) fire.push(i); }
  for (const i of fire) {
    v[i] = 0; rest[i] = G.rest; const started = kicked[i] > 5 || lastKicker[i] < 0; src[i] = started ? i : src[lastKicker[i]];
    if (t >= FROM) { if (started) starts.push([t, i]); if (role[i] === 2) rimFires++; if (role[i] < 2) { tot[home[i]]++; if (home[src[i]] === home[i]) own[home[i]]++; } if (role[i] === 0) coreFire[home[i]].push(t); }
  }
  for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { const k = G.kick * cond[i] * cond[j]; if (k <= 0) continue; v[j] += k; kicked[j] = 0; lastKicker[j] = i; }
  if (t >= FROM && t < FROM + 3000 && t % 4 === 0) frames.push([t, Array.from(v, (q, i) => [rest[i] > G.rest - 4 ? 100 : Math.round(Math.min(1, q) * 60), src[i] >= 0 ? home[src[i]] : -1])]);
}
// periods per module: core bursts = core firings grouped when more than 60 steps apart
const bursts = coreFire.map((ts) => { const b = []; for (const t of ts) if (!b.length || t - b[b.length - 1] > 60) b.push(t); return b; });
const per = bursts.map((b) => { const g = b.slice(1).map((t, k) => t - b[k]); return g.length ? g.reduce((a, c) => a + c, 0) / g.length : null; });
const ownShare = Array.from(own, (o, k) => +(o / (tot[k] || 1)).toFixed(2));
// waves: starts that grew (a started wave whose cell's later firings by the same source exceed 5 cells is hard to track cheaply; count starts per cycle of 250 steps, and starts per cycle that are not inside 10 steps of another start in the same module)
const cycles = (RUN - FROM) / 250;
const firstPerModule = []; { const last = new Map(); for (const [t, i] of starts) { const m = home[i]; if (!last.has(m) || t - last.get(m) > 60) firstPerModule.push([t, m]); last.set(m, t); } }
const pv = per.filter((q) => q !== null), pm = pv.reduce((a, b) => a + b, 0) / pv.length;
// locked pairs: touching modules (any two cells of the two, not rim-to-nothing, within touch); offset of each of A's bursts to B's nearest burst, folded into A's period; locked if its spread (max-min, folded) < 15
const touchM = new Set(); for (let i = 0; i < N; i++) for (const j of nb[i]) if (home[i] !== home[j]) touchM.add(Math.min(home[i], home[j]) + ',' + Math.max(home[i], home[j]));
const pairs = [...touchM].map((s) => s.split(',').map(Number)).filter(([a, b]) => bursts[a].length > 3 && bursts[b].length > 3);
const lockedOf = ([a, b]) => { const P = per[a]; const off = bursts[a].map((t) => { let m = Infinity, best = 0; for (const u of bursts[b]) if (Math.abs(u - t) < m) { m = Math.abs(u - t); best = u - t; } return ((best % P) + P) % P; });
  // circular spread: smallest arc holding all offsets
  const o = off.slice().sort((p, q) => p - q); let gap = P - (o[o.length - 1] - o[0]); for (let k = 1; k < o.length; k++) gap = Math.max(gap, o[k] - o[k - 1]); return P - gap < 15; };
const locked = pairs.filter(lockedOf).length;
const res = { rim: RC, pairs: pairs.length, locked, seed: SEED, modules: M, ownShare, meanOwn: +(ownShare.reduce((a, b) => a + b, 0) / M).toFixed(2), modulesOwnOver08: ownShare.filter((q) => q > 0.8).length,
  wavesPerCycle: +(firstPerModule.length / cycles).toFixed(2), periods: per.map((q) => (q === null ? null : Math.round(q))), periodMean: Math.round(pm), periodSpread: Math.round(Math.max(...pv) - Math.min(...pv)),
  rimFiringsPerCellPerCycle: +(rimFires / rimCells / cycles).toFixed(2), home, cells: cells.map((c) => [c[0], c[1], c[2]]), centres: cen };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'out', `c${RC}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-c${RC}-s${SEED}.json`), JSON.stringify(frames));
console.log(`rim ${RC} s${SEED}: modules ${M}, locked pairs ${locked}/${pairs.length}, own-beat share mean ${res.meanOwn} (over 0.8: ${res.modulesOwnOver08}/${M}) [${ownShare.join(' ')}], periods ${res.periods.join(' ')} (spread ${res.periodSpread}), rim firings per cell per cycle ${res.rimFiringsPerCellPerCycle}`);

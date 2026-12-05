// C406 · Wiring by pulses: arrival delays measured from per-source waves (C405 channels); growth tips step towards the target's delays. See hypothesis.md.
// node sim.js <7|3|random> → out/<arm>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], rng = makeRandom(40600001 + (ARM === '3' ? 100 : ARM === 'random' ? 200 : 0));
const PULSE_STEPS = 1000, REST = 8, TOUCH = 1.5, LIMIT = 200;
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'tissue/s2.json'))).cells, N = C.length;
const d = (i, j) => Math.hypot(C[i].x - C[j].x, C[i].y - C[j].y);
let sp = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, d(i, j)); sp += m; } sp /= N;
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (d(i, j) < TOUCH * sp) { nb[i].push(j); nb[j].push(i); }
const piece = new Int32Array(N).fill(-1); let pc = 0; for (let i = 0; i < N; i++) { if (piece[i] >= 0) continue; const q = [i]; piece[i] = pc; while (q.length) { const a = q.pop(); for (const b of nb[a]) if (piece[b] < 0) { piece[b] = pc; q.push(b); } } pc++; }
const sizes = new Array(pc).fill(0); for (const p of piece) sizes[p]++; const main = sizes.indexOf(Math.max(...sizes)), inMain = (i) => piece[i] === main;
// sources: module centres (units 24 to 30), periods and phases as C405 (same seed and draw order)
const r405 = makeRandom(40500001);
const modUnits = [24, 25, 26, 27, 28, 29, 30], sources = modUnits.map((u) => ({ unit: u, cells: [...Array(N).keys()].filter((i) => C[i].unit === u && C[i].role === 'centre'), period: 60 + Math.floor(r405.next() * 61), phase: 0 }));
for (const s of sources) s.phase = Math.floor(r405.next() * s.period);
let active = sources.map((_, k) => k);
if (ARM === '3') { const p = [...active]; for (let k = p.length - 1; k > 0; k--) { const j = Math.floor(rng.next() * (k + 1)); [p[k], p[j]] = [p[j], p[k]]; } active = p.slice(0, 3).sort(); }
// waves per source channel; delay = steps from the source's latest beat to the cell firing in that channel; median over beats
const delays = Array.from({ length: sources.length }, () => Array.from({ length: N }, () => []));
for (const k of active) { const s = sources[k]; let st = new Uint8Array(N), beat = -1;
  for (let t = 0; t < PULSE_STEPS; t++) { // bounded by PULSE_STEPS
    const next = new Uint8Array(N);
    for (let i = 0; i < N; i++) { if (st[i] === 1) { next[i] = 2; continue; } if (st[i] > 1) { next[i] = st[i] < REST + 1 ? st[i] + 1 : 0; continue; } for (const j of nb[i]) if (st[j] === 1) { next[i] = 1; break; } }
    if (t >= s.phase && (t - s.phase) % s.period === 0) { beat = t; for (const i of s.cells) if (next[i] === 0) next[i] = 1; }
    st = next; if (beat >= 0) for (let i = 0; i < N; i++) if (st[i] === 1) delays[k][i].push(t - beat); } }
const med = (a) => { if (!a.length) return null; const b = [...a].sort((p, q) => p - q); return b[Math.floor(b.length / 2)]; };
// a cell's delay for a source: the median of its first firing after each beat (the list above holds every firing; take per-beat minima by keeping values below the period)
const code = Array.from({ length: N }, (_, i) => active.map((k) => { const v = delays[k][i].filter((x) => x < sources[k].period); return med(v); }));
// hop distances from each active source, to check that delays follow the tissue's paths
const hops = (cells) => { const h = new Int32Array(N).fill(-1), q = [...cells]; for (const c of q) h[c] = 0; for (let a = 0; a < q.length; a++) for (const b of nb[q[a]]) if (h[b] < 0) { h[b] = h[q[a]] + 1; q.push(b); } return h; };
let agree = 0, tot = 0; for (const [n, k] of active.entries()) { const h = hops(sources[k].cells); for (let i = 0; i < N; i++) if (inMain(i) && code[i][n] !== null) { tot++; if (Math.abs(code[i][n] - h[i]) <= 1) agree++; } }
// targets: other modules (all their cells) and ring compartments (units 0 to 23), named by the median of their cells' codes
const unitCells = (u) => [...Array(N).keys()].filter((i) => C[i].unit === u && inMain(i));
const targets = [...modUnits.map((u) => ({ unit: u, kind: 'module' })), ...[...Array(24).keys()].map((u) => ({ unit: u, kind: 'ring' }))].map((t) => ({ ...t, cells: unitCells(t.unit) })).filter((t) => t.cells.length);
for (const t of targets) t.code = active.map((_, n) => med(t.cells.map((i) => code[i][n]).filter((v) => v !== null)));
const dist2 = (i, t) => code[i].reduce((s, v, n) => s + (v === null ? 1e6 : (v - t.code[n]) ** 2), 0);
// shortest paths (for efficiency) from a start to a target unit
const shortest = (a, t) => { const h = hops([a]); return Math.min(...t.cells.map((i) => (h[i] < 0 ? Infinity : h[i]))); };
const tries = [];
for (const u of modUnits) { const cs = sources[modUnits.indexOf(u)].cells.filter(inMain); if (!cs.length) continue;
  for (const t of targets) { if (t.unit === u) continue; const start = cs[Math.floor(rng.next() * cs.length)], tgt = new Set(t.cells); let at = start; const pathCells = [at]; let ok = false, why = 'limit';
    for (let k = 0; k < LIMIT; k++) { // bounded by LIMIT
      if (tgt.has(at)) { ok = true; why = 'reached'; break; }
      let nx = -1;
      if (ARM === 'random') nx = nb[at][Math.floor(rng.next() * nb[at].length)];
      else { let best = dist2(at, t); for (const j of nb[at]) { const v = dist2(j, t); if (v < best) { best = v; nx = j; } } if (nx < 0) { why = 'stuck'; break; } }
      at = nx; pathCells.push(at); }
    if (!ok && tgt.has(at)) { ok = true; why = 'reached'; }
    tries.push({ from: u, to: t.unit, kind: t.kind, ok, why, steps: pathCells.length - 1, shortest: shortest(start, t), path: pathCells }); } }
const rate = (f) => { const a = tries.filter(f); return a.length ? +(a.filter((q) => q.ok).length / a.length).toFixed(3) : null; };
const eff = tries.filter((q) => q.ok && q.shortest > 0).map((q) => q.steps / q.shortest);
const res = { arm: ARM, active: active.map((k) => sources[k].unit), delaysMatchHops: +(agree / tot).toFixed(3), tries: tries.length, success: rate(() => true), successModules: rate((q) => q.kind === 'module'), successRings: rate((q) => q.kind === 'ring'),
  stuck: tries.filter((q) => q.why === 'stuck').length, limit: tries.filter((q) => q.why === 'limit').length, medianEfficiency: eff.length ? +med(eff).toFixed(2) : null, list: tries };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}.json`), JSON.stringify(res));
console.log(`arm ${ARM} · sources ${res.active.join(',')} · delays match hop distance (±1) ${res.delaysMatchHops} · success ${res.success} (modules ${res.successModules}, rings ${res.successRings}) of ${res.tries} · stuck ${res.stuck} · at limit ${res.limit} · path / shortest median ${res.medianEfficiency}`);

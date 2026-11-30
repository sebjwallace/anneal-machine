// C229 · Refractory. Standalone. See hypothesis.md.
// Six places × 12 symbols; ten stored items as assemblies with their own cells. After a cell switches off, it can't
// switch on for R sweeps (letters, assembly cells, or both). Five earlier dynamics re-run with it.
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, M = 10, CALL = 2, THETA = 1.5, THETA_A = 2.5, BETA = 5, T = 0.1, RUNS = 100;
let seed = 43; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s;

function items(sharedXY) { // X and Y share the first `sharedXY` places
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), y = x.map((v, p) => (p < sharedXY ? v : (v + 1 + Math.floor(rnd() * (A - 1))) % A));
  const list = [x, y]; while (list.length < M) list.push(Array.from({ length: P }, () => Math.floor(rnd() * A)));
  const members = list.map((it) => it.map((s, p) => cellOf(p, s))), of = Array.from({ length: NS }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  return { list, members, of };
}
// held: Set of letter cells held; cue: Set held for the first sweep only; start: assembly ids on at the start (with their letters)
function run(net, { held = new Set(), cue = new Set(), start = [], sweeps, R, where }) {
  const { members, of } = net, l = new Uint8Array(NS), a = new Uint8Array(M), lockL = new Int32Array(NS), lockA = new Int32Array(M);
  for (const i of held) l[i] = 1; for (const i of cue) l[i] = 1;
  for (const id of start) { a[id] = 1; for (const i of members[id]) { const p0 = Math.floor(i / A); let free = true; for (let q = 0; q < A; q++) if (l[p0 * A + q] && held.has(p0 * A + q)) free = false; if (free) l[i] = 1; } }
  const units = [...Array(NS + M).keys()], trace = [];
  for (let s = 0; s < sweeps; s++) {
    for (let q = units.length - 1; q > 0; q--) { const r = Math.floor(rnd() * (q + 1)); [units[q], units[r]] = [units[r], units[q]]; }
    for (const u of units) {
      if (u < NS) {
        if (held.has(u) || (s === 0 && cue.has(u))) continue;
        let v = 0; for (const j of of[u]) if (a[j]) v += CALL; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && l[j]) v -= BETA; }
        let on = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0;
        if (on && !l[u] && lockL[u] > s) on = 0; // refractory: can't switch on while locked
        if (l[u] && !on && (where === 'letters' || where === 'both')) lockL[u] = s + 1 + R;
        l[u] = on;
      } else {
        const j = u - NS; let v = 0; for (const i of members[j]) v += l[i];
        let on = rnd() < 1 / (1 + Math.exp(-(v - THETA_A) / T)) ? 1 : 0;
        if (on && !a[j] && lockA[j] > s) on = 0;
        if (a[j] && !on && (where === 'assemblies' || where === 'both')) lockA[j] = s + 1 + R;
        a[j] = on;
      }
    }
    const whole = members.map((m, j) => a[j] && m.every((i) => l[i]));
    trace.push(whole[0] ? 'X' : whole[1] ? 'Y' : a[0] && a[1] ? 'mix' : a[0] ? 'x' : a[1] ? 'y' : '-');
  }
  return trace;
}
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
const places = () => [...Array(P).keys()].sort(() => rnd() - 0.5);
const SETTINGS = [['none', 0, 'none'], ['letters, 1', 1, 'letters'], ['letters, 3', 3, 'letters'], ['letters, 10', 10, 'letters'], ['assemblies, 1', 1, 'assemblies'], ['assemblies, 3', 3, 'assemblies'], ['assemblies, 10', 10, 'assemblies'], ['both, 3', 3, 'both'], ['both, 10', 10, 'both']];
say(`C229 · refractory · ${RUNS} runs per point; temperature ${T}`);
say(`\n refractory (where, sweeps) | 1 completion: X whole at the end | 2 tie: changes of winner per run | 3 mixture: sweeps until resolved · resolved by the end | 4 stickiness: X holds | 5 holding: X still on after 300 sweeps`);
for (const [name, R, where] of SETTINGS) {
  let c1 = 0, c2 = 0, c3 = 0, c3r = 0, c4 = 0, c5 = 0;
  for (let r = 0; r < RUNS; r++) {
    { const net = items(0), pl = places(); const tr = run(net, { held: new Set(pl.slice(0, 3).map((p) => cellOf(p, net.list[0][p]))), sweeps: 200, R, where }); if (tr[199] === 'X') c1++; }
    { const net = items(4); const tr = run(net, { held: new Set([0, 1, 2, 3].map((p) => cellOf(p, net.list[0][p]))), sweeps: 400, R, where }); const w = tr.filter((x) => x === 'X' || x === 'Y'); for (let i = 1; i < w.length; i++) if (w[i] !== w[i - 1]) c2++; }
    { const net = items(0), pl = places(); const tr = run(net, { cue: new Set(pl.map((p, i) => cellOf(p, net.list[i < 3 ? 0 : 1][p]))), sweeps: 200, R, where }); const k = tr.findIndex((x) => x !== 'mix'); c3 += k < 0 ? 200 : k; if (k >= 0) c3r++; }
    { const net = items(0), pl = places(); const held = new Set([...pl.slice(0, 2).map((p) => cellOf(p, net.list[0][p])), ...pl.slice(2, 4).map((p) => cellOf(p, net.list[1][p]))]); const tr = run(net, { held, start: [0], sweeps: 100, R, where }); if (tr[99] === 'X' || tr[99] === 'x') c4++; }
    { const net = items(0); const tr = run(net, { cue: new Set(net.members[0]), sweeps: 300, R, where }); if (tr[299] === 'X') c5++; }
  }
  say(` ${name.padEnd(26)} | ${pct(c1 / RUNS).padStart(4)}                            | ${(c2 / RUNS).toFixed(1).padStart(5)}                          | ${(c3 / RUNS).toFixed(0).padStart(4)} · ${pct(c3r / RUNS)}                                    | ${pct(c4 / RUNS).padStart(4)}                | ${pct(c5 / RUNS).padStart(4)}`);
}

// C227 · Stickiness. Standalone. See hypothesis.md.
// Six places × 12 symbols; ten stored items (assemblies with their own cells). X and Y differ at every place. Some places
// held with X's symbol, some with Y's, the rest free; start from X on, Y on or nothing; what is on after 100 sweeps?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, M = 10, CALL = 2, THETA = 1.5, THETA_A = 2.5, SWEEPS = 100, RUNS = 100, RECOVER = 0.05;
let seed = 37; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cellOf = (p, s) => p * A + s;

function makeItems() {
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), y = x.map((v) => (v + 1 + Math.floor(rnd() * (A - 1))) % A);
  const list = [x, y]; while (list.length < M) list.push(Array.from({ length: P }, () => Math.floor(rnd() * A)));
  const members = list.map((it) => it.map((s, p) => cellOf(p, s))), of = Array.from({ length: NS }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  return { list, members, of };
}
// returns the end state: which of X, Y (and others) have their cell on
function run(net, nx, ny, start, { T, BETA, RATE }) {
  const { list, members, of } = net, l = new Uint8Array(NS), a = new Uint8Array(M), tired = new Float64Array(M), held = new Set();
  const order = [...Array(P).keys()].sort(() => rnd() - 0.5), byPlace = new Array(P).fill(null);
  order.slice(0, nx).forEach((p) => (byPlace[p] = 0)); order.slice(nx, nx + ny).forEach((p) => (byPlace[p] = 1));
  for (let p = 0; p < P; p++) if (byPlace[p] !== null) { const i = cellOf(p, list[byPlace[p]][p]); l[i] = 1; held.add(i); }
  if (start !== null) { a[start] = 1; for (let p = 0; p < P; p++) if (byPlace[p] === null) l[cellOf(p, list[start][p])] = 1; }
  const units = [...Array(NS + M).keys()];
  for (let s = 0; s < SWEEPS; s++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NS) { if (held.has(u)) continue; let v = 0; for (const j of of[u]) if (a[j]) v += CALL; const p0 = Math.floor(u / A); for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== u && l[j]) v -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0; }
      else { const j = u - NS; let v = -tired[j]; for (const i of members[j]) v += l[i]; a[j] = rnd() < 1 / (1 + Math.exp(-(v - THETA_A) / T)) ? 1 : 0; }
    }
    for (let j = 0; j < M; j++) tired[j] = a[j] ? tired[j] + RATE : tired[j] * (1 - RECOVER);
  }
  if (a[0] && a[1]) return 'both'; if (a[0]) return 'X'; if (a[1]) return 'Y'; return a.some(Boolean) ? 'other' : 'nothing';
}

const COMPOSITIONS = [[4, 0], [3, 1], [2, 2], [1, 3], [0, 4], [2, 0], [1, 1], [0, 2], [0, 0]];
const SETTINGS = [
  ['baseline (temperature 0.1, exclusion 5, no tiring)', { T: 0.1, BETA: 5, RATE: 0 }],
  ['temperature 0.05', { T: 0.05, BETA: 5, RATE: 0 }], ['temperature 0.2', { T: 0.2, BETA: 5, RATE: 0 }], ['temperature 0.3', { T: 0.3, BETA: 5, RATE: 0 }],
  ['exclusion 3', { T: 0.1, BETA: 3, RATE: 0 }], ['exclusion 10', { T: 0.1, BETA: 10, RATE: 0 }],
  ['tiring 0.03', { T: 0.1, BETA: 5, RATE: 0.03 }],
];
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
say(`C227 · stickiness · ${P} places × ${A} symbols; ${M} stored items; X and Y differ at every place; ${RUNS} runs × ${SWEEPS} sweeps`);
say(`(composition = places held with X's symbol, places held with Y's; the rest free)`);
for (const [name, cfg] of SETTINGS) {
  say(`\n${name}`);
  let width = 0, effect = 0;
  for (const [nx, ny] of COMPOSITIONS) {
    const res = {}; for (const [lab, start] of [['from X', 0], ['from Y', 1], ['from nothing', null]]) { const c = new Map(); for (let r = 0; r < RUNS; r++) { const e = run(makeItems(), nx, ny, start, cfg); c.set(e, (c.get(e) || 0) + 1); } res[lab] = c; }
    const top = (c) => [...c].sort((x, y) => y[1] - x[1])[0][0];
    const differ = [...new Set([...res['from X'].keys(), ...res['from Y'].keys()])].reduce((s, k) => s + Math.abs((res['from X'].get(k) || 0) - (res['from Y'].get(k) || 0)), 0) / (2 * RUNS);
    effect += differ / COMPOSITIONS.length; if (top(res['from X']) === 'X' && top(res['from Y']) === 'Y') width++;
    const fmt = (c) => [...c].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pct(v / RUNS)}`).join(', ');
    say(`  (${nx}, ${ny})  from X: ${fmt(res['from X']).padEnd(30)} | from Y: ${fmt(res['from Y']).padEnd(30)} | from nothing: ${fmt(res['from nothing']).padEnd(30)} | history changes the outcome in ${pct(differ)}`);
  }
  say(`  → sticky across ${width} of ${COMPOSITIONS.length} compositions (X from X, Y from Y); history changes the outcome in ${pct(effect)} of runs on average`);
}

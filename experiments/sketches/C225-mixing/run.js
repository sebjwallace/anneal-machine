// C225 · Mixing. Standalone. See hypothesis.md.
// Six places × 12 symbols (C222's clean regime); 20 stored items, each an assembly with its own cell (on with 3 of 6
// members; calls each member). Cues made of parts of two or three items, given for one sweep (or held); what settles?
// node run.js
'use strict';
const P = 6, A = 12, NS = P * A, M = 20, CALL = 2, THETA = 1.5, THETA_A = 2.5, BETA = 5, SWEEPS = 200, RUNS = 200;
let T = 0.1;
let seed = 23; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const cellOf = (p, s) => p * A + s;

function items(shareXY) { // X and Y share `shareXY` places (the first ones); the other 18 are random
  const x = Array.from({ length: P }, () => Math.floor(rnd() * A)), y = x.map((v, p) => (p < shareXY ? v : (v + 1 + Math.floor(rnd() * (A - 1))) % A));
  const list = [x, y]; while (list.length < M) list.push(Array.from({ length: P }, () => Math.floor(rnd() * A)));
  return list;
}
function run(list, cue, hold) { // cue: array of [place, symbol]
  const members = list.map((it) => it.map((s, p) => cellOf(p, s))), of = Array.from({ length: NS }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  const l = new Uint8Array(NS), a = new Uint8Array(M), held = new Set(cue.map(([p, s]) => cellOf(p, s))); for (const i of held) l[i] = 1;
  const units = [...Array(NS + M).keys()], labels = [], strain = [];
  for (let sw = 0; sw < SWEEPS; sw++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < NS) { if (held.has(u) && (hold || sw === 0)) continue; let net = 0; for (const id of of[u]) if (a[id]) net += CALL; const p0 = Math.floor(u / A); for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== u && l[j]) net -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(net - THETA) / T)) ? 1 : 0; }
      else { const id = u - NS; let s = 0; for (const i of members[id]) s += l[i]; a[id] = rnd() < 1 / (1 + Math.exp(-(s - THETA_A) / T)) ? 1 : 0; }
    }
    const whole = members.map((m, id) => a[id] && m.every((i) => l[i]) && m.every((i) => { const p0 = Math.floor(i / A); for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== i && l[j]) return false; } return true; }));
    const onCells = [...a.keys()].filter((id) => a[id]);
    let label; if (whole[0]) label = 'X'; else if (whole[1]) label = 'Y'; else if (whole.some(Boolean)) label = 'other'; else if (onCells.length >= 2) label = 'mixture'; else if (onCells.length === 1) label = 'partial'; else label = 'nothing';
    // which assemblies are in a mixture (added after the first run, disclosed): X, Y, Z (the third item in situation 4), others
    const named = onCells.filter((id) => id < 3).map((id) => 'XYZ'[id]).sort(), mixOf = named.join('+') + (onCells.some((id) => id >= 3) ? (named.length ? '+' : '') + 'others' : '');
    labels.push(label === 'mixture' ? `mixture ${mixOf}` : label);
    let st = 0; for (let i = 0; i < NS; i++) { if (l[i]) continue; let on = 0; for (const id of of[i]) if (a[id]) on += CALL; if (on < THETA) continue; const p0 = Math.floor(i / A); let off = 0; for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== i && l[j]) off += BETA; } st += Math.min(on, off); }
    strain.push(st);
  }
  return { labels, strain };
}
function situation(name, makeCue, { share = 0, hold = false, three = false } = {}) {
  const ends = new Map(); let mixLife = 0, mixRuns = 0, mixStrain = 0, mixSweeps = 0, otherStrain = 0, otherSweeps = 0, lasted = 0;
  for (let r = 0; r < RUNS; r++) {
    const list = items(share), cue = makeCue(list), R = run(list, cue, hold), end = R.labels[SWEEPS - 1]; ends.set(end, (ends.get(end) || 0) + 1);
    let k = 0; while (k < SWEEPS && R.labels[k].startsWith('mixture')) k++; if (k > 0) { mixRuns++; mixLife += k; if (k === SWEEPS) lasted++; }
    R.labels.forEach((lb, i) => { if (lb.startsWith('mixture')) { mixStrain += R.strain[i]; mixSweeps++; } else if (lb === 'X' || lb === 'Y') { otherStrain += R.strain[i]; otherSweeps++; } });
  }
  const pct = (x) => `${Math.round(100 * x)}%`;
  say(`\n${name}`);
  say(`  settles to: ${[...ends].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pct(v / RUNS)}`).join(', ')}`);
  say(`  began as a mixture in ${pct(mixRuns / RUNS)} of runs${mixRuns ? `; it lasted ${(mixLife / mixRuns).toFixed(0)} sweeps on average, the whole run in ${pct(lasted / mixRuns)} of them` : ''}`);
  if (mixSweeps) say(`  strain while mixed ${(mixStrain / mixSweeps).toFixed(1)}; while X or Y is whole ${otherSweeps ? (otherStrain / otherSweeps).toFixed(1) : '–'}`);
}
const split = (nx) => (list) => { const pl = [...Array(P).keys()].sort(() => rnd() - 0.5); return pl.map((p, i) => [p, i < nx ? list[0][p] : list[1][p]]); };
const say = console.log;
say(`C225 · mixing · ${P} places × ${A} symbols; ${M} stored items; ${RUNS} runs × ${SWEEPS} sweeps; the cue is on for the first sweep only unless held`);
say(`(X, Y: the pair under test; "mixture": more than one assembly's cell on and none whole; "partial": one cell on, not whole)`);
situation('1a · split 3 + 3 (X and Y share no places), let go', split(3));
situation('1b · split 4 + 2, let go', split(4));
situation('1c · split 5 + 1, let go', split(5));
situation('2 · split 3 + 3, held', split(3), { hold: true });
situation('3 · X and Y share 2 places; cue: the shared 2, 2 of X\'s own, 2 of Y\'s own; let go', (list) => { const own = [2, 3, 4, 5].sort(() => rnd() - 0.5); return [[0, list[0][0]], [1, list[0][1]], [own[0], list[0][own[0]]], [own[1], list[0][own[1]]], [own[2], list[1][own[2]]], [own[3], list[1][own[3]]]]; }, { share: 2 });
situation('4 · three-way 2 + 2 + 2 (X, Y and a third item), let go', (list) => { const pl = [...Array(P).keys()].sort(() => rnd() - 0.5); return pl.map((p, i) => [p, list[Math.floor(i / 2)][p]]); }); // the third item is Z
for (const t of [0.05, 0.2, 0.3]) { T = t; situation(`5 · split 3 + 3, let go, temperature ${t}`, split(3)); }

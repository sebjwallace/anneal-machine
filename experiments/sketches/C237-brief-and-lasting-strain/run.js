// C237 · Brief and lasting strain. Standalone (C236's code with a duration rule and strain episodes recorded). See hypothesis.md.
// C234's four rhythms with competition between same-kind parts given, but no support links. Two parts on together for
// 10 sweeps in a row get a support link (once, for good). Different orders of showing; then C234's binding test.
// node run.js
'use strict';
const RULE = process.env.RULE || 'gate'; // gate (C236) | duration (learning held back only while strain is brief: < D sweeps in a row)
const D = Number(process.env.D || 30); const EPISODES = { handover: [], mistake: [] }; let TAG = null;
const P = 6, A = 12, NS = P * A, CALL = 2, THETA = 1.5, THETA_A = 2.5, RUNS = 50, T = 0.1, W = 1, C = 2, DWELL = RULE === 'dwell30' ? 30 : 10, PHASE = 1000, TEST = 2000;
let seed = 67; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // mulberry32
const cellOf = (p, s) => p * A + s, RIVAL = [[2], [3], [0], [1]], OBJ = [0, 0, 1, 1];
const PAIRS = [[0, 1, 'A1–B1', true], [2, 3, 'A2–B2', true], [0, 3, 'A1–B2', false], [2, 1, 'A2–B1', false]];
function makeParts() { return [0, 1, 2, 3].map(() => { const x = Array.from({ length: P }, () => Math.floor(rnd() * A)); return { members: x.map((s, p) => cellOf(p, s)), l: new Uint8Array(NS), a: 0, tired: rnd() * 2 }; }); }
function simulate(R, links, shown, sweeps, learn) { // shown: set of objects whose parts' evidence is held
  const sig = (v) => (rnd() < 1 / (1 + Math.exp(-v / T)) ? 1 : 0);
  R.forEach((r, k) => { const held = shown.has(OBJ[k]); r.held = new Set(held ? r.members.slice(0, 3) : []); for (let i = 0; i < NS; i++) r.l[i] = 0; for (const i of r.held) r.l[i] = 1; if (!held) r.a = 0; });
  const units = []; for (let k = 0; k < 4; k++) for (let u = 0; u <= NS; u++) units.push([k, u]);
  const together = new Map(), strainRun = [0, 0, 0, 0], count = { o1: 0, o2: 0, swapped: 0, all: 0 };
  for (let s = 0; s < sweeps; s++) {
    for (let q = units.length - 1; q > 0; q--) { const j = Math.floor(rnd() * (q + 1)); [units[q], units[j]] = [units[j], units[q]]; }
    for (const [k, u] of units) {
      const r = R[k];
      if (u < NS) { if (r.held.has(u)) continue; let v = r.members.includes(u) && r.a ? CALL : 0; const p0 = Math.floor(u / A); for (let q = 0; q < A; q++) { const j = p0 * A + q; if (j !== u && r.l[j]) v -= 5; } r.l[u] = sig(v - THETA); }
      else { let v = -r.tired; for (const i of r.members) v += r.l[i]; for (let o = 0; o < 4; o++) if (o !== k && links.has(`${Math.min(k, o)}-${Math.max(k, o)}`) && R[o].a) v += W; for (const o of RIVAL[k]) if (R[o].a) v -= C; r.a = sig(v - THETA_A); }
    }
    for (const r of R) r.tired = r.a ? r.tired + 0.03 : r.tired * 0.95;
    const linked = (x, y) => links.has(`${Math.min(x, y)}-${Math.max(x, y)}`);
    // a part calls its partners only while it is on, so it can be strained only while on (fixed after the first run, disclosed)
    const strained = (k) => R[k].a && [0, 1, 2, 3].some((o) => o !== k && linked(k, o) && !R[o].a && RIVAL[o].some((rv) => R[rv].a));
    for (let k = 0; k < 4; k++) { if (strained(k)) strainRun[k]++; else { if (strainRun[k] && learn && TAG) EPISODES[TAG].push(strainRun[k]); strainRun[k] = 0; } }
    const holds = (k) => strained(k) && (RULE === 'gate' || strainRun[k] < D);
    if (learn) for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) { const key = `${x}-${y}`; { if (RIVAL[x].includes(y)) continue; /* rival parts (same kind) are never linked */ const n = R[x].a && R[y].a && !(holds(x) || holds(y)) ? (together.get(key) || 0) + 1 : 0; together.set(key, n); if (n >= DWELL) links.add(key); } }
    const [a1, b1, a2, b2] = R.map((r) => r.a);
    if (a1 && b1 && !a2 && !b2) count.o1++; else if (a2 && b2 && !a1 && !b1) count.o2++; else if ((a1 && b2 && !a2 && !b1) || (a2 && b1 && !a1 && !b2)) count.swapped++; else if (a1 && b1 && a2 && b2) count.all++;
  }
  return count;
}
const SCHEDULES = [
  ['1 separately (object 1, then object 2)', [[[0]], [[1]]]],
  ['2 together only', [[[0, 1]], [[0, 1]]]],
  ['3 separately first, then together', [[[0]], [[1]], [[0, 1]], [[0, 1]]]],
  ['4 together first, then separately', [[[0, 1]], [[0, 1]], [[0]], [[1]]]],
];
const say = console.log, pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
say(`C237 · brief and lasting strain · rule: ${RULE}${RULE === 'duration' ? ` (D ${D})` : ''} · ${RUNS} runs; phases of ${PHASE} sweeps; forming: on together ${DWELL} sweeps in a row → a support link; then C234's test, both shown, ${TEST} sweeps, forming off`);
say(`\n  schedule                               | correct links (of 2) | wrong links (of 2) | test: object 1 · object 2 · swapped · all on | both objects get 10%+`);
for (const [name, phases] of SCHEDULES) {
  let corr = 0, wrong = 0; const t = { o1: 0, o2: 0, swapped: 0, all: 0 }; let both = 0;
  for (let r = 0; r < RUNS; r++) {
    const R = makeParts(), links = new Set();
    phases.forEach(([objs], i) => { TAG = name.startsWith('3') && objs.length === 2 ? 'handover' : name.startsWith('4') && objs.length === 1 ? 'mistake' : null; simulate(R, links, new Set(objs), PHASE, true); }); TAG = null;
    for (const [x, y, , ok] of PAIRS) if (links.has(`${Math.min(x, y)}-${Math.max(x, y)}`)) ok ? corr++ : wrong++;
    const c = simulate(R, links, new Set([0, 1]), TEST, false); for (const k in t) t[k] += c[k] / TEST / RUNS; if (c.o1 / TEST >= 0.1 && c.o2 / TEST >= 0.1) both++;
  }
  say(`  ${name.padEnd(38)} | ${(corr / RUNS).toFixed(2).padStart(10)}           | ${(wrong / RUNS).toFixed(2).padStart(9)}          | ${pct(t.o1)} · ${pct(t.o2)} · ${pct(t.swapped)} · ${pct(t.all)}       | ${both} of ${RUNS}`);
}
const hist = (arr) => { if (!arr.length) return 'none'; const s = [...arr].sort((a, b) => a - b), q = (f) => s[Math.floor(f * (s.length - 1))]; return `${arr.length} episodes; median ${q(0.5)}, middle half ${q(0.25)} to ${q(0.75)}, longest tenth from ${q(0.9)} sweeps`; };
say(`\nstrain episodes (sweeps in a row a part is strained): handovers (schedule 3, together phase): ${hist(EPISODES.handover)} · behind a wrong link (schedule 4, separate phase): ${hist(EPISODES.mistake)}`);

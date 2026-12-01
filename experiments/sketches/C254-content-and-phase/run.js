// C254 · Content and phase. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, R = 8, P = 60, A = 1, RATE = 0.25, TRIALS = 16, LOCKED = 0.3, APART = 0.1;
const CHANGE_AT = 800, BEFORE = [200, 800], AFTER = [1000, 1600];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const gap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };

const build = makeRandom(2000000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const sets = memories.map((m) => new Set(m));
const touches = (a, b) => memories[a].some((c) => sets[b].has(c));
const sub = buildSheet(memories, R);

// picks n memories sharing no cells with each other or with `avoid`
function pickApart(n, avoid, random) {
  const chosen = [];
  for (let guard = 0; guard < 10000 && chosen.length < n; guard++) { // iteration limit
    const c = random.below(M);
    if (chosen.includes(c) || avoid.includes(c)) continue;
    if ([...chosen, ...avoid].every((d) => !touches(c, d))) chosen.push(c);
  }
  return chosen;
}
const corner = (i, random) => { const m = memories[i], anchor = m[random.below(SIZE)]; return [...m].sort((a, b) => distance(a, anchor) - distance(b, anchor)).slice(0, SIZE / 3); };

const CONDITIONS = ['control', 'swap', 'add', 'remove', 're-cue', 'add a neighbour'];

function trial(condition, seed) {
  const random = makeRandom(seed);
  const [a, b, c, d] = pickApart(4, [], random);
  const extra = pickApart(1, [a, b, c, d], random)[0];
  const neighbours = [...memories.keys()].filter((i) => i !== a && touches(i, a) && ![b, c, d].some((x) => touches(i, x)));
  const neighbour = neighbours.length ? neighbours[random.below(neighbours.length)] : null;
  const cues = new Map([[a, corner(a, random)], [b, corner(b, random)], [c, corner(c, random)], [d, corner(d, random)]]);
  const recue = corner(d, random), extraCue = corner(extra, random), neighbourCue = neighbour !== null ? corner(neighbour, random) : null;
  const tracked = [a, b, c, d, extra, ...(neighbour !== null ? [neighbour] : [])];
  sub.clear();
  for (const cue of cues.values()) sub.hold(cue);
  const vec = [new Map(), new Map()]; // before, after: memory → {re, im, w}
  for (let s = 0; s < AFTER[1]; s++) {
    if (s === CHANGE_AT) {
      const release = (cells) => { for (const x of cells) sub.held[x] = 0; };
      if (condition === 'swap') { release(cues.get(d)); sub.hold(extraCue); }
      if (condition === 'add') sub.hold(extraCue);
      if (condition === 'remove') release(cues.get(d));
      if (condition === 're-cue') { release(cues.get(d)); sub.hold(recue); }
      if (condition === 'add a neighbour' && neighbourCue) sub.hold(neighbourCue);
    }
    const phase = (s % P) / P;
    sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell', tiring: { rate: RATE, recovery: 0.95 }, bias: A * Math.sin(2 * Math.PI * phase) });
    const w = s >= BEFORE[0] && s < BEFORE[1] ? 0 : s >= AFTER[0] ? 1 : -1;
    if (w < 0) continue;
    for (const i of tracked) {
      const cells = memories[i].filter((x) => !sub.held[x]); // a memory's free cells: those not held at this moment
      if (!cells.length) continue;
      const act = mean(cells.map((x) => sub.on[x]));
      const v = vec[w].get(i) || { re: 0, im: 0, w: 0 };
      v.re += act * Math.cos(2 * Math.PI * phase); v.im += act * Math.sin(2 * Math.PI * phase); v.w += act;
      vec[w].set(i, v);
    }
  }
  const pointOf = (w, i) => { const v = vec[w].get(i); if (!v || v.w === 0 || Math.hypot(v.re, v.im) / v.w < LOCKED) return null; return ((Math.atan2(v.im, v.re) / (2 * Math.PI)) + 1) % 1; };
  // which memories are cued after the change
  const after = { control: [a, b, c, d], swap: [a, b, c, extra], add: [a, b, c, d, extra], remove: [a, b, c], 're-cue': [a, b, c, d], 'add a neighbour': neighbour !== null ? [a, b, c, d, neighbour] : [a, b, c, d] }[condition];
  return { a, b, c, d, extra, neighbour, pointOf, after };
}

say(`C254 · content and phase · C253's condition (memories apart, tiring ${RATE}, rhythm A ${A}, P ${P}, r ${R}); four memories A–D cued; at sweep ${CHANGE_AT} the content changes; preferred point in the cycle before (${BEFORE.join('–')}) and after (${AFTER.join('–')}); ${TRIALS} trials`);
say(`moves are distances in the cycle (0 to 0.5), read for memories locked (≥ ${LOCKED}) before and after · spread after: average gap between locked memories, and pairs > ${APART} apart`);
say();
say(`  condition        | unchanged memories move (n) | the changed memory                        | spread after: gap · pairs apart`);
const started = Date.now();
for (const condition of CONDITIONS) {
  const moves = [], changed = [], gapsAfter = []; let apartPairs = 0;
  for (let t = 0; t < TRIALS; t++) {
    const r = trial(condition, 2010000 + t); // the same memories in trial t across conditions
    const unchanged = condition === 'add a neighbour' ? [r.b, r.c] : [r.a, r.b, r.c];
    for (const i of unchanged) { const p0 = r.pointOf(0, i), p1 = r.pointOf(1, i); if (p0 !== null && p1 !== null) moves.push(gap(p0, p1)); }
    if (condition === 're-cue' || condition === 'control') { const p0 = r.pointOf(0, r.d), p1 = r.pointOf(1, r.d); if (p0 !== null && p1 !== null) changed.push(gap(p0, p1)); }
    if (condition === 'swap') { const p0 = r.pointOf(0, r.d), p1 = r.pointOf(1, r.extra); if (p0 !== null && p1 !== null) changed.push(gap(p0, p1)); }
    if (condition === 'add a neighbour' && r.neighbour !== null) { const p0 = r.pointOf(0, r.a), p1 = r.pointOf(1, r.a), n1 = r.pointOf(1, r.neighbour); if (p0 !== null && p1 !== null) changed.push({ aMove: gap(p0, p1), neighbourToA: n1 !== null ? gap(n1, p1) : null }); }
    const pts = r.after.map((i) => r.pointOf(1, i)).filter((p) => p !== null);
    for (let x = 0; x < pts.length; x++) for (let y = x + 1; y < pts.length; y++) { const g = gap(pts[x], pts[y]); gapsAfter.push(g); if (g > APART) apartPairs++; }
  }
  let changedText = '–';
  if (condition === 'control') changedText = `D (unchanged) moves ${mean(changed).toFixed(3)} (n ${changed.length})`;
  if (condition === 're-cue') changedText = `D, re-cued, moves ${mean(changed).toFixed(3)} (n ${changed.length})`;
  if (condition === 'swap') changedText = `E after vs D before: ${mean(changed).toFixed(3)} (n ${changed.length})`;
  if (condition === 'add a neighbour') { const am = changed.map((x) => x.aMove), nb = changed.map((x) => x.neighbourToA).filter((x) => x !== null); changedText = `A moves ${mean(am).toFixed(3)}; neighbour to A ${nb.length ? mean(nb).toFixed(3) : '–'} (n ${am.length})`; }
  results.push({ condition, unchangedMove: mean(moves), n: moves.length, changed, gapAfter: mean(gapsAfter), apartAfter: gapsAfter.length ? apartPairs / gapsAfter.length : null });
  say(`  ${condition.padEnd(16)} | ${mean(moves).toFixed(3)} (${String(moves.length).padStart(2)})                 | ${changedText.padEnd(41)} | ${mean(gapsAfter).toFixed(3)} · ${gapsAfter.length ? pct(apartPairs / gapsAfter.length) : '   –'}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

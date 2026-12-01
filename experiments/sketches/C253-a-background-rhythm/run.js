// C253 · A background rhythm. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, CUED = 4, R = 8, SWEEPS = 1000, SKIP = 200, TRIALS = 8, LOCKED = 0.3, APART = 0.1;
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

const build = makeRandom(1900000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const sets = memories.map((m) => new Set(m));
const shares = (a, b) => memories[a].some((c) => sets[b].has(c));
const centre = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const centres = memories.map(centre);
const cd = (a, b) => { const dx = Math.min(Math.abs(centres[a][0] - centres[b][0]) % 64, 64 - Math.abs(centres[a][0] - centres[b][0]) % 64), dy = Math.min(Math.abs(centres[a][1] - centres[b][1]) % 64, 64 - Math.abs(centres[a][1] - centres[b][1]) % 64); return Math.hypot(dx, dy); };

// four memories: 'apart' (no two share a cell), or 'neighbours' (one and its three nearest)
function pickFour(kind, random) {
  const first = random.below(M);
  if (kind === 'neighbours') return [first, ...[...memories.keys()].filter((i) => i !== first).sort((a, b) => cd(a, first) - cd(b, first)).slice(0, CUED - 1)];
  const chosen = [first];
  for (let guard = 0; guard < 10000 && chosen.length < CUED; guard++) { // iteration limit
    const c = random.below(M);
    if (!chosen.includes(c) && chosen.every((d) => !shares(c, d) && !shares(d, c))) chosen.push(c);
  }
  return chosen;
}

// circular gap between two phases (in cycles, 0 to 0.5)
const gap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };

say(`C253 · a background rhythm · ${M} local memories of ${SIZE} cells; gates within r ${R} (t 0.5); temperature 0.25; no cap; four memories cued at once (corner thirds held); bias = A × sin(2π × sweep / P) added to every free cell's drive; ${SWEEPS} sweeps, read after ${SKIP}; ${TRIALS} trials`);
say(`locking: how strongly a memory's activity follows the rhythm (0 none, 1 on at one point only) · locked: memories with locking ≥ ${LOCKED} · phase gap: average gap between locked memories' preferred phases (share of a cycle; 0.5 = opposite) · apart: share of locked pairs more than ${APART} of a cycle apart · each on · on at once (of 4)`);
const started = Date.now();
const sub = buildSheet(memories, R);
for (const group of ['apart', 'neighbours']) {
  for (const rate of [0, 0.25]) {
    say();
    say(`${group}, tiring ${rate}:`);
    say(`    A |  P | locking | locked | phase gap | pairs apart | each on | on at once`);
    for (const P of [20, 60]) {
      for (const A of [0, 1, 2, 4]) {
        if (A === 0 && P === 60) continue; // no rhythm: period doesn't apply
        const random = makeRandom(1910000 + (group === 'apart' ? 0 : 5000) + Math.round(rate * 100)); // the same four memories across rhythms
        const acc = { locking: [], locked: 0, gaps: [], apartPairs: 0, pairs: 0, on: [], atOnce: 0 };
        for (let t = 0; t < TRIALS; t++) {
          const four = pickFour(group, random);
          const cues = [], frees = [];
          for (const i of four) {
            const m = memories[i], anchor = m[random.below(SIZE)];
            const byD = [...m].sort((a, b) => distance(a, anchor) - distance(b, anchor));
            cues.push(...byD.slice(0, SIZE / 3)); frees.push(byD.slice(SIZE / 3));
          }
          const heldSet = new Set(cues);
          const freeLists = frees.map((f) => f.filter((c) => !heldSet.has(c)));
          sub.clear(); sub.hold(cues);
          const vec = freeLists.map(() => ({ re: 0, im: 0, w: 0 })), onSum = freeLists.map(() => 0);
          for (let s = 0; s < SWEEPS; s++) {
            const phase = (s % P) / P;
            sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell', tiring: rate ? { rate, recovery: 0.95 } : null, bias: A ? A * Math.sin(2 * Math.PI * phase) : 0 });
            if (s < SKIP) continue;
            let atOnce = 0;
            freeLists.forEach((f, i) => {
              const a = f.length ? mean(f.map((c) => sub.on[c])) : 0;
              vec[i].re += a * Math.cos(2 * Math.PI * phase); vec[i].im += a * Math.sin(2 * Math.PI * phase); vec[i].w += a;
              onSum[i] += a; if (a >= 0.25) atOnce++;
            });
            acc.atOnce += atOnce / (SWEEPS - SKIP) / TRIALS;
          }
          const lockedPhases = [];
          vec.forEach((v, i) => {
            const L = v.w > 0 ? Math.hypot(v.re, v.im) / v.w : 0;
            acc.locking.push(L);
            acc.on.push(onSum[i] / (SWEEPS - SKIP));
            if (A && L >= LOCKED) { lockedPhases.push(((Math.atan2(v.im, v.re) / (2 * Math.PI)) + 1) % 1); acc.locked++; }
          });
          for (let a = 0; a < lockedPhases.length; a++) for (let b = a + 1; b < lockedPhases.length; b++) {
            const g = gap(lockedPhases[a], lockedPhases[b]); acc.gaps.push(g); acc.pairs++; if (g > APART) acc.apartPairs++;
          }
        }
        const e = { group, rate, A, P, locking: mean(acc.locking), lockedShare: acc.locked / (TRIALS * CUED), gap: acc.gaps.length ? mean(acc.gaps) : null, apart: acc.pairs ? acc.apartPairs / acc.pairs : null, pairs: acc.pairs, on: mean(acc.on), atOnce: acc.atOnce };
        results.push(e);
        say(`  ${String(A).padStart(3)} | ${A ? String(P).padStart(2) : ' –'} | ${e.locking.toFixed(2).padStart(7)} | ${pct(e.lockedShare)}   | ${e.gap === null ? '        –' : e.gap.toFixed(2).padStart(9)} | ${e.apart === null ? '          –' : (pct(e.apart) + ` of ${e.pairs}`).padStart(11)} | ${pct(e.on)}    | ${e.atOnce.toFixed(1).padStart(10)}`);
      }
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

// ── Check added after the first run (disclosed): with tiring and a weak slow rhythm (A 1, P 60), memories apart locked
// at different preferred phases. Are those phases a stable property of each memory in a run, or noise? Longer runs
// (1,800 sweeps), each memory's preferred phase measured in the first half (200–1,000) and second half (1,000–1,800):
// how far a memory's own phase moves between halves, against how far apart different memories' phases are.
if (process.env.CHECK) {
  out.length = 0;
  say(`C253 check (added after the first run) · apart, tiring 0.25, P 60; 1,800 sweeps; preferred phase in the first and second halves`);
  say(`   A | memories locked in both halves | own drift between halves (mean) | gap between different memories (mean, second half) | pairs > 0.1 apart`);
  for (const A of [1, 2, 4]) {
    const random = makeRandom(1920000 + A);
    const drifts = [], gaps = []; let lockedBoth = 0, total = 0, apartPairs = 0;
    for (let t = 0; t < 16; t++) {
      const four = pickFour('apart', random), cues = [], frees = [];
      for (const i of four) { const m = memories[i], anchor = m[random.below(SIZE)]; const byD = [...m].sort((a, b) => distance(a, anchor) - distance(b, anchor)); cues.push(...byD.slice(0, SIZE / 3)); frees.push(byD.slice(SIZE / 3)); }
      sub.clear(); sub.hold(cues);
      const halves = [frees.map(() => ({ re: 0, im: 0, w: 0 })), frees.map(() => ({ re: 0, im: 0, w: 0 }))];
      for (let s = 0; s < 1800; s++) {
        const phase = (s % 60) / 60;
        sub.sweep(random, { t: 0.5, beta: 0, temperature: 0.25, exclusion: 'byCell', tiring: { rate: 0.25, recovery: 0.95 }, bias: A * Math.sin(2 * Math.PI * phase) });
        if (s < 200) continue;
        const h = s < 1000 ? 0 : 1;
        frees.forEach((f, i) => { const a = mean(f.map((c) => sub.on[c])); halves[h][i].re += a * Math.cos(2 * Math.PI * phase); halves[h][i].im += a * Math.sin(2 * Math.PI * phase); halves[h][i].w += a; });
      }
      const ph = (v) => (v.w > 0 && Math.hypot(v.re, v.im) / v.w >= LOCKED ? ((Math.atan2(v.im, v.re) / (2 * Math.PI)) + 1) % 1 : null);
      const second = [];
      frees.forEach((_, i) => { total++; const a = ph(halves[0][i]), b = ph(halves[1][i]); if (a !== null && b !== null) { lockedBoth++; drifts.push(gap(a, b)); second.push(b); } });
      for (let a = 0; a < second.length; a++) for (let b = a + 1; b < second.length; b++) { const g = gap(second[a], second[b]); gaps.push(g); if (g > APART) apartPairs++; }
    }
    say(`  ${String(A).padStart(2)} | ${lockedBoth} of ${total}                       | ${mean(drifts).toFixed(3)}                           | ${mean(gaps).toFixed(3)}                                              | ${pct(apartPairs / gaps.length)} of ${gaps.length}`);
  }
  fs.writeFileSync(path.join(__dirname, 'out-check.txt'), out.join('\n') + '\n');
}

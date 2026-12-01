// C243 · Shared structure in families. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { buildLayout } = require('./experience.js');

const P = 6, A = 12, K = 64, S = 4, FAMILIES = 8, RUNS = 10, TRIALS = 50, SWEEPS = 40;
const DYNAMICS = { theta: 1.5 * S, beta: 3, temperature: 0.1 * S, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const places = [...Array(P).keys()];

function oneRun(seed, c, N, lambda, temperature = 0.1) {
  const dynamics = { ...DYNAMICS, temperature: temperature * S };
  const random = makeRandom(seed);
  const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
  // families: a core (c places, fixed symbols) and N members, each the core plus random symbols elsewhere
  const families = Array.from({ length: FAMILIES }, () => {
    const corePlaces = random.choose(places, c), core = places.map(() => random.below(A));
    const members = Array.from({ length: N }, () => places.map((p) => (corePlaces.includes(p) ? core[p] : random.below(A))));
    return { corePlaces, members, cells: new Array(N) };
  });
  const shows = families.flatMap((f, fi) => f.members.map((_, mi) => [fi, mi]));
  for (const [fi, mi] of random.shuffle(shows)) families[fi].cells[mi] = layout.form(families[fi].members[mi], 'weighted', S, random, lambda);

  // who uses each cell: family and member
  const users = new Map();
  families.forEach((f, fi) => f.cells.forEach((cs, mi) => cs.flat().forEach((cell) => { if (!users.has(cell)) users.set(cell, []); users.get(cell).push([fi, mi]); })));

  let sets = 0, columns = 0, groupSum = 0, coreCells = 0, leaked = 0;
  families.forEach((f, fi) => {
    for (const p of f.corePlaces) {
      const used = new Set(f.cells.flatMap((cs) => cs[p]));
      sets += used.size / S; columns++;
      for (const cell of used) {
        const u = users.get(cell);
        groupSum += u.filter(([g]) => g === fi).length; coreCells++;
        if (u.some(([g]) => g !== fi)) leaked++;
      }
    }
  });

  // recall: a member's own cells written at all but one of its varying places; read the core places and the left-out one
  let clean = 0, blurred = 0, wrong = 0;
  for (let t = 0; t < TRIALS; t++) {
    const f = families[random.below(FAMILIES)], mi = random.below(N), member = f.members[mi], cells = f.cells[mi];
    const varying = places.filter((p) => !f.corePlaces.includes(p)), left = varying[random.below(varying.length)];
    layout.showCells(cells.map((cs, p) => (varying.includes(p) && p !== left ? cs : null)));
    for (let s = 0; s < SWEEPS; s++) layout.sub.sweep(random, dynamics);
    let isBlurred = false, isWrong = false;
    for (const p of [...f.corePlaces, left]) {
      const on = layout.symbolsOn(p);
      if (on.length > 1) isBlurred = true;
      else if (on.length === 0 || on[0].symbol !== member[p]) isWrong = true;
    }
    if (isBlurred) blurred++; else if (isWrong) wrong++; else clean++;
  }
  return { sets: sets / columns, group: groupSum / coreCells, leak: leaked / coreCells, clean: clean / TRIALS, blurred: blurred / TRIALS, wrong: wrong / TRIALS };
}

say(`C243 · shared structure in families · ${P} places × ${A} symbols, columns of ${K} cells, s ${S}; ${FAMILIES} families per run, each a core of c places and N members; all members shown once, interleaved, with forming: drive = support − λ × refused; ${RUNS} runs per setting`);
say(`shared part: separate cell sets the family uses in each core column (1 = one shared set, N = none shared) · group: members per core cell · leak: core cells also used by another family · recall: a member from its own cells at all but one varying place (clean / blurred / wrong or missing)`);
const started = Date.now();
for (const c of [3, 4]) {
  say();
  say(`core of ${c} places:`);
  say(`   λ    |  N | shared part (sets, of N) | group | leak | recall: clean / blurred / wrong`);
  for (const lambda of [1, 0.75, 0.5, 0.25, 0]) {
    for (const N of [2, 4, 8, 16]) {
      const acc = { sets: 0, group: 0, leak: 0, clean: 0, blurred: 0, wrong: 0 };
      for (let r = 0; r < RUNS; r++) {
        const res = oneRun(600000 + 10000 * c + 1000 * Math.round(lambda * 4) + 10 * N + r, c, N, lambda);
        for (const k in acc) acc[k] += res[k] / RUNS;
      }
      results.push({ c, lambda, N, ...acc });
      say(`  ${lambda.toFixed(2).padStart(5)} | ${String(N).padStart(2)} | ${acc.sets.toFixed(1).padStart(5)} of ${String(N).padStart(2)}              | ${acc.group.toFixed(1).padStart(5)} | ${pct(acc.leak)} | ${pct(acc.clean)} / ${pct(acc.blurred)} / ${pct(acc.wrong)}`);
    }
  }
}
// Check added after the first run (disclosed): recall blurred even where members barely shared cells (λ 1, core of 3,
// 16 members: 78% blurred at a group size of 2.2). Is the blur from shared cells, or from noise filling the core places
// (gaps), as in C241? The same runs, recall only, at two cooler temperatures. Structure is identical (same seeds).
say();
say(`check (added after the first run): recall clean / blurred at three temperatures, same substrates`);
say(`   c |   λ  |  N | group | T 0.1 s         | T 0.05 s        | T 0.025 s`);
for (const [c, lambda, N] of [[3, 1, 4], [3, 1, 16], [3, 0.5, 16], [4, 1, 2], [4, 1, 16], [4, 0.5, 4]]) {
  const cells = [0.1, 0.05, 0.025].map((t) => {
    const acc = { group: 0, clean: 0, blurred: 0 };
    for (let r = 0; r < RUNS; r++) { const res = oneRun(600000 + 10000 * c + 1000 * Math.round(lambda * 4) + 10 * N + r, c, N, lambda, t); for (const k in acc) acc[k] += res[k] / RUNS; }
    return acc;
  });
  say(`   ${c} | ${lambda.toFixed(2)} | ${String(N).padStart(2)} | ${cells[0].group.toFixed(1).padStart(5)} | ${cells.map((a) => `${pct(a.clean)} / ${pct(a.blurred)}`.padEnd(15)).join(' | ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

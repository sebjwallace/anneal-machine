// C239 · Forming at scale. See hypothesis.md.
// node run.js            → both parts (a few minutes)
// PART=A node run.js     → one part (A or B)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { ARMS, buildLayout } = require('./experience.js');

const S = 4, SWEEPS = 60;
const DYNAMICS = { theta: 1.5 * S, beta: 3, temperature: 0.1 * S, exclusion: 'byCell' }; // C238's better arm
const FIRST = 0, SECOND = 1, RESULT = 2;
const out = [], results = {};
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

function ordinarySums() {
  const sums = [];
  for (let a = 0; a <= 9; a++) for (let b = 0; a + b <= 9; b++) sums.push([a, b, a + b]);
  return sums;
}
function clockSums(base) {
  const sums = [];
  for (let a = 0; a < base; a++) for (let b = 0; b < base; b++) sums.push([a, b, (a + b) % base]);
  return sums;
}

// ── Part A: sums ──

// every sum shown once in a random order, with forming; returns each sum's cells
function learn(layout, sums, arm, random) {
  const cells = new Array(sums.length);
  for (const i of random.shuffle([...sums.keys()])) cells[i] = layout.form(sums[i], arm, S, random);
  return cells;
}

// how evenly cells are used: share used by no sum, and by more than one
function usage(layout, sumCells) {
  const uses = new Int32Array(layout.sub.size);
  for (const perPlace of sumCells) for (const cells of perPlace) for (const cell of cells) uses[cell]++;
  let unused = 0, shared = 0;
  for (const u of uses) { if (u === 0) unused++; if (u > 1) shared++; }
  return { unused: unused / uses.length, shared: shared / uses.length };
}

// "a + b = ?" held, forming off (C238's test)
function ask(layout, [a, b, c], own, random) {
  const { sub } = layout;
  layout.show([a, b, null]);
  let strays = 0;
  for (let cell = 0; cell < sub.size; cell++) {
    if (sub.cellPlace[cell] === RESULT && !own.includes(cell) && sub.support[cell] >= DYNAMICS.theta) {
      // a stray only if it sits in a wrong digit's column
      if (!layout.cellsOf(RESULT, c).includes(cell)) strays++;
    }
  }
  for (let sweep = 0; sweep < SWEEPS; sweep++) sub.sweep(random, DYNAMICS);
  const on = layout.symbolsOn(RESULT);
  const outcome = on.length === 0 ? 'nothing' : on.length > 1 ? 'blurred' : on[0].symbol === c ? 'right' : 'wrong';
  return { outcome, strays };
}

function partA() {
  say(`Part A · sums · each shown once in a random order with forming, then "a + b = ?" held for ${SWEEPS} sweeps with forming off; s ${S}; exclusion by cell (C238)`);
  say(`strays = result cells in wrong digits the page alone calls (mean per question); unused / shared = share of all cells used by no sum / by more than one`);
  const SETTINGS = [
    ...[16, 32, 64, 128].map((K) => ({ name: 'ordinary 55', digits: 10, sums: ordinarySums(), K, substrates: 3, runs: 4, sample: null })),
    ...[32, 64, 128, 256].map((K) => ({ name: 'clock 400', digits: 20, sums: clockSums(20), K, substrates: 2, runs: 3, sample: 100 })),
    ...[64, 128, 256].map((K) => ({ name: 'clock 1600', digits: 40, sums: clockSums(40), K, substrates: 2, runs: 3, sample: 100 })),
  ];
  results.A = [];
  say();
  say(`  sums        |   K | ${ARMS.map((a) => `${a.padEnd(6)}: right · strays · unused · shared`).join(' | ')}`);
  for (const setting of SETTINGS) {
    const row = [];
    for (const arm of ARMS) {
      const tally = { right: 0, wrong: 0, blurred: 0, nothing: 0 };
      let strays = 0, questions = 0, unused = 0, shared = 0;
      for (let n = 0; n < setting.substrates; n++) {
        const random = makeRandom(100000 + 1000 * setting.digits + 10 * setting.K + n); // the same seed for every arm
        const layout = buildLayout({ places: 3, symbols: setting.digits, cellsPerColumn: setting.K });
        const sumCells = learn(layout, setting.sums, arm, random);
        const u = usage(layout, sumCells);
        unused += u.unused / setting.substrates; shared += u.shared / setting.substrates;
        const picks = setting.sample ? random.choose([...setting.sums.keys()], setting.sample) : [...setting.sums.keys()];
        for (const i of picks) for (let r = 0; r < setting.runs; r++) {
          const res = ask(layout, setting.sums[i], sumCells[i][RESULT], random);
          tally[res.outcome]++; strays += res.strays; questions++;
        }
      }
      const entry = { arm, ...Object.fromEntries(Object.entries(tally).map(([k, v]) => [k, v / questions])), strays: strays / questions, unused, shared };
      row.push(entry);
      results.A.push({ sums: setting.name, K: setting.K, ...entry });
    }
    say(`  ${setting.name.padEnd(11)} | ${String(setting.K).padStart(3)} | ${row.map((e) => `${pct(e.right)} · ${e.strays.toFixed(2).padStart(5)} · ${pct(e.unused)} · ${pct(e.shared)}`.padEnd(38)).join(' | ')}`);
    const odd = row.filter((e) => e.blurred + e.nothing > 0.01).map((e) => `${e.arm}: blurred ${pct(e.blurred).trim()}, nothing ${pct(e.nothing).trim()}`);
    if (odd.length) say(`                      (${odd.join('; ')})`);
  }
}

// ── Part B: similar experiences ──

function partB() {
  const P = 6, A = 12, K = 64, PAIRS = 300;
  say();
  say(`Part B · similar experiences · ${P} places × ${A} symbols, columns of ${K} cells, s ${S}; pairs sharing p places, shown one after the other in a fresh substrate, ${PAIRS} pairs per p and arm`);
  say(`overlap = in the shared columns, the share of the second's cells that are the first's (chance ${Math.round(100 * S / K)}%); merged = share of pairs where all of them are`);
  say();
  say(`  shared places | ${ARMS.map((a) => `${a}: overlap (merged)`.padEnd(26)).join(' | ')}`);
  results.B = [];
  for (let p = 0; p <= 5; p++) {
    const row = [];
    for (const arm of ARMS) {
      const random = makeRandom(200000 + p); // the same pairs for every arm
      let overlap = 0, merged = 0, counted = 0;
      for (let t = 0; t < PAIRS; t++) {
        const x = Array.from({ length: P }, () => random.below(A)), y = [...x];
        const differ = random.choose([...Array(P).keys()], P - p);
        for (const place of differ) y[place] = (x[place] + 1 + random.below(A - 1)) % A;
        const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
        const cx = layout.form(x, arm, S, random), cy = layout.form(y, arm, S, random);
        const sharedPlaces = [...Array(P).keys()].filter((place) => !differ.includes(place));
        if (!sharedPlaces.length) continue;
        let same = 0, total = 0;
        for (const place of sharedPlaces) { for (const cell of cy[place]) { total++; if (cx[place].includes(cell)) same++; } }
        overlap += same / total; if (same === total) merged++; counted++;
      }
      const entry = counted ? { arm, overlap: overlap / counted, merged: merged / counted } : { arm, overlap: null, merged: null };
      row.push(entry);
      results.B.push({ p, ...entry });
    }
    say(`  ${p} of 6         | ${row.map((e) => (e.overlap === null ? '  (nothing shared)' : `${pct(e.overlap)} (${pct(e.merged).trim()})`).padEnd(26)).join(' | ')}`);
  }
}

const PART = process.env.PART || 'AB';
say(`C239 · forming at scale · lab substrate (lab/, C238's with bonds addable after seal); arms: ${ARMS.join(', ')}`);
say();
const started = Date.now();
if (PART.includes('A')) partA();
if (PART.includes('B')) partB();
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
const suffix = PART === 'AB' ? '' : `-${PART}`;
fs.writeFileSync(path.join(__dirname, `out${suffix}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results${suffix}.json`), JSON.stringify(results, null, 1));

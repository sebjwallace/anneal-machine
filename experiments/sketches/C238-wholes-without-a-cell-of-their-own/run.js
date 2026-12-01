// C238 · Wholes without a cell of their own. See hypothesis.md; changes after the first run are listed in findings.md.
// node run.js            → all three parts (about four minutes)
// PART=A node run.js     → one part (A, B or C)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { ordinarySums, clockSums, buildArithmetic } = require('./arithmetic.js');

const SWEEPS = Number(process.env.SWEEPS || 60), READ_FROM = SWEEPS / 2; // readings over the last half
// SWEEPS=600 PART=B node run.js → Part B with holds ten times longer (a check added after the first run, disclosed)
const FIRST = 0, SECOND = 1, RESULT = 2;
// C216's dynamics in units of s: θ = 1.5 s, T = 0.1 s. Exclusion, as designed: β = 3 s per rival digit with any cell on
// at the place ('byColumn'). Added after the first run (disclosed): β = 3 per rival CELL on ('byCell'), so a rival digit
// with a whole sum's s cells on weighs the same 3 s, but a single stray cell weighs 3.
const EXCLUSIONS = ['byColumn', 'byCell'];
const dynamicsFor = (s, exclusion) => ({ theta: 1.5 * s, beta: exclusion === 'byCell' ? 3 : 3 * s, temperature: 0.1 * s, exclusion });

// cells at the result place, in a wrong digit's column, that the page alone already calls: cells that by chance belong
// both to a sum "a + something" and to a sum "something + b" (added after the first run, disclosed)
function coincidences(arith, [a, b, c], theta) {
  const { sub } = arith;
  sub.clear();
  arith.write(FIRST, a);
  arith.write(SECOND, b);
  let count = 0;
  for (let cell = 0; cell < sub.size; cell++) {
    const { place, digit } = arith.whereIs(cell);
    if (place === RESULT && digit !== c && sub.support[cell] >= theta) count++;
  }
  return count;
}

const say = (line = '') => { console.log(line); out.push(line); };
const out = [], results = {};
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

// holds "a + b = ?" for SWEEPS sweeps; returns how the result place ended
function ask(arith, [a, b, c], sumIndex, random, dynamics) {
  const { sub } = arith;
  sub.clear();
  arith.write(FIRST, a);
  arith.write(SECOND, b);
  for (let sweep = 0; sweep < SWEEPS; sweep++) sub.sweep(random, dynamics);
  const on = arith.digitsOn(RESULT);
  const own = arith.sumCells[sumIndex][RESULT];
  const ownRecalled = own.filter((cell) => sub.on[cell]).length / own.length;
  let outcome;
  if (on.length === 0) outcome = 'nothing';
  else if (on.length > 1) outcome = 'blurred';
  else outcome = on[0].digit === c ? 'right' : 'wrong';
  return { outcome, ownRecalled, answer: on.length === 1 ? on[0].digit : null };
}

// ── Part A: can it add? ──
function partA() {
  const SUBSTRATES = 3, RUNS = 4, sums = ordinarySums();
  say(`Part A · can it add? · the 55 sums with results up to 9 · "a + b = ?" held; ${SUBSTRATES} substrates × ${RUNS} runs per sum (${sums.length * SUBSTRATES * RUNS} questions per setting), ${SWEEPS} sweeps; θ 1.5 s, T 0.1 s, β 3 s`);
  say(`K = cells per column, s = cells per column in each sum. K = s = 1 is C217's pair-bond substrate.`);
  say();
  results.A = [];
  for (const exclusion of EXCLUSIONS) {
  say();
  say(`  exclusion ${exclusion}${exclusion === 'byCell' ? ' (added after the first run)' : ' (as designed)'}; "stray" = result cells in wrong digits already called by the page alone (mean per question), and the right-answer rate a first-come race between s right cells and those strays would give`);
  say(`   K |  s | cells | bonds  | right | wrong | blurred | nothing | own result cells on | strays · race | "2+3=?" answers`);
  for (const K of [1, 2, 4, 8, 16, 32, 64, 128]) {
    for (const s of [1, 2, 4, 8]) {
      if (s > K) continue;
      const dynamics = dynamicsFor(s, exclusion), tally = { right: 0, wrong: 0, blurred: 0, nothing: 0 }, twoPlusThree = new Map();
      let own = 0, questions = 0, cells = 0, bonds = 0, strays = 0, race = 0;
      for (let n = 0; n < SUBSTRATES; n++) {
        const random = makeRandom(1000 * K + 10 * s + n);
        const arith = buildArithmetic({ digits: 10, sums, cellsPerColumn: K, cellsPerSum: s, random });
        cells = arith.sub.size; bonds += arith.sub.bondCount() / SUBSTRATES;
        sums.forEach((sum, i) => {
          const f = coincidences(arith, sum, dynamics.theta);
          strays += f / sums.length / SUBSTRATES; race += s / (s + f) / sums.length / SUBSTRATES;
          for (let r = 0; r < RUNS; r++) {
            const res = ask(arith, sum, i, random, dynamics);
            tally[res.outcome]++; own += res.ownRecalled; questions++;
            if (sum[0] === 2 && sum[1] === 3) { const key = res.outcome === 'blurred' ? 'blurred' : res.outcome === 'nothing' ? 'nothing' : String(res.answer); twoPlusThree.set(key, (twoPlusThree.get(key) || 0) + 1); }
          }
        });
      }
      const share = (k) => tally[k] / questions;
      const tpt = [...twoPlusThree].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ×${v}`).join(', ');
      say(`  ${String(K).padStart(3)} | ${String(s).padStart(2)} | ${String(cells).padStart(5)} | ${String(Math.round(bonds)).padStart(6)} | ${pct(share('right'))}  | ${pct(share('wrong'))}  |  ${pct(share('blurred'))}   |  ${pct(share('nothing'))}   |        ${pct(own / questions)}         | ${strays.toFixed(1).padStart(5)} · ${pct(race)} | ${tpt}`);
      results.A.push({ exclusion, K, s, cells, bonds: Math.round(bonds), strays, race, ...Object.fromEntries(Object.keys(tally).map((k) => [k, share(k)])), ownRecalled: own / questions, twoPlusThree: Object.fromEntries(twoPlusThree) });
    }
  }
  }
}

// ── Part B: strain ──
// holds a page; returns strain (in sums' worth) by place and digit, averaged over the last sweeps, and the result
function strainOn(arith, page, random, dynamics, s) {
  const { sub } = arith;
  sub.clear();
  page.forEach((digit, place) => { if (digit !== null) arith.write(place, digit); });
  const where = new Map();
  let total = 0;
  for (let sweep = 0; sweep < SWEEPS; sweep++) {
    sub.sweep(random, dynamics);
    if (sweep < READ_FROM) continue;
    for (const cell of sub.strainedCells(dynamics.theta)) {
      const { place, digit } = arith.whereIs(cell);
      const key = `${['first', 'second', 'result'][place]} "${digit}"`;
      where.set(key, (where.get(key) || 0) + 1 / s);
      total += 1 / s;
    }
  }
  const sweeps = SWEEPS - READ_FROM;
  const on = arith.digitsOn(RESULT);
  // other sums: the share of their own result cells on at the end (added after the first run, disclosed). A sum that
  // disagrees with the page can't be whole (its page cells are refused), so its result cells are what can show it waking.
  const wholes = [];
  arith.sumCells.forEach((cells, i) => {
    const [a, b, c] = arith.sums[i];
    if (a === page[0] && b === page[1]) return;
    const share = cells[RESULT].filter((cell) => sub.on[cell]).length / cells[RESULT].length;
    if (share > 0) wholes.push([`${a}+${b}=${c}`, share]);
  });
  return { wholes, total: total / sweeps, where: new Map([...where].map(([k, v]) => [k, v / sweeps])), result: on.length === 1 ? String(on[0].digit) : on.length ? 'blurred' : 'nothing' };
}

function partB() {
  const SUBSTRATES = 10, RUNS = 5; // first run: 50 runs on one substrate (disclosed)
  const correct = ordinarySums();
  const miscalibrated = correct.map(([a, b, c]) => (a === 2 && b === 3 ? [2, 3, 4] : [a, b, c]));
  const PAGES = [
    ['1 "2+3=?"', 'with "2+3=4"', miscalibrated, [2, 3, null]],
    ['2 "2+3=5" held', 'with "2+3=4"', miscalibrated, [2, 3, 5]],
    ['3 "2+3=?"', 'correct', correct, [2, 3, null]],
    ['4 "4+1=?" (never uses the fault)', 'with "2+3=4"', miscalibrated, [4, 1, null]],
  ];
  say();
  const N = SUBSTRATES * RUNS;
  say(`Part B · strain · ${SUBSTRATES} substrates × ${RUNS} runs per page and setting, ${SWEEPS} sweeps; strain in sums' worth (called-and-refused cells ÷ s), averaged over the last ${SWEEPS - READ_FROM} sweeps`);
  say(`(C217, one cell per digit with a cell per sum: page 1 strained 4.4, on first "1" and second "2"; page 2 strained 2.5, on result "4"; page 3, 1.5 (noise); page 4, 0.46.)`);
  say(`"other sums' result cells on" = for sums other than the one asked, the share of their own result cells on at the end (mean over runs; 0.10 or more shown)`);
  results.B = [];
  for (const exclusion of EXCLUSIONS) for (const [K, s] of [[1, 1], [4, 4], [16, 4], [64, 4], [128, 4]]) {
    const dynamics = dynamicsFor(s, exclusion);
    say();
    say(`  exclusion ${exclusion}, K ${K}, s ${s}:`);
    for (const [name, substrate, sums, page] of PAGES) {
      let total = 0; const where = new Map(), ends = new Map(), wholes = new Map();
      for (let n = 0; n < SUBSTRATES; n++) {
        const random = makeRandom(7000 + 10 * K + n);
        const arith = buildArithmetic({ digits: 10, sums, cellsPerColumn: K, cellsPerSum: s, random });
        for (let r = 0; r < RUNS; r++) {
          const res = strainOn(arith, page, random, dynamics, s);
          total += res.total / N;
          for (const [k, v] of res.where) where.set(k, (where.get(k) || 0) + v / N);
          ends.set(res.result, (ends.get(res.result) || 0) + 1);
          for (const [w, share] of res.wholes) wholes.set(w, (wholes.get(w) || 0) + share);
        }
      }
      const top = [...where].sort((x, y) => y[1] - x[1]).filter(([, v]) => v >= 0.05).slice(0, 6).map(([k, v]) => `${k} ${v.toFixed(2)}`).join(', ') || 'none';
      const endText = page[2] === null ? [...ends].sort((x, y) => y[1] - x[1]).slice(0, 4).map(([k, v]) => `${k} ${pct(v / N).trim()}`).join(', ') : '(held)';
      const wholeText = [...wholes].sort((x, y) => y[1] - x[1]).filter(([, v]) => v / N >= 0.1).slice(0, 4).map(([k, v]) => `"${k}" ${(v / N).toFixed(2)}`).join(', ') || 'none';
      say(`    ${name.padEnd(34)} ${substrate.padEnd(13)} | strain ${total.toFixed(2).padStart(5)} | result: ${endText.padEnd(24)} | strain on: ${top} | other sums' result cells on: ${wholeText}`);
      results.B.push({ exclusion, K, s, page: name, substrate, strain: total, where: Object.fromEntries(where), ends: Object.fromEntries(ends), wholes: Object.fromEntries(wholes) });
    }
  }
}

// ── Part C: load ──
function partC() {
  const SAMPLE = 100, RUNS = 3;
  say();
  say(`Part C · load · clock sums (every a + b, wrapping round at B): B × B sums, each column shared by B sums; ${SAMPLE} sums sampled × ${RUNS} runs, ${SWEEPS} sweeps`);
  say();
  say(`   exclusion | B  | sums | K   | s | cells | right | wrong | blurred | nothing | own result cells on`);
  results.C = [];
  for (const exclusion of EXCLUSIONS) for (const B of [10, 20, 40]) {
    const sums = clockSums(B);
    for (const K of [1, 4, 16, 64, 256]) {
      const s = K === 1 ? 1 : 4, dynamics = dynamicsFor(s, exclusion);
      const random = makeRandom(9000 + 10 * B + K);
      const arith = buildArithmetic({ digits: B, sums, cellsPerColumn: K, cellsPerSum: s, random });
      const tally = { right: 0, wrong: 0, blurred: 0, nothing: 0 }; let own = 0, questions = 0;
      const picks = random.choose([...sums.keys()], SAMPLE);
      for (const i of picks) for (let r = 0; r < RUNS; r++) { const res = ask(arith, sums[i], i, random, dynamics); tally[res.outcome]++; own += res.ownRecalled; questions++; }
      const share = (k) => tally[k] / questions;
      say(`   ${exclusion.padEnd(9)} | ${String(B).padStart(2)} | ${String(sums.length).padStart(4)} | ${String(K).padStart(3)} | ${s} | ${String(arith.sub.size).padStart(5)} | ${pct(share('right'))}  | ${pct(share('wrong'))}  |  ${pct(share('blurred'))}   |  ${pct(share('nothing'))}   |        ${pct(own / questions)}`);
      results.C.push({ exclusion, B, sums: sums.length, K, s, cells: arith.sub.size, ...Object.fromEntries(Object.keys(tally).map((k) => [k, share(k)])), ownRecalled: own / questions });
    }
  }
}

const PART = process.env.PART || 'ABC';
say(`C238 · wholes without a cell of their own · lab substrate (lab/), dynamics as C216 in units of s`);
say();
const started = Date.now();
if (PART.includes('A')) partA();
if (PART.includes('B')) partB();
if (PART.includes('C')) partC();
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
const suffix = (PART === 'ABC' ? '' : `-${PART}`) + (SWEEPS === 60 ? '' : `-${SWEEPS}-sweeps`);
fs.writeFileSync(path.join(__dirname, `out${suffix}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results${suffix}.json`), JSON.stringify(results, null, 1));

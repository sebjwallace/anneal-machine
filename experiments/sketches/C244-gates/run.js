// C244 · Gates. See hypothesis.md.
// node run.js            → all parts (about two minutes)
// PART=A node run.js     → one part (A, B, or C: the check added after the first run)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { buildLayout } = require('./experience.js');
const { buildTwin } = require('./twins.js');

const ARMS = [
  { name: 'pooled', kind: 'pooled' },
  { name: 'gates t 0.25', kind: 'gated', t: 0.25, gateSize: 'all' },
  { name: 'gates t 0.5', kind: 'gated', t: 0.5, gateSize: 'all' },
  { name: 'gates t 0.75', kind: 'gated', t: 0.75, gateSize: 'all' },
  { name: 'gates of 8, t 0.5', kind: 'gated', t: 0.5, gateSize: 8 },
];
const out = [], results = {};
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

// ── Part A: sums with randomly chosen cells ──
function partA() {
  const SUBSTRATES = 3, RUNS = 4, SWEEPS = 60;
  const sums = [];
  for (let a = 0; a <= 9; a++) for (let b = 0; a + b <= 9; b++) sums.push([a, b, a + b]);
  say(`Part A · the 55 sums, each s cells chosen at random from each of its columns (C238); "a + b = ?" with whole columns, ${SWEEPS} sweeps; ${SUBSTRATES} substrates × ${RUNS} runs per sum`);
  say(`right / wrong / blurred / nothing`);
  say();
  say(`   K |  s | ${ARMS.map((a) => a.name.padEnd(27)).join(' | ')}`);
  results.A = [];
  for (const [K, s] of [[1, 1], [4, 4], [8, 4], [16, 4], [64, 4]]) {
    const cellsRow = [];
    for (const arm of ARMS) {
      const t = { right: 0, wrong: 0, blurred: 0, nothing: 0 }; let n = 0;
      for (let sub = 0; sub < SUBSTRATES; sub++) {
        const pick = makeRandom(700000 + 100 * K + sub); // the same memories for every arm
        const choose = (column) => pick.choose([...Array(K).keys()].map((k) => column * K + k), s);
        // cell ids follow buildTwin's layout: place p, digit d, cell k → (p × 10 + d) × K + k
        const memories = sums.map(([a, b, c]) => [choose(0 * 10 + a), choose(1 * 10 + b), choose(2 * 10 + c)]);
        const random = makeRandom(710000 + 100 * K + sub);
        const twin = buildTwin({ places: 3, symbols: 10, cellsPerColumn: K, memories, arm, random, temperature: 0.1 * s, s });
        for (const [a, b, c] of sums) for (let r = 0; r < RUNS; r++) {
          twin.show([a, b, null]);
          for (let w = 0; w < SWEEPS; w++) twin.sweep(random);
          const on = twin.symbolsOn(2);
          t[on.length === 0 ? 'nothing' : on.length > 1 ? 'blurred' : on[0].symbol === c ? 'right' : 'wrong']++; n++;
        }
      }
      const e = Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v / n]));
      results.A.push({ K, s, arm: arm.name, ...e });
      cellsRow.push(`${pct(e.right)} / ${pct(e.wrong)} / ${pct(e.blurred)} / ${pct(e.nothing)}`.padEnd(27));
    }
    say(`  ${String(K).padStart(2)} | ${String(s).padStart(2)} | ${cellsRow.join(' | ')}`);
  }
}

// ── Part B: items formed with strain felt, the re-check battery ──
function partB() {
  const P = 6, K = 64, S = 4, TRIALS = 100, HOLD = 40, LET_GO = 100;
  const places = [...Array(P).keys()];
  const shared = (x, y) => x.reduce((n, v, p) => n + (v === y[p] ? 1 : 0), 0);
  say();
  say(`Part B · items formed with strain felt (C239) on a pooled substrate; the gated twins use the same cells; ${TRIALS} trials per measure`);
  say(`completion: clean, from half an item (whole-column page · own-cells page) · false recall: three symbols from no item · misfit: strain on the item's own cells at the changed place · waking: one sweep of a whole item then let go ${LET_GO} sweeps: items woken (half their cells on for 10+ sweeps), of them through chains · end: first item clean`);
  results.B = [];
  for (const [A, M] of [[12, 80], [12, 320], [6, 320]]) {
    const formRandom = makeRandom(720000 + 1000 * A + M);
    const former = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
    const items = Array.from({ length: M }, () => places.map(() => formRandom.below(A)));
    const memories = new Array(M);
    for (const i of formRandom.shuffle([...items.keys()])) memories[i] = former.form(items[i], 'felt', S, formRandom);
    say();
    say(`  ${A} symbols, ${M} items:`);
    say(`    arm                 | completion: column · own | false recall | misfit located | woken · chain | end clean`);
    for (const arm of ARMS) {
      const random = makeRandom(730000 + 1000 * A + M);
      const twin = buildTwin({ places: P, symbols: A, cellsPerColumn: K, memories, arm, random, temperature: 0.1 * S, s: S });
      const settle = (n) => { for (let w = 0; w < n; w++) twin.sweep(random); };
      // completion
      const complete = (page) => {
        let clean = 0;
        for (let t = 0; t < TRIALS; t++) {
          const i = random.below(M), written = random.choose(places, 3);
          if (page === 'column') twin.show(items[i].map((v, p) => (written.includes(p) ? v : null)));
          else twin.showCells(memories[i].map((c, p) => (written.includes(p) ? c : null)));
          settle(HOLD);
          if (places.filter((p) => !written.includes(p)).every((p) => { const on = twin.symbolsOn(p); return on.length === 1 && on[0].symbol === items[i][p]; })) clean++;
        }
        return clean / TRIALS;
      };
      const cColumn = complete('column'), cOwn = complete('own');
      // false recall
      let recalled = 0, tried = 0;
      for (let t = 0; t < TRIALS; t++) {
        let written = null, symbols;
        for (let guard = 0; guard < 1000 && !written; guard++) { // iteration limit
          const w = random.choose(places, 3), sy = w.map(() => random.below(A));
          if (!items.some((it) => w.every((p, k) => it[p] === sy[k]))) { written = w; symbols = sy; }
        }
        if (!written) continue;
        tried++;
        twin.show(places.map((p) => (written.includes(p) ? symbols[written.indexOf(p)] : null)));
        settle(HOLD);
        if (places.some((p) => !written.includes(p) && twin.symbolsOn(p).length)) recalled++;
      }
      // misfit
      let located = 0;
      for (let t = 0; t < TRIALS; t++) {
        const i = random.below(M), changed = random.below(P), page = [...items[i]];
        page[changed] = (page[changed] + 1 + random.below(A - 1)) % A;
        twin.show(page);
        settle(HOLD);
        const own = new Set(memories[i][changed]);
        if (twin.strained().some((c) => own.has(c))) located++;
      }
      // waking
      const flat = memories.map((m) => m.flat());
      let woken = 0, chain = 0, endClean = 0;
      for (let t = 0; t < TRIALS; t++) {
        const first = random.below(M);
        twin.show(items[first]);
        twin.sweep(random);
        twin.release();
        const onFor = new Int32Array(M);
        for (let w = 0; w < LET_GO; w++) {
          twin.sweep(random);
          flat.forEach((cells, i) => { let on = 0; for (const c of cells) on += twin.sub.on[c]; if (2 * on >= cells.length) onFor[i]++; });
        }
        onFor.forEach((n, i) => { if (i !== first && n >= 10) { woken++; if (shared(items[i], items[first]) < 3) chain++; } });
        if (places.every((p) => { const on = twin.symbolsOn(p); return on.length === 1 && on[0].symbol === items[first][p]; })) endClean++;
      }
      const e = { completionColumn: cColumn, completionOwn: cOwn, falseRecall: tried ? recalled / tried : null, misfit: located / TRIALS, woken: woken / TRIALS, chain: chain / TRIALS, endClean: endClean / TRIALS };
      results.B.push({ A, M, arm: arm.name, ...e });
      say(`    ${arm.name.padEnd(19)} | ${pct(e.completionColumn)} · ${pct(e.completionOwn)}              | ${e.falseRecall === null ? '   –' : pct(e.falseRecall)}         | ${pct(e.misfit)}           | ${e.woken.toFixed(1).padStart(5)} · ${e.chain.toFixed(1).padStart(4)}  | ${pct(e.endClean)}`);
    }
  }
}

// ── Check added after the first run (disclosed): completion fell to 0% at t 0.75 while strain was still felt. How much of
// an item has to be written before it completes, under each arm? (12 symbols, 80 items; own-cells page; 100 trials.)
function partC() {
  const P = 6, K = 64, S = 4, A = 12, M = 80, TRIALS = 100, HOLD = 40;
  const places = [...Array(P).keys()];
  const formRandom = makeRandom(720000 + 1000 * A + M); // the same items and cells as Part B's first setting
  const former = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
  const items = Array.from({ length: M }, () => places.map(() => formRandom.below(A)));
  const memories = new Array(M);
  for (const i of formRandom.shuffle([...items.keys()])) memories[i] = former.form(items[i], 'felt', S, formRandom);
  say();
  say(`check (added after the first run) · completion clean by places written (own-cells page), 12 symbols, 80 items`);
  say(`    arm                 | 1 of 6 | 2 of 6 | 3 of 6 | 4 of 6 | 5 of 6`);
  results.C = [];
  for (const arm of ARMS) {
    const random = makeRandom(740000);
    const twin = buildTwin({ places: P, symbols: A, cellsPerColumn: K, memories, arm, random, temperature: 0.1 * S, s: S });
    const row = [];
    for (let w = 1; w <= 5; w++) {
      let clean = 0;
      for (let t = 0; t < TRIALS; t++) {
        const i = random.below(M), written = random.choose(places, w);
        twin.showCells(memories[i].map((c, p) => (written.includes(p) ? c : null)));
        for (let k = 0; k < HOLD; k++) twin.sweep(random);
        if (places.filter((p) => !written.includes(p)).every((p) => { const on = twin.symbolsOn(p); return on.length === 1 && on[0].symbol === items[i][p]; })) clean++;
      }
      row.push(clean / TRIALS);
    }
    results.C.push({ arm: arm.name, byWritten: row });
    say(`    ${arm.name.padEnd(19)} | ${row.map((x) => pct(x).padEnd(6)).join(' | ')}`);
  }
}

const PART = process.env.PART || 'ABC';
say(`C244 · gates · pooled support against gates (one per memory, opening at a fraction t of their members on); the same memories, cells, exclusion (3 per rival cell) and temperature (0.1 s)`);
say();
const started = Date.now();
if (PART.includes('A')) partA();
if (PART.includes('B')) partB();
if (PART.includes('C')) partC();
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
const suffix = PART === 'ABC' ? '' : `-${PART}`;
fs.writeFileSync(path.join(__dirname, `out${suffix}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results${suffix}.json`), JSON.stringify(results, null, 1));

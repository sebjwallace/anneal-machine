// C240 · Completion and waking at scale. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { buildLayout } = require('./experience.js');

const P = 6, K = 64, S = 4, TRIALS = 100;
const COMPLETION_SWEEPS = 40, LET_GO_SWEEPS = 100, WOKEN_FOR = 10;
const DYNAMICS = { theta: 1.5 * S, beta: 3, temperature: 0.1 * S, exclusion: 'byCell' };
const PAGES = ['column', 'own'];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const sharedPlaces = (x, y) => x.reduce((n, symbol, place) => n + (symbol === y[place] ? 1 : 0), 0);

// writes the given places of an item on the page, by one of the two pages
function write(layout, item, cells, places, page) {
  if (page === 'column') layout.show(item.map((symbol, place) => (places.includes(place) ? symbol : null)));
  else layout.showCells(cells.map((c, place) => (places.includes(place) ? c : null)));
}

// what each place holds: 'right' (only the item's symbol), 'wrong', 'blurred', 'none'
function readPlace(layout, place, symbol) {
  const on = layout.symbolsOn(place);
  if (on.length === 0) return 'none';
  if (on.length > 1) return 'blurred';
  return on[0].symbol === symbol ? 'right' : 'wrong';
}

function completion(layout, items, itemCells, page, random) {
  const places = { right: 0, wrong: 0, blurred: 0, none: 0 };
  let clean = 0;
  for (let t = 0; t < TRIALS; t++) {
    const i = random.below(items.length), written = random.choose([...Array(P).keys()], 3);
    write(layout, items[i], itemCells[i], written, page);
    for (let s = 0; s < COMPLETION_SWEEPS; s++) layout.sub.sweep(random, DYNAMICS);
    let allRight = true;
    for (let place = 0; place < P; place++) {
      if (written.includes(place)) continue;
      const r = readPlace(layout, place, items[i][place]);
      places[r]++;
      if (r !== 'right') allRight = false;
    }
    if (allRight) clean++;
  }
  const free = TRIALS * 3;
  return { clean: clean / TRIALS, ...Object.fromEntries(Object.entries(places).map(([k, v]) => [k, v / free])) };
}

function waking(layout, items, itemCells, page, random) {
  const { sub } = layout;
  const flat = itemCells.map((cells) => cells.flat());
  let woken = 0, chain = 0;
  const ends = { clean: 0, blurred: 0, other: 0, missing: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const first = random.below(items.length);
    write(layout, items[first], itemCells[first], [...Array(P).keys()], page);
    sub.sweep(random, DYNAMICS); // one sweep with the item written
    sub.held.fill(0); // then let go
    const onFor = new Int32Array(items.length);
    for (let s = 0; s < LET_GO_SWEEPS; s++) {
      sub.sweep(random, DYNAMICS);
      flat.forEach((cells, i) => { let on = 0; for (const c of cells) on += sub.on[c]; if (2 * on >= cells.length) onFor[i]++; });
    }
    onFor.forEach((n, i) => {
      if (i === first || n < WOKEN_FOR) return;
      woken++;
      if (sharedPlaces(items[i], items[first]) < 3) chain++;
    });
    const reads = items[first].map((symbol, place) => readPlace(layout, place, symbol));
    if (reads.every((r) => r === 'right')) ends.clean++;
    else if (reads.includes('blurred')) ends.blurred++;
    else if (reads.includes('none')) ends.missing++;
    else ends.other++;
  }
  return { woken: woken / TRIALS, chain: chain / TRIALS, ...Object.fromEntries(Object.entries(ends).map(([k, v]) => [`end_${k}`, v / TRIALS])) };
}

say(`C240 · completion and waking at scale · ${P} places, columns of ${K} cells, items formed with strain felt (C239), s ${S}; exclusion by cell; ${TRIALS} trials per measure, setting and page`);
say(`page "column": a written symbol switches its whole column on · page "own": only the cued item's cells in it (declared crutch)`);
say();
say(`completion: 3 of 6 places written and held ${COMPLETION_SWEEPS} sweeps; free places right / wrong / blurred / none; item completed cleanly`);
say(`waking: the whole item written for one sweep, let go ${LET_GO_SWEEPS} sweeps; items woken (half their cells on for ${WOKEN_FOR}+ sweeps), of them through a chain (sharing < 3 places); the first item at the end`);
say();
say(`reuse (added after the first run) = the share of item cells also used by another item`);
say();
say(`   A |   M | waking count | reuse | page   | completion: clean · right / wrong / blurred / none | waking: woken · chain | end: clean / blurred / other / missing`);
const started = Date.now();
for (const A of [12, 6]) {
  for (const M of [20, 80, 320]) {
    const random = makeRandom(300000 + 1000 * A + M);
    const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
    const items = Array.from({ length: M }, () => Array.from({ length: P }, () => random.below(A)));
    const itemCells = new Array(M);
    for (const i of random.shuffle([...items.keys()])) itemCells[i] = layout.form(items[i], 'felt', S, random);
    // added after the first run (disclosed): the share of item cells also used by another item (reuse, when columns fill)
    const uses = new Int32Array(layout.sub.size);
    for (const cells of itemCells) for (const c of cells.flat()) uses[c]++;
    let reused = 0, total = 0;
    for (const cells of itemCells) for (const c of cells.flat()) { total++; if (uses[c] > 1) reused++; }
    const reuse = reused / total;
    let wakingCount = 0;
    items.forEach((x, i) => items.forEach((y, j) => { if (i !== j && sharedPlaces(x, y) >= 3) wakingCount++; }));
    wakingCount /= M;
    for (const page of PAGES) {
      const c = completion(layout, items, itemCells, page, random);
      const w = waking(layout, items, itemCells, page, random);
      results.push({ A, M, wakingCount, reuse, page, completion: c, waking: w });
      say(`  ${String(A).padStart(2)} | ${String(M).padStart(3)} | ${wakingCount.toFixed(2).padStart(12)} | ${pct(reuse)}  | ${page.padEnd(6)} | ${pct(c.clean)} · ${pct(c.right)} / ${pct(c.wrong)} / ${pct(c.blurred)} / ${pct(c.none)}            | ${w.woken.toFixed(1).padStart(6)} · ${w.chain.toFixed(1).padStart(5)} | ${pct(w.end_clean)} / ${pct(w.end_blurred)} / ${pct(w.end_other)} / ${pct(w.end_missing)}`);
    }
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

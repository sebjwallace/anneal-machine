// C241 · Sparsity and load at scale. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { buildLayout } = require('./experience.js');

const P = 6, K = 64, S = 4, TRIALS = 100, SWEEPS = 40;
const DYNAMICS = { theta: 1.5 * S, beta: 3, temperature: 0.1 * S, exclusion: 'byCell' };
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const places = [...Array(P).keys()];

function settle(layout, random) { for (let s = 0; s < SWEEPS; s++) layout.sub.sweep(random, DYNAMICS); }

// what the free places hold, for an item (or null: no item, for false recall)
function readFree(layout, free, item) {
  let blurred = false, wrong = false, empty = false, anything = false;
  for (const place of free) {
    const on = layout.symbolsOn(place);
    if (on.length) anything = true;
    if (on.length === 0) empty = true;
    else if (on.length > 1) blurred = true;
    else if (item && on[0].symbol !== item[place]) wrong = true;
  }
  return { blurred, wrong, empty, anything };
}

function completion(layout, items, itemCells, page, random) {
  const t = { clean: 0, blurred: 0, other: 0, nothing: 0 };
  let activity = 0;
  for (let n = 0; n < TRIALS; n++) {
    const i = random.below(items.length), written = random.choose(places, 3), free = places.filter((p) => !written.includes(p));
    if (page === 'column') layout.show(items[i].map((s, p) => (written.includes(p) ? s : null)));
    else layout.showCells(itemCells[i].map((c, p) => (written.includes(p) ? c : null)));
    settle(layout, random);
    const r = readFree(layout, free, items[i]);
    if (r.blurred) t.blurred++; else if (r.wrong) t.other++; else if (r.empty) t.nothing++; else t.clean++;
    let on = 0; for (let c = 0; c < layout.sub.size; c++) on += layout.sub.on[c];
    activity += on / layout.sub.size;
  }
  return { ...Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v / TRIALS])), activity: activity / TRIALS };
}

function falseRecall(layout, items, A, random, dynamics = DYNAMICS) {
  let recalled = 0, tried = 0;
  for (let n = 0; n < TRIALS; n++) {
    let written, symbols;
    for (let guard = 0; guard < 1000; guard++) { // an iteration limit: settings with few symbols may have few such cues
      written = random.choose(places, 3);
      symbols = written.map(() => random.below(A));
      if (!items.some((it) => written.every((p, k) => it[p] === symbols[k]))) break;
      written = null;
    }
    if (!written) continue;
    tried++;
    const page = places.map((p) => (written.includes(p) ? symbols[written.indexOf(p)] : null));
    layout.show(page);
    for (let s = 0; s < SWEEPS; s++) layout.sub.sweep(random, dynamics);
    if (readFree(layout, places.filter((p) => !written.includes(p)), null).anything) recalled++;
  }
  return tried ? recalled / tried : null;
}

function misfit(layout, items, itemCells, A, random) {
  let located = 0, total = 0;
  for (let n = 0; n < TRIALS; n++) {
    const i = random.below(items.length), changed = random.below(P);
    const page = [...items[i]];
    page[changed] = (page[changed] + 1 + random.below(A - 1)) % A;
    layout.show(page);
    settle(layout, random);
    const strained = layout.sub.strainedCells(DYNAMICS.theta);
    const own = new Set(itemCells[i][changed]);
    if (strained.some((c) => own.has(c))) located++;
    total += strained.length / S;
  }
  return { located: located / TRIALS, total: total / TRIALS };
}

say(`C241 · sparsity and load at scale · ${P} places, A symbols, columns of ${K} cells; M items formed with strain felt (C239), s ${S}; exclusion by cell; ${TRIALS} trials per measure; ${SWEEPS} sweeps`);
say(`page: whole columns (C222's, no context), and for completion also the own-cells page (C240)`);
say(`completion: clean / blurred / another item / nothing · false recall: three symbols from no item held, anything at the free places · misfit: strain on the item's own cells at the changed place, total strain (items' worth) · activity: share of all cells on`);
say();
say(`   A |   M | reuse | completion (column): clean / blurred / other / nothing | activity | own cells: clean | false recall | misfit: located · total`);
const started = Date.now();
for (const A of [24, 12, 6, 3]) {
  for (const M of [5, 20, 80, 320]) {
    const random = makeRandom(400000 + 1000 * A + M);
    const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
    const items = Array.from({ length: M }, () => Array.from({ length: P }, () => random.below(A)));
    const itemCells = new Array(M);
    for (const i of random.shuffle([...items.keys()])) itemCells[i] = layout.form(items[i], 'felt', S, random);
    const uses = new Int32Array(layout.sub.size);
    for (const cells of itemCells) for (const c of cells.flat()) uses[c]++;
    let reused = 0, all = 0;
    for (const cells of itemCells) for (const c of cells.flat()) { all++; if (uses[c] > 1) reused++; }
    const c = completion(layout, items, itemCells, 'column', random);
    const own = completion(layout, items, itemCells, 'own', random);
    const fr = falseRecall(layout, items, A, random);
    const m = misfit(layout, items, itemCells, A, random);
    results.push({ A, M, reuse: reused / all, completion: c, ownClean: own.clean, falseRecall: fr, misfit: m });
    say(`  ${String(A).padStart(2)} | ${String(M).padStart(3)} | ${pct(reused / all)}  | ${pct(c.clean)} / ${pct(c.blurred)} / ${pct(c.other)} / ${pct(c.nothing)}                         | ${pct(c.activity)}     | ${pct(own.clean)}             | ${fr === null ? '   –' : pct(fr)}         | ${pct(m.located)} · ${m.total.toFixed(1).padStart(5)}`);
  }
}
// Check added after the first run (disclosed): false recall was far higher than expected. A look at single trials showed
// whole items (all s cells at each free place) completing from ONE shared symbol, through noise. Is it temperature?
say();
say(`check (added after the first run): false recall at three temperatures, and how many cue symbols the completed item shares`);
say(`   A |   M | T 0.1 s (as above) | T 0.05 s | T 0.025 s | items completed at T 0.1 s, by cue symbols shared (0 / 1 / 2)`);
for (const [A, M] of [[24, 5], [24, 20], [12, 5], [12, 20]]) {
  const random = makeRandom(400000 + 1000 * A + M);
  const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
  const items = Array.from({ length: M }, () => Array.from({ length: P }, () => random.below(A)));
  for (const i of random.shuffle([...items.keys()])) layout.form(items[i], 'felt', S, random);
  const rates = [0.1, 0.05, 0.025].map((t) => falseRecall(layout, items, A, random, { ...DYNAMICS, temperature: t * S }));
  // which items complete: an item counts if all its cells at the free places are on
  const byShared = [0, 0, 0];
  for (let n = 0; n < TRIALS; n++) {
    const written = random.choose(places, 3), symbols = written.map(() => random.below(A));
    if (items.some((it) => written.every((p, k) => it[p] === symbols[k]))) continue;
    layout.show(places.map((p) => (written.includes(p) ? symbols[written.indexOf(p)] : null)));
    settle(layout, random);
    const free = places.filter((p) => !written.includes(p));
    items.forEach((it) => {
      const own = free.every((p) => layout.symbolsOn(p).some((x) => x.symbol === it[p]));
      if (own) byShared[written.filter((p, k) => it[p] === symbols[k]).length]++;
    });
  }
  say(`  ${String(A).padStart(2)} | ${String(M).padStart(3)} | ${pct(rates[0])}               | ${pct(rates[1])}     | ${pct(rates[2])}      | ${byShared.join(' / ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

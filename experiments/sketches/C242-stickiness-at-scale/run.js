// C242 · Stickiness at scale. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { buildLayout } = require('./experience.js');

const P = 6, A = 12, K = 64, S = 4, M = 10, SWEEPS = 100, RUNS = 50;
const COMPOSITIONS = [[4, 0], [3, 1], [2, 2], [1, 3], [0, 4], [2, 0], [1, 1], [0, 2], [0, 0]];
const SETTINGS = [
  { name: 'temperature 0.05', temperature: 0.05, beta: 3 },
  { name: 'temperature 0.1 (baseline)', temperature: 0.1, beta: 3 },
  { name: 'temperature 0.2', temperature: 0.2, beta: 3 },
  { name: 'temperature 0.3', temperature: 0.3, beta: 3 },
  { name: 'exclusion 1.5 per cell', temperature: 0.1, beta: 1.5 },
  { name: 'exclusion 6 per cell', temperature: 0.1, beta: 6 },
];
const out = [], results = [];
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const places = [...Array(P).keys()];

// one run: the items, the page, a start (0: X, 1: Y, null: nothing); returns the end state at the free places
function run(seed, [nx, ny], start, setting) {
  const random = makeRandom(seed);
  const layout = buildLayout({ places: P, symbols: A, cellsPerColumn: K });
  const X = places.map(() => random.below(A));
  const Y = X.map((s) => (s + 1 + random.below(A - 1)) % A);
  const items = [X, Y, ...Array.from({ length: M - 2 }, () => places.map(() => random.below(A)))];
  const cells = new Array(M);
  for (const i of random.shuffle([...items.keys()])) cells[i] = layout.form(items[i], 'felt', S, random);

  const order = random.shuffle([...places]);
  const xPlaces = order.slice(0, nx), yPlaces = order.slice(nx, nx + ny), free = order.slice(nx + ny);
  layout.show(places.map((p) => (xPlaces.includes(p) ? X[p] : yPlaces.includes(p) ? Y[p] : null)));
  if (start !== null) {
    const rivalPlaces = start === 0 ? yPlaces : xPlaces;
    cells[start].forEach((cs, p) => { if (!rivalPlaces.includes(p)) for (const c of cs) layout.sub.set(c, 1); });
  }
  const dynamics = { theta: 1.5 * S, beta: setting.beta, temperature: setting.temperature * S, exclusion: 'byCell' };
  for (let s = 0; s < SWEEPS; s++) layout.sub.sweep(random, dynamics);

  const present = (k) => {
    const own = free.flatMap((p) => cells[k][p]);
    return own.length > 0 && 2 * own.filter((c) => layout.sub.on[c]).length >= own.length;
  };
  const x = present(0), y = present(1);
  if (x && y) return 'both';
  if (x) return 'X';
  if (y) return 'Y';
  return free.some((p) => layout.symbolsOn(p).length) ? 'other' : 'nothing';
}

const tally = (list) => {
  const m = new Map(); for (const e of list) m.set(e, (m.get(e) || 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${Math.round((100 * v) / list.length)}%`).join(', ');
};

say(`C242 · stickiness at scale · ${P} places × ${A} symbols, columns of ${K} cells; ${M} items formed with strain felt per run, X and Y differing everywhere; s ${S}; exclusion by cell; ${RUNS} runs × ${SWEEPS} sweeps per composition and start`);
say(`evidence (X's places, Y's places) held as whole columns; end state read at the free places; history effect = paired runs (same items and page) from X and from Y that end differently`);
const started = Date.now();
for (const setting of SETTINGS) {
  say();
  say(`${setting.name}:`);
  let effectSum = 0, sticky = 0;
  for (const comp of COMPOSITIONS) {
    const ends = { X: [], Y: [], none: [] };
    let differ = 0;
    for (let r = 0; r < RUNS; r++) {
      const seed = 500000 + 1000 * comp[0] + 100 * comp[1] + r; // the same items and page for every start and setting
      const ex = run(seed, comp, 0, setting), ey = run(seed, comp, 1, setting), en = run(seed, comp, null, setting);
      ends.X.push(ex); ends.Y.push(ey); ends.none.push(en);
      if (ex !== ey) differ++;
    }
    const effect = differ / RUNS;
    effectSum += effect;
    const xx = ends.X.filter((e) => e === 'X').length / RUNS, yy = ends.Y.filter((e) => e === 'Y').length / RUNS;
    if (xx >= 0.9 && yy >= 0.9) sticky++;
    results.push({ setting: setting.name, comp, fromX: ends.X, fromY: ends.Y, fromNothing: ends.none, effect });
    say(`  (${comp[0]}, ${comp[1]})  from X: ${tally(ends.X).padEnd(28)} | from Y: ${tally(ends.Y).padEnd(28)} | from nothing: ${tally(ends.none).padEnd(34)} | history changes the outcome in ${pct(effect)}`);
  }
  say(`  → X holds from X and Y from Y (90%+) in ${sticky} of ${COMPOSITIONS.length} compositions; history changes the outcome in ${pct(effectSum / COMPOSITIONS.length)} of runs on average`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results));

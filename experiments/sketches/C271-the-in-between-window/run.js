// C271 · The in-between window. See hypothesis.md.
// REACH=4 node run.js ; REACH=8 node run.js   (then node make-viewer.js)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { GatedSubstrate } = require('./lab/gated.js');
const { SIDE } = require('./sheet.js');

const N = SIDE * SIDE, ENCOURAGE = 2, T_START = 0.25, TEMP = 0.3, START_ON = 0.2;
const APPROACH = 150, HOLD = 600, BONDING = 600, FORM_EVERY = 20, FORM_R = 4, EXPLAINED = 0.8;
const TEST = 60, CUE = 1 / 3, MIN_ASSEMBLY = 8, MAX_TESTS = 10, MAX_PAIRS = 5, PAIR_WITHIN = 8;
const R = +(process.env.REACH || 4), BETAS = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45], RUNS = 3;
const EXTRA = !!process.env.EXTRA_VIEW; // added after the runs (disclosed): also record R 8 at β 0.15, rerunning only that β; results unchanged (deterministic)
const VIEW = EXTRA ? { reach: 8, betas: [0.15], run: 0, every: 4 } : { reach: 4, betas: [0.15, 0.25, 0.35], run: 0, every: 4 };
const out = [], results = [], viewer = { side: SIDE, every: VIEW.every, runs: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const within = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), list = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE)); return Int32Array.from(list); });
const near2 = within(ENCOURAGE), near4 = within(FORM_R), rivalsWithin = within(R);
const dist = (a, b) => { const dx = Math.min(Math.abs(a % SIDE - b % SIDE), SIDE - Math.abs(a % SIDE - b % SIDE)), dy = Math.min(Math.abs(Math.floor(a / SIDE) - Math.floor(b / SIDE)), SIDE - Math.abs(Math.floor(a / SIDE) - Math.floor(b / SIDE))); return Math.hypot(dx, dy); };

function makeSheet() {
  const sub = new GatedSubstrate();
  sub.addColumn(sub.addPlace(), N);
  sub.seal();
  for (let c = 0; c < N; c++) sub.addGate(c, [...near2[c]]);
  return sub;
}
// patches: groups of on cells touching (8 ways)
function patches(on) {
  const seen = new Uint8Array(N), sizes = [];
  for (let c = 0; c < N; c++) {
    if (!on[c] || seen[c]) continue;
    let size = 0; const stack = [c]; seen[c] = 1;
    while (stack.length) { const a = stack.pop(); size++; const x = a % SIDE, y = Math.floor(a / SIDE); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const b = ((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE); if (on[b] && !seen[b]) { seen[b] = 1; stack.push(b); } } }
    sizes.push(size);
  }
  return sizes;
}
// spacing: the strongest repeat distance (radially averaged power of the on map, minus its mean); prominence = peak / mean over k 1..32
function spacing(on) {
  const m = mean(Array.from(on)), re = new Float64Array(N), im = new Float64Array(N);
  for (let c = 0; c < N; c++) re[c] = on[c] - m;
  const cos = Array.from({ length: SIDE }, (_, k) => Math.cos(2 * Math.PI * k / SIDE)), sin = Array.from({ length: SIDE }, (_, k) => Math.sin(2 * Math.PI * k / SIDE));
  const dft = (rIn, iIn, stride, step) => { // in-place 1D DFTs along rows (stride 1) or columns
    for (let line = 0; line < SIDE; line++) {
      const base = step === 1 ? line * SIDE : line, rr = new Float64Array(SIDE), ii = new Float64Array(SIDE);
      for (let k = 0; k < SIDE; k++) { let sr = 0, si = 0; for (let n = 0; n < SIDE; n++) { const idx = base + n * step, a = (k * n) % SIDE; sr += rIn[idx] * cos[a] + iIn[idx] * sin[a]; si += iIn[idx] * cos[a] - rIn[idx] * sin[a]; } rr[k] = sr; ii[k] = si; }
      for (let k = 0; k < SIDE; k++) { rIn[base + k * step] = rr[k]; iIn[base + k * step] = ii[k]; }
    }
  };
  dft(re, im, 0, 1); dft(re, im, 0, SIDE);
  const ring = new Float64Array(33), count = new Float64Array(33);
  for (let ky = 0; ky < SIDE; ky++) for (let kx = 0; kx < SIDE; kx++) { const fx = kx > 32 ? kx - 64 : kx, fy = ky > 32 ? ky - 64 : ky, k = Math.round(Math.hypot(fx, fy)); if (k >= 1 && k <= 32) { ring[k] += re[ky * SIDE + kx] ** 2 + im[ky * SIDE + kx] ** 2; count[k]++; } }
  let best = 1; const avg = []; for (let k = 1; k <= 32; k++) { avg[k] = ring[k] / count[k]; if (avg[k] > avg[best]) best = k; }
  const all = mean(avg.slice(1));
  return { wavelength: SIDE / best, prominence: all ? avg[best] / all : 0 };
}
function assembliesOf(sub, firstFormed) {
  const parent = Int32Array.from({ length: N }, (_, i) => i), find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const touched = new Uint8Array(N);
  for (let g = firstFormed; g < sub.gateOwner.length; g++) { const o = sub.gateOwner[g]; touched[o] = 1; for (const m of sub.gateMembers[g]) { touched[m] = 1; parent[find(m)] = find(o); } }
  const groups = new Map(); for (let c = 0; c < N; c++) if (touched[c]) { const r = find(c); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(c); }
  return [...groups.values()].filter((g) => g.length >= MIN_ASSEMBLY).sort((a, b) => b.length - a.length);
}


say(`C271 · the in-between window · reach R ${R} · blank 64 × 64 sheet (each cell one gate of its neighbours within ${ENCOURAGE}, t ${T_START}); rivalry from non-partners within R; temperature ${TEMP}; no tiring; ${START_ON * 100}% on at random to start, nothing held`);
say(`route: approach (rivalry 0 → β over ${APPROACH} sweeps) · hold (β, ${HOLD} sweeps, no learning) · bonding (β, ${BONDING} sweeps; every ${FORM_EVERY}, each on cell gets a gate of the on cells within ${FORM_R} unless ${EXPLAINED * 100}% explained) · test (assemblies of ${MIN_ASSEMBLY}+ cued by a third, ${TEST} sweeps); ${RUNS} runs per β`);
say(`"something emerging" (set beforehand): steady (2–80% of the sheet on at 750, changing under a quarter from 450 to 750); patches; spacing; assemblies; completion`);
const started = Date.now();
const H1 = APPROACH, H2 = APPROACH + HOLD / 2, H3 = APPROACH + HOLD, END = APPROACH + HOLD + BONDING;
for (const beta of EXTRA ? [0.15] : BETAS) {
  const runs = [];
  for (let run = 0; run < RUNS; run++) {
    const random = makeRandom(3700000 + run), sub = makeSheet(), firstFormed = sub.gateOwner.length;
    for (let c = 0; c < N; c++) if (random.next() < START_ON) sub.set(c, 1);
    const options = (s) => ({ t: T_START, beta: 0, temperature: TEMP, inhibition: { neighbours: rivalsWithin, beta: beta * Math.min(1, s / APPROACH) } });
    const record = R === VIEW.reach && VIEW.betas.includes(beta) && run === VIEW.run, frames = [];
    const snap = () => { const b = Buffer.alloc(N / 8); for (let c = 0; c < N; c++) if (sub.on[c]) b[c >> 3] |= 1 << (c & 7); frames.push(b.toString('base64')); };
    const maps = {}; let formed = 0;
    for (let s = 1; s <= END; s++) { // fixed number of sweeps
      sub.sweep(random, options(s));
      if (s > H3 && s % FORM_EVERY === 0) {
        const onNow = []; for (let c = 0; c < N; c++) if (sub.on[c]) onNow.push(c);
        for (const c of onNow) {
          if (sub.ownedGates[c].some((g) => sub.gateOn[g] >= EXPLAINED * sub.gateMembers[g].length)) continue;
          const members = []; for (const x of near4[c]) if (sub.on[x]) members.push(x);
          if (members.length && sub.addGate(c, members) >= 0) formed++;
        }
      }
      if (record && s % VIEW.every === 0) snap();
      if ([H1, H2, H3, END].includes(s)) maps[s] = Uint8Array.from(sub.on);
    }
    const read = (on) => { const p = patches(on), sp = spacing(on); return { on: on.reduce((a, b) => a + b, 0), patches: p.length, patchSize: mean(p), ...sp }; };
    const reads = Object.fromEntries([H1, H2, H3, END].map((s) => [s, read(maps[s])]));
    const steady = reads[H3].on >= 0.02 * N && reads[H3].on <= 0.8 * N && Math.abs(reads[H3].on - reads[H2].on) < 0.25 * Math.max(1, reads[H2].on);
    let both = 0, either = 0; for (let c = 0; c < N; c++) { if (maps[H3][c] && maps[END][c]) both++; if (maps[H3][c] || maps[END][c]) either++; }
    const assemblies = assembliesOf(sub, firstFormed);
    const testRandom = makeRandom(3710000 + run), tests = [];
    const testOptions = { t: T_START, beta: 0, temperature: TEMP, inhibition: { neighbours: rivalsWithin, beta } };
    const cueOf = (a) => { const anchor = a[testRandom.below(a.length)]; const s = [...a].sort((p, q) => dist(p, anchor) - dist(q, anchor)), n = Math.max(1, Math.round(CUE * a.length)); return { cue: s.slice(0, n), rest: s.slice(n) }; };
    const settle = () => { const last = []; for (let s = 0; s < TEST; s++) { sub.sweep(testRandom, testOptions); if (s >= TEST - 10) last.push(Uint8Array.from(sub.on)); } return last; };
    for (const a of assemblies.slice(0, MAX_TESTS)) {
      const { cue, rest } = cueOf(a), inA = new Set(a);
      sub.clear(); sub.hold(cue);
      const last = settle();
      tests.push({ size: a.length, completion: mean(last.map((on) => mean(rest.map((c) => on[c])))), spill: mean(last.map((on) => { let n = 0; for (let c = 0; c < N; c++) if (on[c] && !inA.has(c)) n++; return n; })) / a.length });
    }
    const pairs = [], tested = assemblies.slice(0, MAX_TESTS);
    for (let i = 0; i < tested.length && pairs.length < MAX_PAIRS; i++) for (let j = i + 1; j < tested.length && pairs.length < MAX_PAIRS; j++) {
      const A = tested[i], B = tested[j];
      if (!A.some((a) => B.some((b) => dist(a, b) <= PAIR_WITHIN))) continue;
      const ca = cueOf(A), cb = cueOf(B);
      sub.clear(); sub.hold([...ca.cue, ...cb.cue]);
      const last = settle();
      pairs.push({ a: mean(last.map((on) => mean(ca.rest.map((c) => on[c])))), b: mean(last.map((on) => mean(cb.rest.map((c) => on[c])))) });
    }
    if (record) {
      const colour = new Array(N).fill(-1); assemblies.forEach((a, i) => a.forEach((c) => { colour[c] = i; }));
      viewer.runs.push({ reach: R, beta, colour, frames, assemblies: assemblies.map((a) => a.length), stages: { approach: H1 / VIEW.every, hold: H3 / VIEW.every } });
    }
    runs.push({ reads, steady, stayed: either ? both / either : 0, formed, assemblies: assemblies.map((a) => a.length), tests, pairs });
  }
  const m = (f) => mean(runs.map(f)), pairList = runs.flatMap((r) => r.pairs), testList = runs.flatMap((r) => r.tests);
  const row = { reach: R, beta, runs, steady: runs.filter((r) => r.steady).length, formed: m((r) => r.formed), assemblies: runs.map((r) => r.assemblies.length), sizes: runs.map((r) => r.assemblies.slice(0, 5)), completion: mean(testList.map((t) => t.completion)), spill: mean(testList.map((t) => t.spill)), tested: testList.length, pairs: pairList.length, pairBoth: mean(pairList.map((p) => (p.a >= 0.5 && p.b >= 0.5 ? 1 : 0))), pairOne: mean(pairList.map((p) => ((p.a >= 0.5) !== (p.b >= 0.5) ? 1 : 0))) };
  results.push(row);
  const at = (s) => `${m((r) => r.reads[s].on).toFixed(0).padStart(4)} on · ${m((r) => r.reads[s].patches).toFixed(0).padStart(3)} patches of ${m((r) => r.reads[s].patchSize).toFixed(1).padStart(5)} · spacing ${runs.map((r) => r.reads[s].wavelength.toFixed(1)).join('/')} (${m((r) => r.reads[s].prominence).toFixed(1)})`;
  say();
  say(`β ${beta}: cells on per run at ${H1}/${H2}/${H3}/${END}: ${runs.map((r) => [H1, H2, H3, END].map((s) => r.reads[s].on).join('/')).join(' | ')} · steady ${row.steady} of ${RUNS}`);
  say(`  end of hold (${H3}): ${at(H3)}`);
  say(`  end of bonding (${END}): ${at(END)} · stayed ${pct(m((r) => r.stayed))} · gates formed ${row.formed.toFixed(0)}`);
  say(`  assemblies (8+): ${row.assemblies.join(', ')} per run · largest ${row.sizes.map((s) => s.join('/') || '–').join(' | ')}`);
  say(`  test: ${row.tested} cued: completion ${pct(row.completion)} · spill ${row.spill.toFixed(2)} × size | ${row.pairs} pairs: both complete ${pct(row.pairBoth)} · one only ${pct(row.pairOne)}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, EXTRA ? 'out-extra-view.txt' : `out-R${R}.txt`), out.join('\n') + '\n');
if (!EXTRA) fs.writeFileSync(path.join(__dirname, `results-R${R}.json`), JSON.stringify(results, null, 1));
if (viewer.runs.length) fs.writeFileSync(path.join(__dirname, EXTRA ? 'viewer-data-extra.json' : 'viewer-data.json'), JSON.stringify(viewer));

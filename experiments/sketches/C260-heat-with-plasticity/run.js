// C260 · Heat with plasticity. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, R = 4, BETA = 1, T = 0.5, T0 = 0.25, K = 1, HOT = 1, FORM_EVERY = 10, EXPLAINED = 0.8;
const EPISODE = 200, TEST = 60, TRIALS = 16, D = 0.2, COOL = 0.1, READ_WITHIN = 16;
const ARMS = [
  { name: 'neither', noise: false, forming: false },
  { name: 'noise only', noise: true, forming: false },
  { name: 'forming only', noise: false, forming: true },
  { name: 'both', noise: true, forming: true },
];
const out = [], results = { one: [], two: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const four = Array.from({ length: SIDE * SIDE }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE); return [((y + 1) % SIDE) * SIDE + x, ((y - 1 + SIDE) % SIDE) * SIDE + x, y * SIDE + (x + 1) % SIDE, y * SIDE + (x - 1 + SIDE) % SIDE]; });
const centreOf = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };

// one run of sweeps; heat effects per the arm when `episode` is true. Returns strain and heat, first and last 50 sweeps, and gates formed.
function run(sub, sweeps, arm, episode, region, random) {
  const heat = new Float64Array(SIDE * SIDE), field = new Float64Array(SIDE * SIDE).fill(T0);
  const log = { strainFirst: 0, strainLast: 0, heatFirst: 0, heatLast: 0, formed: 0 };
  for (let s = 0; s < sweeps; s++) {
    sub.sweep(random, { t: T, beta: 0, temperature: T0, inhibition: { neighbours, beta: BETA }, temperatureField: episode && arm.noise ? field : null });
    const strained = [];
    for (const c of region) if (!sub.held[c] && !sub.on[c] && sub.ownedGates[c].length && sub.bestMargin(c, T) >= 0 && sub.rivalsNear(c, neighbours) > 0) strained.push(c);
    for (const c of strained) heat[c] += 1;
    const next = new Float64Array(heat.length);
    for (const c of region) { const n = four[c]; next[c] = heat[c] + D * ((heat[n[0]] + heat[n[1]] + heat[n[2]] + heat[n[3]]) / 4 - heat[c]); }
    for (const c of region) { heat[c] = next[c] * (1 - COOL); field[c] = T0 + K * heat[c]; }
    if (episode && arm.forming && s % FORM_EVERY === FORM_EVERY - 1) {
      for (const c of region) {
        if (!sub.on[c] || heat[c] < HOT) continue;
        if (sub.ownedGates[c].some((g) => sub.gateOn[g] >= EXPLAINED * sub.gateMembers[g].length)) continue;
        const members = []; for (const x of neighbours[c]) if (sub.on[x]) members.push(x);
        if (members.length && sub.addGate(c, members) >= 0) log.formed++;
      }
    }
    let total = 0; for (const c of region) total += heat[c];
    if (s < 50) { log.strainFirst += strained.length / 50; log.heatFirst += total / 50; }
    if (s >= sweeps - 50) { log.strainLast += strained.length / 50; log.heatLast += total / 50; }
  }
  return log;
}
const regionAround = (centre) => { const r = []; for (let c = 0; c < SIDE * SIDE; c++) if (pointDist(c, centre) <= READ_WITHIN) r.push(c); return r; };
const cornerOf = (cells, random) => { const a = cells[random.below(cells.length)]; return [...cells].sort((p, q) => distance(p, a) - distance(q, a)); };

say(`C260 · heat with plasticity · C259's sheet and heat (gates r ${R}, t ${T}, inhibition β ${BETA}; heat +1 per strained cell, spread ${D}, cool ${COOL}); noise: temperature ${T0} + ${K} × heat; forming: every ${FORM_EVERY} sweeps, each cell on with heat ≥ ${HOT} gets a gate of the cells on within r (unless ${EXPLAINED * 100}% explained); episode ${EPISODE} sweeps with the arm's heat effects, then tests (${TEST} sweeps each) without; ${TRIALS} trials, a fresh substrate each`);
const started = Date.now();

// ── Scenario 1: a wrong memory ──
say();
say(`Scenario 1 · a memory X and a wrong memory F (16 of X's cells, 32 other cells in X's patch); episode: X cued from a corner third`);
say(`  arm          | episode: strain first → last · heat first → last · gates formed | test, X re-cued: X · F's own · strain · clean X / X with F | test, F cued: F's own · X`);
for (const arm of ARMS) {
  const acc = { s0: 0, s1: 0, h0: 0, h1: 0, formed: 0, x: 0, f: 0, strain: 0, clean: 0, withF: 0, fF: 0, fX: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const random = makeRandom(2500000 + t); // the same memories, F and cues for every arm
    const build = makeRandom(2510000 + t);
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const X = memories[0], centre = centreOf(X), inX = new Set(X);
    const patch = []; for (let c = 0; c < SIDE * SIDE; c++) if (pointDist(c, centre) <= 8 && !inX.has(c)) patch.push(c);
    const F = [...random.choose(X, 16), ...random.choose(patch, 32)], fOwn = F.filter((c) => !inX.has(c));
    const sub = buildSheet([...memories, F], R);
    const region = regionAround(centre);
    const ep = cornerOf(X, random);
    sub.clear(); sub.hold(ep.slice(0, 16));
    const log = run(sub, EPISODE, arm, true, region, random);
    acc.s0 += log.strainFirst / TRIALS; acc.s1 += log.strainLast / TRIALS; acc.h0 += log.heatFirst / TRIALS; acc.h1 += log.heatLast / TRIALS; acc.formed += log.formed / TRIALS;
    // test: X from a different corner
    const tc = cornerOf(X, random), cue = tc.slice(0, 16), free = tc.slice(16);
    sub.clear(); sub.hold(cue);
    const tl = run(sub, TEST, arm, false, region, random);
    const xr = mean(free.map((c) => sub.on[c])), fr = mean(fOwn.map((c) => sub.on[c]));
    acc.x += xr / TRIALS; acc.f += fr / TRIALS; acc.strain += tl.strainLast / TRIALS;
    if (xr >= 0.8 && fr < 0.1) acc.clean++; if (xr >= 0.5 && fr >= 0.5) acc.withF++;
    // test: F from a third of its own cells
    const fc = cornerOf(fOwn, random);
    sub.clear(); sub.hold(fc.slice(0, 11));
    run(sub, TEST, arm, false, region, random);
    acc.fF += mean(fc.slice(11).map((c) => sub.on[c])) / TRIALS; acc.fX += mean(X.map((c) => sub.on[c])) / TRIALS;
  }
  results.one.push({ arm: arm.name, ...acc });
  say(`  ${arm.name.padEnd(12)} | ${acc.s0.toFixed(1).padStart(4)} → ${acc.s1.toFixed(1).padStart(4)} · ${acc.h0.toFixed(0).padStart(4)} → ${acc.h1.toFixed(0).padStart(4)} · ${acc.formed.toFixed(0).padStart(4)}          | ${pct(acc.x)} · ${pct(acc.f)} · ${acc.strain.toFixed(1).padStart(4)} · ${acc.clean} / ${acc.withF} of ${TRIALS}           | ${pct(acc.fF)} · ${pct(acc.fX)}`);
}

// ── Scenario 2: a contradiction between two memories ──
say();
say(`Scenario 2 · two overlapping memories A and B cued from opposite corners for the episode; tests: each alone`);
say(`  arm          | episode: strain first → last · heat first → last · gates formed | test A alone: A · B's cells | test B alone: B · A's cells`);
for (const arm of ARMS) {
  const acc = { s0: 0, s1: 0, h0: 0, h1: 0, formed: 0, aa: 0, ab: 0, bb: 0, ba: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const random = makeRandom(2520000 + t);
    const build = makeRandom(2530000 + t);
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const centres = memories.map(centreOf);
    let pair = null;
    for (let guard = 0; guard < 100000 && !pair; guard++) { const a = random.below(M), b = random.below(M); if (a === b) continue; const d = pointDist(Math.round(centres[b][1] + 64) % 64 * SIDE + Math.round(centres[b][0] + 64) % 64, centres[a]); if (d >= 5 && d <= 10) pair = [a, b]; } // iteration limit
    const [a, b] = pair, A = memories[a], B = memories[b], inA = new Set(A), inB = new Set(B);
    const sub = buildSheet(memories, R);
    const mid = [(centres[a][0] + centres[b][0]) / 2, (centres[a][1] + centres[b][1]) / 2];
    const region = regionAround(mid);
    const far = (cells, other) => [...cells].sort((x, y) => pointDist(y, other) - pointDist(x, other));
    sub.clear(); sub.hold([...far(A, centres[b]).slice(0, 16), ...far(B, centres[a]).slice(0, 16)]);
    const log = run(sub, EPISODE, arm, true, region, random);
    acc.s0 += log.strainFirst / TRIALS; acc.s1 += log.strainLast / TRIALS; acc.h0 += log.heatFirst / TRIALS; acc.h1 += log.heatLast / TRIALS; acc.formed += log.formed / TRIALS;
    for (const [mem, other, inOther, key] of [[A, B, inB, 'a'], [B, A, inA, 'b']]) {
      const c = cornerOf(mem, random), cue = c.slice(0, 16), free = c.slice(16);
      sub.clear(); sub.hold(cue);
      run(sub, TEST, arm, false, region, random);
      const own = mean(free.filter((x) => !inOther.has(x)).map((x) => sub.on[x])), otherOn = mean(other.filter((x) => !mem.includes(x)).map((x) => sub.on[x]));
      if (key === 'a') { acc.aa += own / TRIALS; acc.ab += otherOn / TRIALS; } else { acc.bb += own / TRIALS; acc.ba += otherOn / TRIALS; }
    }
  }
  results.two.push({ arm: arm.name, ...acc });
  say(`  ${arm.name.padEnd(12)} | ${acc.s0.toFixed(1).padStart(4)} → ${acc.s1.toFixed(1).padStart(4)} · ${acc.h0.toFixed(0).padStart(4)} → ${acc.h1.toFixed(0).padStart(4)} · ${acc.formed.toFixed(0).padStart(4)}          | ${pct(acc.aa)} · ${pct(acc.ab)}            | ${pct(acc.bb)} · ${pct(acc.ba)}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

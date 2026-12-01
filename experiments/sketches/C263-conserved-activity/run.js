// C263 · Conserved activity. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, R = 4, BETA = 1, T = 0.5, TEMP = 0.25, SWEEPS = 200, TRIALS = 16, CUE = 16;
const CHECKS = [10, 50, 200];
const ARMS = [
  { name: 'baseline (not conserved)', conserved: false, tokens: 64 },
  ...[16, 64, 256].flatMap((n) => [{ name: `local, ${n} tokens`, conserved: true, move: 'local', tokens: n }, { name: `global, ${n} tokens`, conserved: true, move: 'global', tokens: n }]),
];
const out = [], results = { one: [], two: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const centreOf = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };
const cornerOf = (cells, random) => { const a = cells[random.below(cells.length)]; return [...cells].sort((p, q) => distance(p, a) - distance(q, a)); };

// a cell's drive as a sweep would see it (no gates: very low)
const drive = (sub, c) => { const m = sub.bestMargin(c, T); return (m === -Infinity ? -100 : m) - BETA * sub.rivalsNear(c, neighbours); };

// one sweep: conserved (a move attempt per free token) or ordinary
function step(sub, arm, tokens, random) {
  if (!arm.conserved) { sub.sweep(random, { t: T, beta: 0, temperature: TEMP, inhibition: { neighbours, beta: BETA } }); return; }
  for (let k = 0; k < tokens.length; k++) {
    const i = random.below(tokens.length), a = tokens[i];
    const b = arm.move === 'local' ? neighbours[a][random.below(neighbours[a].length)] : random.below(SIDE * SIDE);
    if (sub.on[b]) continue;
    sub.set(a, 0);
    const da = drive(sub, a), db = drive(sub, b);
    if (random.next() < 1 / (1 + Math.exp(-(db - da) / TEMP))) { sub.set(b, 1); tokens[i] = b; } else sub.set(a, 1);
  }
}
const scatter = (sub, n, random) => { const tokens = []; for (let guard = 0; tokens.length < n && guard < 100000; guard++) { const c = random.below(SIDE * SIDE); if (!sub.on[c]) { sub.set(c, 1); tokens.push(c); } } return tokens; }; // iteration limit
const freeOn = (sub) => { const list = []; for (let c = 0; c < SIDE * SIDE; c++) if (sub.on[c] && !sub.held[c]) list.push(c); return list; };

say(`C263 · conserved activity · 64 × 64 sheet, ${M} local memories of ${SIZE} (patch 8), gates r ${R} (t ${T}), inhibition β ${BETA}, temperature ${TEMP}; conserved: a fixed number of free tokens, a cell on only while holding one, a move passes a token from an on cell a to an off cell b (local: within r; global: anywhere) with probability σ((drive b − drive a) / temperature); one sweep = one attempt per token; tokens start scattered; ${SWEEPS} sweeps; ${TRIALS} trials`);
const started = Date.now();

// ── Scenario 1 ──
say();
say(`Scenario 1 · X cued (${CUE} cells from a corner); at sweeps ${CHECKS.join(', ')}: X's recall · free activity near X (within 8 of its centre) · strain on the sheet; and free cells on`);
for (const arm of ARMS) {
  const acc = CHECKS.map(() => ({ x: 0, near: 0, strain: 0, on: 0 }));
  for (let trial = 0; trial < TRIALS; trial++) {
    const build = makeRandom(2800000 + trial), random = makeRandom(2810000 + trial);
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const X = memories[0], centre = centreOf(X);
    const sub = buildSheet(memories, R);
    const corner = cornerOf(X, random), cue = corner.slice(0, CUE), free = corner.slice(CUE);
    sub.clear(); sub.hold(cue);
    const tokens = scatter(sub, arm.tokens, random);
    for (let s = 0; s < SWEEPS; s++) {
      step(sub, arm, tokens, random);
      const k = CHECKS.indexOf(s + 1);
      if (k >= 0) {
        const on = freeOn(sub);
        acc[k].x += mean(free.map((c) => sub.on[c])) / TRIALS;
        acc[k].near += (on.length ? on.filter((c) => pointDist(c, centre) <= 8).length / on.length : 0) / TRIALS;
        acc[k].strain += sub.strainedNear(T, neighbours).length / TRIALS;
        acc[k].on += on.length / TRIALS;
      }
    }
  }
  results.one.push({ arm: arm.name, checks: CHECKS.map((at, k) => ({ at, ...acc[k] })) });
  say(`  ${arm.name.padEnd(25)} | ${CHECKS.map((at, k) => `${String(at).padStart(3)}: ${pct(acc[k].x)} · ${pct(acc[k].near)} · ${acc[k].strain.toFixed(0).padStart(3)} · ${acc[k].on.toFixed(0).padStart(3)} on`).join('  |  ')}`);
}

// ── Scenario 2 ──
say();
say(`Scenario 2 · X and Y far apart (centres 24+ apart), both cued; at sweep ${SWEEPS}: X's recall · Y's recall · unevenness (bigger − smaller, per trial) · free activity near either · free cells on`);
for (const arm of ARMS) {
  const acc = { x: 0, y: 0, uneven: 0, near: 0, on: 0 };
  for (let trial = 0; trial < TRIALS; trial++) {
    const build = makeRandom(2820000 + trial), random = makeRandom(2830000 + trial);
    const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
    const centres = memories.map(centreOf);
    let j = -1; for (let guard = 1; guard < M && j < 0; guard++) { const p = centres[guard]; const d = Math.hypot(Math.min(Math.abs(p[0] - centres[0][0]), 64 - Math.abs(p[0] - centres[0][0])), Math.min(Math.abs(p[1] - centres[0][1]), 64 - Math.abs(p[1] - centres[0][1]))); if (d >= 24) j = guard; }
    const X = memories[0], Y = memories[j];
    const sub = buildSheet(memories, R);
    const cx = cornerOf(X, random), cy = cornerOf(Y, random);
    sub.clear(); sub.hold([...cx.slice(0, CUE), ...cy.slice(0, CUE)]);
    const tokens = scatter(sub, arm.tokens, random);
    for (let s = 0; s < SWEEPS; s++) step(sub, arm, tokens, random);
    const xr = mean(cx.slice(CUE).map((c) => sub.on[c])), yr = mean(cy.slice(CUE).map((c) => sub.on[c]));
    const on = freeOn(sub);
    acc.x += xr / TRIALS; acc.y += yr / TRIALS; acc.uneven += Math.abs(xr - yr) / TRIALS;
    acc.near += (on.length ? on.filter((c) => pointDist(c, centres[0]) <= 8 || pointDist(c, centres[j]) <= 8).length / on.length : 0) / TRIALS;
    acc.on += on.length / TRIALS;
  }
  results.two.push({ arm: arm.name, ...acc });
  say(`  ${arm.name.padEnd(25)} | ${pct(acc.x)} · ${pct(acc.y)} · ${pct(acc.uneven)} · ${pct(acc.near)} · ${acc.on.toFixed(0).padStart(3)} on`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

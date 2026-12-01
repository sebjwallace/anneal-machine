// C255 · Travelling completion and competition. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, SWEEPS = 60, TRIALS = 20, T = 0.5;
const out = [], results = { A: [], B: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

const build = makeRandom(2100000);
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const centre = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const centres = memories.map(centre);
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };
const centreDist = (a, b) => { const dx = Math.min(Math.abs(centres[a][0] - centres[b][0]) % 64, 64 - Math.abs(centres[a][0] - centres[b][0]) % 64), dy = Math.min(Math.abs(centres[a][1] - centres[b][1]) % 64, 64 - Math.abs(centres[a][1] - centres[b][1]) % 64); return Math.hypot(dx, dy); };
const midpoint = (a, b) => { let [ax, ay] = centres[a], [bx, by] = centres[b]; if (bx - ax > 32) bx -= 64; if (ax - bx > 32) bx += 64; if (by - ay > 32) by -= 64; if (ay - by > 32) by += 64; return [((ax + bx) / 2 + 64) % 64, ((ay + by) / 2 + 64) % 64]; };

function neighbourLists(r) {
  const lists = [];
  const reach = Math.ceil(r);
  for (let c = 0; c < SIDE * SIDE; c++) {
    const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
    for (let dy = -reach; dy <= reach; dy++) for (let dx = -reach; dx <= reach; dx++) {
      if ((dx || dy) && dx * dx + dy * dy <= r * r) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
    }
    lists.push(Int32Array.from(list));
  }
  return lists;
}

say(`C255 · travelling completion and competition · ${M} local memories of ${SIZE} cells; gates within r (t ${T}); temperature 0.25; local inhibition: a cell loses β per cell on within r that is not its partner; ${SWEEPS} sweeps; ${TRIALS} trials`);
const started = Date.now();
for (const r of [4, 6]) {
  const sub = buildSheet(memories, r);
  const neighbours = neighbourLists(r);
  say();
  say(`r = ${r}`);
  say(`  Part A · one memory, corner third held: recall near · far | sweeps to 9⁄10 | spill (memory-sizes) | strained cells (end)`);
  for (const beta of [0, 0.5, 1, 2]) {
    const random = makeRandom(2110000 + 10 * r); // the same trials for every β
    const acc = { near: 0, far: 0, nine: [], spill: 0, strain: 0 };
    for (let t = 0; t < TRIALS; t++) {
      const m = memories[random.below(M)], anchor = m[random.below(SIZE)];
      const byD = [...m].sort((a, b) => distance(a, anchor) - distance(b, anchor));
      const cue = byD.slice(0, 16), rest = byD.slice(16), near = rest.slice(0, 16), far = rest.slice(16);
      sub.clear(); sub.hold(cue);
      const curve = [];
      for (let s = 0; s < SWEEPS; s++) { sub.sweep(random, { t: T, beta: 0, temperature: 0.25, inhibition: beta ? { neighbours, beta } : null }); curve.push(mean(rest.map((c) => sub.on[c]))); }
      acc.near += mean(near.map((c) => sub.on[c])) / TRIALS; acc.far += mean(far.map((c) => sub.on[c])) / TRIALS;
      const final = curve[SWEEPS - 1]; if (final > 0) acc.nine.push(curve.findIndex((v) => v >= 0.9 * final) + 1);
      const inM = new Set(m); let spill = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inM.has(c)) spill++;
      acc.spill += spill / SIZE / TRIALS;
      acc.strain += (beta ? sub.strainedNear(T, neighbours).length : 0) / TRIALS;
    }
    results.A.push({ r, beta, ...acc, nine: mean(acc.nine) });
    say(`    β ${String(beta).padEnd(3)} | ${pct(acc.near)} · ${pct(acc.far)} | ${mean(acc.nine).toFixed(1).padStart(4)} | ${acc.spill.toFixed(2).padStart(5)} | ${acc.strain.toFixed(1)}`);
  }
  // Part B: pairs of overlapping memories, cued from their far corners
  const pairs = [];
  for (let a = 0; a < M; a++) for (let b = a + 1; b < M; b++) { const d = centreDist(a, b); if (d >= 5 && d <= 10) pairs.push([a, b]); }
  say(`  Part B · two overlapping memories (${pairs.length} candidate pairs), each cued from its corner furthest from the other: far-half recall A · B | the stretch between: held by A · B · neither | strain: cells · distance from the midpoint (strained vs all on)`);
  for (const beta of [0, 0.5, 1, 2]) {
    const random = makeRandom(2120000 + 10 * r);
    const acc = { farA: 0, farB: 0, ownA: 0, ownB: 0, neither: 0, strain: 0, dStrain: [], dOn: [] };
    for (let t = 0; t < TRIALS; t++) {
      const [a, b] = pairs[random.below(pairs.length)];
      const mid = midpoint(a, b);
      const cueOf = (i, j) => [...memories[i]].sort((x, y) => pointDist(y, centres[j]) - pointDist(x, centres[j])); // furthest from j first
      const sa = cueOf(a, b), sb = cueOf(b, a);
      const cues = [...sa.slice(0, 16), ...sb.slice(0, 16)], heldSet = new Set(cues);
      const farA = sa.slice(32).filter((c) => !heldSet.has(c)), farB = sb.slice(32).filter((c) => !heldSet.has(c));
      const stretch = [...new Set([...memories[a].filter((c) => pointDist(c, centres[b]) <= 8), ...memories[b].filter((c) => pointDist(c, centres[a]) <= 8)])].filter((c) => !heldSet.has(c));
      const inA = new Set(memories[a]), inB = new Set(memories[b]);
      sub.clear(); sub.hold(cues);
      for (let s = 0; s < SWEEPS; s++) sub.sweep(random, { t: T, beta: 0, temperature: 0.25, inhibition: beta ? { neighbours, beta } : null });
      acc.farA += mean(farA.map((c) => sub.on[c])) / TRIALS; acc.farB += mean(farB.map((c) => sub.on[c])) / TRIALS;
      let oa = 0, ob = 0, none = 0;
      for (const c of stretch) { if (!sub.on[c]) { none++; continue; } if (inA.has(c) && !inB.has(c)) oa++; else if (inB.has(c) && !inA.has(c)) ob++; else { oa += 0.5; ob += 0.5; } }
      acc.ownA += oa / stretch.length / TRIALS; acc.ownB += ob / stretch.length / TRIALS; acc.neither += none / stretch.length / TRIALS;
      if (beta) { const st = sub.strainedNear(T, neighbours); acc.strain += st.length / TRIALS; for (const c of st) acc.dStrain.push(pointDist(c, mid)); }
      for (let c = 0; c < sub.size; c++) if (sub.on[c] && !sub.held[c]) acc.dOn.push(pointDist(c, mid));
    }
    results.B.push({ r, beta, ...acc, dStrain: mean(acc.dStrain), dOn: mean(acc.dOn) });
    say(`    β ${String(beta).padEnd(3)} | ${pct(acc.farA)} · ${pct(acc.farB)} | ${pct(acc.ownA)} · ${pct(acc.ownB)} · ${pct(acc.neither)} | ${acc.strain.toFixed(1).padStart(5)} · ${acc.dStrain.length ? mean(acc.dStrain).toFixed(1) : '–'} vs ${mean(acc.dOn).toFixed(1)}`);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

// ── Check added after the first run (disclosed): in Part B, memory A (the lower-numbered of each pair) held more than B
// in every row. The rows reuse the same 20 pairs, so this may belong to those pairs. The same measure with 100 fresh
// pairs at r = 6, β = 1, and with A and B's roles swapped.
if (process.env.CHECK) {
  out.length = 0;
  const r = 6, beta = 1, sub2 = buildSheet(memories, r), neighbours = neighbourLists(r);
  const pairs = [];
  for (let a = 0; a < M; a++) for (let b = a + 1; b < M; b++) { const d = centreDist(a, b); if (d >= 5 && d <= 10) pairs.push([a, b]); }
  say(`C255 check (added after the first run) · r ${r}, β ${beta}, 100 fresh pairs: far-half recall of the first and second memory, as listed and swapped`);
  for (const swap of [false, true]) {
    const random = makeRandom(2130000);
    let f1 = 0, f2 = 0;
    for (let t = 0; t < 100; t++) {
      let [a, b] = pairs[random.below(pairs.length)]; if (swap) [a, b] = [b, a];
      const cueOf = (i, j) => [...memories[i]].sort((x, y) => pointDist(y, centres[j]) - pointDist(x, centres[j]));
      const sa = cueOf(a, b), sb = cueOf(b, a), cues = [...sa.slice(0, 16), ...sb.slice(0, 16)], heldSet = new Set(cues);
      sub2.clear(); sub2.hold(cues);
      for (let s = 0; s < SWEEPS; s++) sub2.sweep(random, { t: T, beta: 0, temperature: 0.25, inhibition: { neighbours, beta } });
      f1 += mean(sa.slice(32).filter((c) => !heldSet.has(c)).map((c) => sub2.on[c])) / 100;
      f2 += mean(sb.slice(32).filter((c) => !heldSet.has(c)).map((c) => sub2.on[c])) / 100;
    }
    say(`  ${swap ? 'swapped' : 'as listed'}: first ${pct(f1)} · second ${pct(f2)}`);
  }
  fs.writeFileSync(path.join(__dirname, 'out-check.txt'), out.join('\n') + '\n');
}

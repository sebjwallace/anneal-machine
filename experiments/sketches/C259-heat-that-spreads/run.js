// C259 · Heat that spreads. See hypothesis.md.
// node run.js
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const M = 100, SIZE = 48, R = 4, BETA = 1, T = 0.5, T0 = 0.25, SWEEPS = 200, LAST = 50, TRIALS = 16;
const D = 0.2, COOL = 0.1, READ_WITHIN = 16;
const out = [], results = { A: [], B: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);

const build = makeRandom(2100000); // C255's memories
const memories = Array.from({ length: M }, () => makeMemory('local', SIZE, build));
const centre = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const centres = memories.map(centre);
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };
const centreDist = (a, b) => pointDist(Math.round(centres[b][1] + 64) % 64 * SIDE + Math.round(centres[b][0] + 64) % 64, centres[a]);
const midpoint = (a, b) => { let [ax, ay] = centres[a], [bx, by] = centres[b]; if (bx - ax > 32) bx -= 64; if (ax - bx > 32) bx += 64; if (by - ay > 32) by -= 64; if (ay - by > 32) by += 64; return [((ax + bx) / 2 + 64) % 64, ((ay + by) / 2 + 64) % 64]; };

const sub = buildSheet(memories, R);
const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) if ((dx || dy) && dx * dx + dy * dy <= R * R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const four = Array.from({ length: SIDE * SIDE }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE); return [((y + 1) % SIDE) * SIDE + x, ((y - 1 + SIDE) % SIDE) * SIDE + x, y * SIDE + (x + 1) % SIDE, y * SIDE + (x - 1 + SIDE) % SIDE]; });

// strained cells among `region`: free, off, a gate open, a rival on nearby
function strainedIn(region) {
  const st = [];
  for (const c of region) if (!sub.held[c] && !sub.on[c] && sub.ownedGates[c].length && sub.bestMargin(c, T) >= 0 && sub.rivalsNear(c, neighbours) > 0) st.push(c);
  return st;
}
// one sweep of the heat field: produced by strain, spread to the four neighbours, cooled
function stepHeat(heat, strained) {
  for (const c of strained) heat[c] += 1;
  const next = new Float64Array(heat.length);
  for (let c = 0; c < heat.length; c++) { const n = four[c]; next[c] = heat[c] + D * ((heat[n[0]] + heat[n[1]] + heat[n[2]] + heat[n[3]]) / 4 - heat[c]); }
  for (let c = 0; c < heat.length; c++) heat[c] = next[c] * (1 - COOL);
}

say(`C259 · heat that spreads · C255's sheet (${M} local memories of ${SIZE} cells, gates within r ${R}, t ${T}, local inhibition β ${BETA} between non-partners); heat: +1 per strained cell per sweep, spreads ${D} towards its four neighbours' average, cools ${COOL}; each cell's temperature = ${T0} + k × heat; ${SWEEPS} sweeps; ${TRIALS} trials; strain read within ${READ_WITHIN} of the cued memories`);
const started = Date.now();
const pairs = [];
for (let a = 0; a < M; a++) for (let b = a + 1; b < M; b++) { const d = pointDist(Math.round(centres[b][1] + 64) % 64 * SIDE + Math.round(centres[b][0] + 64) % 64, centres[a]); if (d >= 5 && d <= 10) pairs.push([a, b]); }

say();
say(`Part A · two overlapping memories cued from their far corners (${pairs.length} candidate pairs)`);
say(`   k  | facing half: first · second | stretch: first · second · empty | strain | heat: total · distance from midpoint (heat vs active) | churn per sweep: near midpoint · elsewhere`);
for (const k of [0, 0.5, 1, 2]) {
  const random = makeRandom(2400000); // the same pairs and cues for every k
  const acc = { fa: 0, fb: 0, oa: 0, ob: 0, empty: 0, strain: 0, heat: 0, dHeat: [], dOn: [], churnNear: 0, churnFar: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const [a, b] = pairs[random.below(pairs.length)], mid = midpoint(a, b);
    const cueOf = (i, j) => [...memories[i]].sort((x, y) => pointDist(y, centres[j]) - pointDist(x, centres[j]));
    const sa = cueOf(a, b), sb = cueOf(b, a), cues = [...sa.slice(0, 16), ...sb.slice(0, 16)], heldSet = new Set(cues);
    const farA = sa.slice(32).filter((c) => !heldSet.has(c)), farB = sb.slice(32).filter((c) => !heldSet.has(c));
    const inA = new Set(memories[a]), inB = new Set(memories[b]);
    const stretch = [...new Set([...memories[a].filter((c) => pointDist(c, centres[b]) <= 8), ...memories[b].filter((c) => pointDist(c, centres[a]) <= 8)])].filter((c) => !heldSet.has(c));
    const region = []; for (let c = 0; c < SIDE * SIDE; c++) if (pointDist(c, mid) <= READ_WITHIN) region.push(c);
    const both = [...new Set([...memories[a], ...memories[b]])].filter((c) => !heldSet.has(c));
    const nearMid = both.filter((c) => pointDist(c, mid) <= 4), elsewhere = both.filter((c) => pointDist(c, mid) > 4);
    sub.clear(); sub.hold(cues);
    const heat = new Float64Array(SIDE * SIDE), field = new Float64Array(SIDE * SIDE).fill(T0);
    let strainSum = 0, flipsNear = 0, flipsFar = 0;
    for (let s = 0; s < SWEEPS; s++) {
      const before = Uint8Array.from(sub.on);
      sub.sweep(random, { t: T, beta: 0, temperature: T0, inhibition: { neighbours, beta: BETA }, temperatureField: k ? field : null });
      const strained = strainedIn(region);
      if (k) { stepHeat(heat, strained); for (let c = 0; c < field.length; c++) field[c] = T0 + k * heat[c]; }
      if (s >= SWEEPS - LAST) {
        strainSum += strained.length / LAST;
        for (const c of nearMid) if (before[c] !== sub.on[c]) flipsNear++;
        for (const c of elsewhere) if (before[c] !== sub.on[c]) flipsFar++;
      }
    }
    acc.fa += mean(farA.map((c) => sub.on[c])) / TRIALS; acc.fb += mean(farB.map((c) => sub.on[c])) / TRIALS;
    let oa = 0, ob = 0, none = 0; for (const c of stretch) { if (!sub.on[c]) { none++; continue; } if (inA.has(c) && !inB.has(c)) oa++; else if (inB.has(c) && !inA.has(c)) ob++; else { oa += 0.5; ob += 0.5; } }
    acc.oa += oa / stretch.length / TRIALS; acc.ob += ob / stretch.length / TRIALS; acc.empty += none / stretch.length / TRIALS;
    acc.strain += strainSum / TRIALS;
    let total = 0, wd = 0; for (const c of region) { total += heat[c]; wd += heat[c] * pointDist(c, mid); }
    acc.heat += total / TRIALS; if (total > 0) acc.dHeat.push(wd / total);
    for (let c = 0; c < sub.size; c++) if (sub.on[c] && !sub.held[c]) acc.dOn.push(pointDist(c, mid));
    acc.churnNear += (nearMid.length ? flipsNear / nearMid.length / LAST : 0) / TRIALS; acc.churnFar += (elsewhere.length ? flipsFar / elsewhere.length / LAST : 0) / TRIALS;
  }
  results.A.push({ k, ...acc, dHeat: mean(acc.dHeat), dOn: mean(acc.dOn) });
  say(`  ${String(k).padStart(3)} | ${pct(acc.fa)} · ${pct(acc.fb)}               | ${pct(acc.oa)} · ${pct(acc.ob)} · ${pct(acc.empty)}          | ${acc.strain.toFixed(1).padStart(6)} | ${acc.heat.toFixed(1).padStart(6)} · ${acc.dHeat.length ? mean(acc.dHeat).toFixed(1) : '  –'} vs ${mean(acc.dOn).toFixed(1)}                     | ${acc.churnNear.toFixed(3)} · ${acc.churnFar.toFixed(3)}`);
}

say();
say(`Part B · one memory, corner third held`);
say(`   k  | recall near · far | spill | strain | heat (total)`);
for (const k of [0, 0.5, 1, 2]) {
  const random = makeRandom(2410000);
  const acc = { near: 0, far: 0, spill: 0, strain: 0, heat: 0 };
  for (let t = 0; t < TRIALS; t++) {
    const i = random.below(M), m = memories[i], anchor = m[random.below(SIZE)];
    const byD = [...m].sort((x, y) => distance(x, anchor) - distance(y, anchor)), cue = byD.slice(0, 16), rest = byD.slice(16);
    const region = []; for (let c = 0; c < SIDE * SIDE; c++) if (pointDist(c, centres[i]) <= READ_WITHIN) region.push(c);
    sub.clear(); sub.hold(cue);
    const heat = new Float64Array(SIDE * SIDE), field = new Float64Array(SIDE * SIDE).fill(T0);
    let strainSum = 0;
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: T, beta: 0, temperature: T0, inhibition: { neighbours, beta: BETA }, temperatureField: k ? field : null });
      const strained = strainedIn(region);
      if (k) { stepHeat(heat, strained); for (let c = 0; c < field.length; c++) field[c] = T0 + k * heat[c]; }
      if (s >= SWEEPS - LAST) strainSum += strained.length / LAST;
    }
    acc.near += mean(rest.slice(0, 16).map((c) => sub.on[c])) / TRIALS; acc.far += mean(rest.slice(16).map((c) => sub.on[c])) / TRIALS;
    const inM = new Set(m); let spill = 0; for (let c = 0; c < sub.size; c++) if (sub.on[c] && !inM.has(c)) spill++;
    acc.spill += spill / SIZE / TRIALS; acc.strain += strainSum / TRIALS;
    let total = 0; for (const c of region) total += heat[c]; acc.heat += total / TRIALS;
  }
  results.B.push({ k, ...acc });
  say(`  ${String(k).padStart(3)} | ${pct(acc.near)} · ${pct(acc.far)}       | ${acc.spill.toFixed(2)} | ${acc.strain.toFixed(1).padStart(6)} | ${acc.heat.toFixed(1)}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

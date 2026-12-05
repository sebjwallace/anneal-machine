// C415 · Spirals in form: organs made one at a time on a growing tip's rim where inhibition from existing organs is lowest; organs drift outward with growth.
// Part 2: LAM env (reach of inhibition); bug fix: a new organ's first beat on the step after it forms.
// Inhibition carried as a field (felt at once) or by pulses (beats travelling outward as rings). See hypothesis.md. node sim.js <field|pulses> <g> <seed> → out/<arm>-g<g>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], g = Number(process.argv[3]), seed = Number(process.argv[4]), rng = makeRandom(41500001 + seed * 1000 + Math.round(g * 1e4) + (ARM === 'pulses' ? 77 : 0));
const LAM = Number(process.env.LAM || 0.5), THRESH = 0.3, ORGANS = 400, MAX = 400000, RIM = 720, NOISE = Math.PI / 180, BEAT = 20, SPEED = 0.05, FADE = 0.9, FAR = 1 + 8 * LAM;
const org = [{ r: 1, a: 0, t: 0 }], rimA = Float64Array.from({ length: RIM }, (_, k) => 2 * Math.PI * k / RIM);
const I = new Float64Array(RIM), hist = Array.from({ length: BEAT }, () => new Float64Array(RIM)); let rings = [];
let t = 0, tries = 0;
for (t = 1; t < MAX && org.length < ORGANS; t++) { // bounded by MAX
  for (const o of org) o.r *= 1 + g;
  const near = org.filter((o) => o.r < FAR);
  let inh;
  if (ARM === 'field') { inh = new Float64Array(RIM); for (const o of near) { const ox = o.r * Math.cos(o.a), oy = o.r * Math.sin(o.a); for (let k = 0; k < RIM; k++) inh[k] += Math.exp(-Math.hypot(Math.cos(rimA[k]) - ox, Math.sin(rimA[k]) - oy) / LAM); } }
  else { // pulses: each organ beats every BEAT steps from where it is; a beat is a ring growing at SPEED; when it passes a rim point it adds 2·e^(−d/λ) there; inhibition fades by FADE per step; the rim reads its mean over the last BEAT steps
    for (const o of near) if ((t - o.t - 1) % BEAT === 0) rings.push({ x: o.r * Math.cos(o.a), y: o.r * Math.sin(o.a), t0: t });
    for (let k = 0; k < RIM; k++) I[k] *= FADE;
    for (const q of rings) { const R0 = SPEED * (t - 1 - q.t0), R1 = SPEED * (t - q.t0); for (let k = 0; k < RIM; k++) { const d = Math.hypot(Math.cos(rimA[k]) - q.x, Math.sin(rimA[k]) - q.y); if (d > R0 && d <= R1) I[k] += 2 * Math.exp(-d / LAM); } }
    rings = rings.filter((q) => SPEED * (t - q.t0) < FAR + 1);
    hist[t % BEAT].set(I); inh = new Float64Array(RIM); for (const h of hist) for (let k = 0; k < RIM; k++) inh[k] += h[k] / BEAT;
  }
  let kmin = 0; for (let k = 1; k < RIM; k++) if (inh[k] < inh[kmin]) kmin = k;
  if (inh[kmin] < THRESH && t > (ARM === 'pulses' ? 3 * BEAT : 0)) org.push({ r: 1, a: rimA[kmin] + NOISE * (2 * rng.next() - 1), t });
}
const div = []; for (let k = 1; k < org.length; k++) { let d = ((org[k].a - org[k - 1].a) * 180 / Math.PI) % 360; if (d < 0) d += 360; if (d > 180) d = 360 - d; div.push(d); }
const last = div.slice(-200).sort((a, b) => a - b), med = last.length ? last[Math.floor(last.length / 2)] : null;
const res = { arm: ARM, lam: LAM, g, seed, organs: org.length, steps: t, medianDivergence: med === null ? null : +med.toFixed(2), divergence: div.map((v) => +v.toFixed(2)), organsList: org.map((o) => [+o.r.toFixed(4), +o.a.toFixed(4), o.t]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-L${LAM}-s${seed}.json`), JSON.stringify(res));
console.log(`${ARM} λ ${LAM} g ${g} s${seed} · organs ${org.length} in ${t} steps · median divergence (last 200) ${res.medianDivergence}° · last 8: ${div.slice(-8).map((v) => v.toFixed(1)).join(' ')}`);

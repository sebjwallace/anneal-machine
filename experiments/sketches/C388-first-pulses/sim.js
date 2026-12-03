// C388 · First pulses on a connectome (Greenberg–Hastings excitable cells: fire when arriving weight >= threshold, one step active, 8 steps refractory).
// node sim.js <tissue> <local|fibres|fast> <threshold> → out/s<seed>-<wiring>-t<threshold>.json (with firing times per step for video)
'use strict';
const fs = require('fs'), path = require('path');
const [seedArg, WIRING, thArg] = process.argv.slice(2), seed = Number(seedArg || 1), TH = Number(thArg || 1), REFRACT = 8, STEPS = 300;
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'connectome', `s${seed}.json`))), N = C.cells.length;
// outgoing links: local both ways; fibres one way (a: source centre, b: target wall)
const out = Array.from({ length: N }, () => []);
for (const e of C.edges) {
  if (e.kind === 'local') { out[e.a].push([e.b, 1, 1]); out[e.b].push([e.a, 1, 1]); }
  else if (WIRING !== 'local') out[e.a].push([e.b, e.weight, WIRING === 'fast' ? 1 : e.delay]);
}
// start: centre cells of the first red unit (the lowest unit number among centre cells)
const redUnits = [...new Set(C.cells.filter((c) => c.role === 'centre' && c.unit >= 0).map((c) => c.unit))].sort((a, b) => a - b), startUnit = redUnits[0];
const maxDelay = Math.max(1, ...C.edges.map((e) => e.delay)), incoming = Array.from({ length: maxDelay + 2 }, () => new Float64Array(N));
const state = new Int32Array(N); // 0 rest, >0 refractory steps left
const firstFire = new Int32Array(N).fill(-1), firedAt = []; let fired = C.cells.map((c, i) => i).filter((i) => C.cells[i].role === 'centre' && C.cells[i].unit === startUnit);
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  firedAt.push(fired);
  for (const i of fired) { if (firstFire[i] < 0) firstFire[i] = t; state[i] = REFRACT + 1; for (const [j, w, d] of out[i]) incoming[(t + d) % incoming.length][j] += w; }
  const nextSlot = incoming[(t + 1) % incoming.length], next = [];
  for (let i = 0; i < N; i++) { if (state[i] > 0) state[i]--; if (state[i] === 0 && nextSlot[i] >= TH) next.push(i); }
  nextSlot.fill(0); fired = next;
}
const ever = [...firstFire].filter((v) => v >= 0).sort((a, b) => a - b), t90 = ever.length ? ever[Math.ceil(0.9 * ever.length) - 1] : null;
const arrival = redUnits.filter((u) => u !== startUnit).map((u) => { const ts = C.cells.map((c, i) => (c.role === 'centre' && c.unit === u ? firstFire[i] : -1)).filter((v) => v >= 0); return ts.length ? Math.min(...ts) : null; });
const persist = new Set(firedAt.slice(STEPS - 50).flat()).size;
const res = { seed, wiring: WIRING, threshold: TH, startUnit, everShare: +(ever.length / N).toFixed(3), t90, arrival, persist, activeCounts: firedAt.map((f) => f.length), firedAt };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${WIRING}-t${TH}.json`), JSON.stringify(res));
console.log(`s${seed} ${WIRING} θ${TH} · ever fired ${res.everShare} · steps to 90% ${t90} · arrival at other red units ${arrival.map((v) => (v === null ? '-' : v)).join(',')} · cells firing in last 50 steps ${persist}`);

// C390 · Inhibition that reaches (C389's model and connectome; wide inhibition: inhibitory cells quieten all cells within H local hops; or a global brake: threshold 1 + beta x share fired last step).
// node sim.js <tissue> <wide|brake> <H or beta> → out/s<seed>-<mode>-<param>.json
'use strict';
const fs = require('fs'), path = require('path');
// Part 2: graded inputs. Every link's weight is scaled by W_LINK (0.35: a cell needs about three firing neighbours, or a fibre bundle of three or more, to reach threshold 1);
// inhibition per inhibitory cell is g x W_LINK. Part 1 (whole-unit inputs) is in part1/.
const W_LINK = Number(process.env.WLINK || 0.35);
const [seedArg, MODE, pArg] = process.argv.slice(2), seed = Number(seedArg || 1), PARAM = Number(pArg), PLACE = 'sprinkled', G = MODE === 'wide' ? 1 : 0, HOPS = MODE === 'wide' ? PARAM : 1, BETA = MODE === 'brake' ? PARAM : 0, WIRING = 'fibres', TH = 1, REFRACT = 8, STEPS = 300, LINGER = 3;
const { makeRandom } = require('./lab/random.js');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'connectome', `s${seed}.json`))), N = C.cells.length;
// outgoing links: local both ways; fibres one way (a: source centre, b: target wall)
const out = Array.from({ length: N }, () => []);
for (const e of C.edges) {
  if (e.kind === 'local') { out[e.a].push([e.b, W_LINK, 1]); out[e.b].push([e.a, W_LINK, 1]); }
  else if (WIRING !== 'local') out[e.a].push([e.b, e.weight * W_LINK, WIRING === 'fast' ? 1 : e.delay]);
}
// inhibitory cells: a fixed random 20% of non-centre cells (sprinkled) or all wall cells (walls)
const rng = makeRandom(38900001 + seed * 1000), inhib = new Uint8Array(N);
for (let i = 0; i < N; i++) { const r = rng.next(); if (C.cells[i].role === 'centre') continue; if (MODE === 'wide' && r < 0.2) inhib[i] = 1; }
const localNb = Array.from({ length: N }, () => []); for (const e of C.edges) if (e.kind === 'local') { localNb[e.a].push(e.b); localNb[e.b].push(e.a); }
// cells within HOPS local hops of each inhibitory cell (its reach)
const reach = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) if (inhib[i]) { const d = new Map([[i, 0]]), q = [i]; let h = 0; while (h < q.length) { const x = q[h++]; if (d.get(x) >= HOPS) continue; for (const y of localNb[x]) if (!d.has(y)) { d.set(y, d.get(x) + 1); q.push(y); } } d.delete(i); reach[i] = [...d.keys()]; }
// start: centre cells of the first red unit (the lowest unit number among centre cells)
const redUnits = [...new Set(C.cells.filter((c) => c.role === 'centre' && c.unit >= 0).map((c) => c.unit))].sort((a, b) => a - b), startUnit = redUnits[0];
const maxDelay = Math.max(1, ...C.edges.map((e) => e.delay)), incoming = Array.from({ length: maxDelay + 2 }, () => new Float64Array(N));
const state = new Int32Array(N); // 0 rest, >0 refractory steps left
const firstFire = new Int32Array(N).fill(-1), firedAt = []; let fired = C.cells.map((c, i) => i).filter((i) => C.cells[i].role === 'centre' && C.cells[i].unit === startUnit);
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  firedAt.push(fired);
  for (const i of fired) { if (firstFire[i] < 0) firstFire[i] = t; state[i] = REFRACT + 1;
    if (inhib[i] && G > 0) { for (const j of reach[i]) for (let k = 1; k <= LINGER; k++) incoming[(t + k) % incoming.length][j] -= G * W_LINK; }
    else for (const [j, w, d] of out[i]) incoming[(t + d) % incoming.length][j] += w; }
  const nextSlot = incoming[(t + 1) % incoming.length], next = [];
  const thNow = TH + BETA * fired.length / N; // global brake (BETA 0 in wide mode)
  for (let i = 0; i < N; i++) { if (state[i] > 0) state[i]--; if (state[i] === 0 && nextSlot[i] >= thNow) next.push(i); }
  nextSlot.fill(0); fired = next;
}
const ever = [...firstFire].filter((v) => v >= 0).sort((a, b) => a - b), t90 = ever.length ? ever[Math.ceil(0.9 * ever.length) - 1] : null;
const arrival = redUnits.filter((u) => u !== startUnit).map((u) => { const ts = C.cells.map((c, i) => (c.role === 'centre' && c.unit === u ? firstFire[i] : -1)).filter((v) => v >= 0); return ts.length ? Math.min(...ts) : null; });
const persist = new Set(firedAt.slice(STEPS - 50).flat()).size;
const contained = ever.length / N < 0.5 && arrival.some((v) => v !== null) && persist === 0;
const res = { seed, mode: MODE, param: PARAM, place: PLACE, g: G, inhibCount: inhib.reduce((a, b) => a + b, 0), contained, wiring: WIRING, threshold: TH, startUnit, everShare: +(ever.length / N).toFixed(3), t90, arrival, persist, activeCounts: firedAt.map((f) => f.length), firedAt };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${MODE}-${PARAM}.json`), JSON.stringify(res));
console.log(`s${seed} ${MODE} ${PARAM} (inhibitory ${res.inhibCount}) · contained ${contained} · ever fired ${res.everShare} · steps to 90% ${t90} · arrival at other red units ${arrival.map((v) => (v === null ? '-' : v)).join(',')} · cells firing in last 50 steps ${persist}`);

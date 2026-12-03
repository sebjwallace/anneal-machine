// C395 · Coupling sweep: C394's sim on connectome-<NET>, started in the units in START (comma list); per-ring order and periods; phase locking between units 27 and 25. From C394:
// C394 · Rhythms interacting: C393's sim on connectome-<a|b|ab>, 1,000 steps, start in unit START (shared), in-order share for both rings, periods per unit. From C393:
// C393 · A loop rhythm (C392's probabilistic cells, 600 steps, on the ring connectome or the control (C392's, opposite-unit fibres); brake β; unit events and ring order).
// node sim.js <tissue> <ring|control> <beta> <repeat> → out/s<seed>-<net>-b<beta>-r<repeat>.json
'use strict';
const fs = require('fs'), path = require('path');
const W_LINK = 1;
const [seedArg, NET, pArg, repArg] = process.argv.slice(2), MODE = 'brake', REP = Number(repArg || 1), TEMP = 0.5, seed = Number(seedArg || 1), PARAM = Number(pArg), PLACE = 'sprinkled', G = MODE === 'wide' ? Number(process.env.G || 1) : 0, HOPS = MODE === 'wide' ? PARAM : 1, BETA = MODE === 'brake' ? PARAM : 0, WIRING = 'fibres', TH = 4, REFRACT = 8, STEPS = 1000, LINGER = 3;
const { makeRandom } = require('./lab/random.js');
const C = JSON.parse(fs.readFileSync(path.join(__dirname, 'connectome-' + NET, `s${seed}.json`))), N = C.cells.length;
// outgoing links: local both ways; fibres one way (a: source centre, b: target wall)
const out = Array.from({ length: N }, () => []);
for (const e of C.edges) {
  if (e.kind === 'local') { out[e.a].push([e.b, W_LINK, 1]); out[e.b].push([e.a, W_LINK, 1]); }
  else if (WIRING !== 'local') out[e.a].push([e.b, e.weight * W_LINK, WIRING === 'fast' ? 1 : e.delay]);
}
// inhibitory cells: a fixed random 20% of non-centre cells (sprinkled) or all wall cells (walls)
const rng = makeRandom(38900001 + seed * 1000), inhib = new Uint8Array(N), chance = makeRandom(39400001 + seed * 1000 + REP * 17 + [...NET].reduce((t, ch) => t * 31 + ch.charCodeAt(0), 0) % 997);
for (let i = 0; i < N; i++) { const r = rng.next(); if (C.cells[i].role === 'centre') continue; if (MODE === 'wide' && r < 0.2) inhib[i] = 1; }
const localNb = Array.from({ length: N }, () => []); for (const e of C.edges) if (e.kind === 'local') { localNb[e.a].push(e.b); localNb[e.b].push(e.a); }
// cells within HOPS local hops of each inhibitory cell (its reach)
const reach = Array.from({ length: N }, () => []);
for (let i = 0; i < N; i++) if (inhib[i]) { const d = new Map([[i, 0]]), q = [i]; let h = 0; while (h < q.length) { const x = q[h++]; if (d.get(x) >= HOPS) continue; for (const y of localNb[x]) if (!d.has(y)) { d.set(y, d.get(x) + 1); q.push(y); } } d.delete(i); reach[i] = [...d.keys()]; }
// start: centre cells of the first red unit (the lowest unit number among centre cells)
const redUnits = [...new Set(C.cells.filter((c) => c.role === 'centre' && c.unit >= 0).map((c) => c.unit))].sort((a, b) => a - b), startUnits = (process.env.START || String(redUnits[0])).split(',').map(Number), startUnit = startUnits[0];
const maxDelay = Math.max(1, ...C.edges.map((e) => e.delay)), incoming = Array.from({ length: maxDelay + 2 }, () => new Float64Array(N));
const state = new Int32Array(N); // 0 rest, >0 refractory steps left
const firstFire = new Int32Array(N).fill(-1), firedAt = []; let fired = C.cells.map((c, i) => i).filter((i) => C.cells[i].role === 'centre' && startUnits.includes(C.cells[i].unit));
for (let t = 0; t < STEPS; t++) { // bounded by STEPS
  firedAt.push(fired);
  for (const i of fired) { if (firstFire[i] < 0) firstFire[i] = t; state[i] = REFRACT + 1;
    if (inhib[i] && G > 0) { for (const j of reach[i]) for (let k = 1; k <= LINGER; k++) incoming[(t + k) % incoming.length][j] -= G * W_LINK; }
    else for (const [j, w, d] of out[i]) incoming[(t + d) % incoming.length][j] += w; }
  const nextSlot = incoming[(t + 1) % incoming.length], next = [];
  const thNow = TH + BETA * fired.length / N; // global brake (BETA 0 in wide mode)
  for (let i = 0; i < N; i++) { if (state[i] > 0) state[i]--; if (state[i] === 0 && nextSlot[i] > 0 && chance.next() < 1 / (1 + Math.exp(-(nextSlot[i] - thNow) / TEMP))) next.push(i); }
  nextSlot.fill(0); fired = next;
}
const ever = [...firstFire].filter((v) => v >= 0).sort((a, b) => a - b), t90 = ever.length ? ever[Math.ceil(0.9 * ever.length) - 1] : null;
const arrival = redUnits.filter((u) => u !== startUnit).map((u) => { const ts = C.cells.map((c, i) => (c.role === 'centre' && c.unit === u ? firstFire[i] : -1)).filter((v) => v >= 0); return ts.length ? Math.min(...ts) : null; });
const persist = new Set(firedAt.slice(STEPS - 50).flat()).size;
// unit events: a red unit fires when at least a third of its centre cells fire within 5 steps (onset, at least 10 steps after its previous event)
const T2 = 2 * Math.PI, wr = (d) => d - Math.round(d), cxg = Math.atan2(C.cells.reduce((t, c) => t + Math.sin(T2 * c.x), 0), C.cells.reduce((t, c) => t + Math.cos(T2 * c.x), 0)) / T2, cyg = Math.atan2(C.cells.reduce((t, c) => t + Math.sin(T2 * c.y), 0), C.cells.reduce((t, c) => t + Math.cos(T2 * c.y), 0)) / T2;
const centresOf = new Map(redUnits.map((u) => [u, C.cells.map((c, i) => i).filter((i) => C.cells[i].role === 'centre' && C.cells[i].unit === u)]));
const angOf = (u) => { const m = centresOf.get(u); return Math.atan2(m.reduce((t, i) => t + wr(C.cells[i].y - cyg), 0), m.reduce((t, i) => t + wr(C.cells[i].x - cxg), 0)); };
const ringOrder = [...redUnits].sort((a, b) => angOf(a) - angOf(b)), nextOf = new Map(ringOrder.map((u, k) => [u, ringOrder[(k + 1) % ringOrder.length]]));
const firedSets = firedAt.map((f) => new Set(f)), events = [], lastEvent = new Map();
for (let t = 0; t < STEPS; t++) for (const u of redUnits) { const m = centresOf.get(u); let n = 0; for (const i of m) { for (let k = Math.max(0, t - 4); k <= t; k++) if (firedSets[k].has(i)) { n++; break; } }
  if (n >= m.length / 3 && (!lastEvent.has(u) || t - lastEvent.get(u) >= 10)) { events.push([t, u]); lastEvent.set(u, t); } }
let inOrder = 0, run = 0, bestRun = 0; for (let k = 1; k < events.length; k++) { if (nextOf.get(events[k - 1][1]) === events[k][1]) { inOrder++; run++; bestRun = Math.max(bestRun, run); } else run = 0; }
const orderShare = events.length > 1 ? inOrder / (events.length - 1) : null, laps = Math.floor(bestRun / ringOrder.length);
const nextB = new Map((process.env.RINGB || '').split(',').filter(Boolean).map((p) => p.split(':').map(Number)));
let inB = 0; for (let k = 1; k < events.length; k++) if (nextB.get(events[k - 1][1]) === events[k][1]) inB++;
const orderShareB = events.length > 1 ? +(inB / (events.length - 1)).toFixed(3) : null;
const periods = Object.fromEntries(redUnits.map((u) => { const ts = events.filter((e) => e[1] === u).map((e) => e[0]), iv = ts.slice(1).map((t, k) => t - ts[k]).sort((a, b) => a - b); return [u, { n: ts.length, median: iv.length ? iv[Math.floor(iv.length / 2)] : null, intervals: ts.slice(1).map((t, k) => t - ts[k]) }]; }));
const startTimes = events.filter((e) => e[1] === startUnit).map((e) => e[0]), lapTimes = startTimes.slice(1).map((t, k) => t - startTimes[k]);
const ringDelay = NET === 'ring' ? ringOrder.reduce((s, u) => { const d = C.edges.filter((e) => e.kind === 'fibre' && e.fromUnit === u && e.toUnit === nextOf.get(u)).map((e) => e.delay); return s + (d.length ? Math.min(...d) : NaN); }, 0) : null;
// per ring: order among its own units' events; periods; phase locking (target unit's events placed in the source unit's cycle)
const RINGS = { P: [29, 24, 27], Q: [25, 30, 26, 28] }, ringStats = {};
for (const [name, us] of Object.entries(RINGS)) { const ev = events.filter((e) => us.includes(e[1])); let k = 0; for (let j = 1; j < ev.length; j++) if (us[(us.indexOf(ev[j - 1][1]) + 1) % us.length] === ev[j][1]) k++;
  const med = us.map((u) => periods[u].median).filter((v) => v !== null).sort((a, b) => a - b);
  ringStats[name] = { events: ev.length, inOrder: ev.length > 1 ? +(k / (ev.length - 1)).toFixed(3) : null, period: med.length ? med[Math.floor(med.length / 2)] : null, unitPeriods: us.map((u) => periods[u].median) }; }
const lockOf = (src, tgt, from = 200) => { const ts = events.filter((e) => e[1] === src).map((e) => e[0]), tt = events.filter((e) => e[1] === tgt && e[0] >= from).map((e) => e[0]); let cx = 0, cy = 0, n = 0;
  for (const t of tt) { let j = -1; for (let q = 0; q < ts.length; q++) if (ts[q] <= t) j = q; if (j < 0 || j + 1 >= ts.length) continue; const ph = (t - ts[j]) / (ts[j + 1] - ts[j]); cx += Math.cos(T2 * ph); cy += Math.sin(T2 * ph); n++; }
  return n >= 5 ? { plv: +(Math.hypot(cx, cy) / n).toFixed(3), n } : { plv: null, n }; };
const lock = { '27>25': lockOf(27, 25), '25>27': lockOf(25, 27) };
const runaway = redUnits.every((u) => periods[u].median !== null && periods[u].median <= 12);
const alive = firedAt.slice(STEPS - 50).some((f) => f.length > 0);
const contained = ever.length / N < 0.5 && arrival.some((v) => v !== null) && persist === 0;
const res = { ringStats, lock, runaway, startUnits, orderShareB, periods, ringOrder, net: NET, events, orderShare: orderShare === null ? null : +orderShare.toFixed(3), laps, lapTimes, ringDelay, alive, rep: REP, seed, mode: MODE, param: PARAM, place: PLACE, g: G, inhibCount: inhib.reduce((a, b) => a + b, 0), contained, wiring: WIRING, threshold: TH, startUnit, everShare: +(ever.length / N).toFixed(3), t90, arrival, persist, activeCounts: firedAt.map((f) => f.length), firedAt };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `s${seed}-${NET}-b${PARAM}-r${REP}.json`), JSON.stringify(res));
console.log(`s${seed} ${NET} β${PARAM} r${REP} · P order ${ringStats.P.inOrder} period ${ringStats.P.period} (${ringStats.P.unitPeriods}) · Q order ${ringStats.Q.inOrder} period ${ringStats.Q.period} (${ringStats.Q.unitPeriods}) · lock 27>25 ${lock['27>25'].plv} 25>27 ${lock['25>27'].plv} · runaway ${runaway} · events ${events.length} · in order A ${res.orderShare} · B ${orderShareB} · periods ${redUnits.map((u) => u + ':' + periods[u].median).join(' ')} · laps ${laps} · lap times ${lapTimes.slice(0, 6).join(',')} (ring delays ${ringDelay}) · alive at end ${alive} · contained ${contained} · ever fired ${res.everShare} · steps to 90% ${t90} · arrival at other red units ${arrival.map((v) => (v === null ? '-' : v)).join(',')} · cells firing in last 50 steps ${persist}`);

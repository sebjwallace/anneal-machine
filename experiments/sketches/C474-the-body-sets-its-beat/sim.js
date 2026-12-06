// C474 · The body sets its own beat: C473's growth at the heartbeat (C468; parking as C468), but each firing cell's kick to its neighbours is set by its own state:
//   fixed (0.2), age-weakens (0.3 at birth to 0.15 at age ageSpan), age-strengthens (0.15 to 0.3), use-strengthens (low + (high − low)·min(1, tally / tallyFull)), use-tires (the reverse).
// tally: C466's slow average of touching cells firing, per 1,000 steps, memory tallyMemory. node sim.js <arm> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
const ARMS = ['fixed', 'age-weakens', 'age-strengthens', 'use-strengthens', 'use-tires']; if (!ARMS.includes(ARM)) throw new Error('arm: ' + ARMS.join(' | '));
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/one-class.json'))), C = gene.charge, GR = gene.growth, OK = gene.ownKick, CU = { window: 8, cancel: 0.3, collisions: 99 };
const N = GR.capacity, SETTLE = 300, RUN = Number(process.env.RUN || 60000), KICK = Number(process.env.KICK || gene.kick || 0.3), RANDOM_TOTAL = Number(process.env.RANDOM_TOTAL || 0); gene.count = N; gene.steps = SETTLE + RUN;
const tally = new Float64Array(N);
const kickOf = (i, k) => { const span = OK.high - OK.low; if (ARM === 'fixed') return 0.2; if (ARM.startsWith('age')) { const a = Math.min(1, Math.max(0, k - born[i]) / OK.ageSpan); return ARM === 'age-weakens' ? OK.high - span * a : OK.low + span * a; } const h = Math.min(1, tally[i] / OK.tallyFull); return ARM === 'use-strengthens' ? OK.low + span * h : OK.high - span * h; };
const rng = makeRandom(47400001 + SEED * 1000);
const WORLD_R = 8, PARK_Y = 5.0, parkX = (i) => -3 + (i % 76) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 76) * 0.08; // spots 0.08 apart, beyond any force's reach
const allowed = (x, y) => y < PARK_Y - 0.05; // the engine holds parked cells still
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), born = new Int32Array(N).fill(-1), collisions = new Uint8Array(N);
const hist = Array.from({ length: N }, () => []);
let nb = [], t = 0, strayed = 0, ownFirings = 0, collisionEvents = 0; const frames = [], track = [], birthLog = [], cutLog = [], ownLog = [];
const init = (x, y, k) => { const s = 0.037, pts = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]);
  pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  for (let i = 0; i < N; i++) { k[i] = 0; if (i < GR.start) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; alive[i] = 1; born[i] = 0; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (!alive[i]) continue; for (let j = i + 1; j < N; j++) if (alive[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } } };
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const hasRoom = (i) => nb[i].length < GR.room;
const divide = (i, x, y, k) => { let j = -1; for (let q = 0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return false;
  let ax = 0, ay = 0; for (const q of nb[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; }
  let a = nb[i].length && Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k; tally[j] = tally[i]; v[j] = 0; rest[j] = C.rest; kicked[j] = 0; collisions[j] = 0; hist[j] = [];
  nb[j] = [i]; nb[i].push(j); birthLog.push([k, i, j]); return true; };
const remove = (i, x, y, k) => { if (!alive[i]) return; alive[i] = 0; for (const q of nb[i]) nb[q] = nb[q].filter((z) => z !== i); nb[i] = []; x[i] = parkX(i); y[i] = parkY(i); v[i] = 0; rest[i] = 0; kicked[i] = 999; hist[i] = []; cutLog.push([k, i]); };
const pieces = () => { const seen = new Uint8Array(N), out = []; for (let i = 0; i < N; i++) { if (seen[i] || !alive[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } out.push(c); } return out.sort((a, b) => b - a); };
const external = (x, y, fx, fy) => {
  for (let i = 0; i < N; i++) if (!alive[i]) { fx[i] = 0; fy[i] = 0; }
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [], own = [], cut = [];
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gain - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; if (kicked[i] > 5) own.push(i);
      const h = hist[i].filter((q) => k - q[0] < CU.window); hist[i] = []; if (h.length < 2) continue; let sx = 0, sy = 0; for (const q of h) { sx += q[1]; sy += q[2]; }
      if (Math.hypot(sx, sy) < CU.cancel * h.length) { collisionEvents++; collisions[i]++; if (ARM === 'bud' && collisions[i] >= CU.collisions) cut.push(i); } }
    const hit = new Uint8Array(N); for (const i of fire) { const kk = kickOf(i, k); for (const j of nb[i]) { hit[j]++; if (rest[j] === 0) { v[j] += kk; kicked[j] = 0; } } }
    for (let i = 0; i < N; i++) if (alive[i]) tally[i] += (hit[i] * 1000 - tally[i]) / OK.tallyMemory;
    for (const i of own) { ownLog.push([k, Math.round(x[i] * 1e4), Math.round(y[i] * 1e4)]); ownFirings++; if (alive[i] && hasRoom(i)) divide(i, x, y, k); }
    if (ARM === 'grow-random-cut') { const due = Math.floor(RANDOM_TOTAL * (k + 1) / RUN) - Math.floor(RANDOM_TOTAL * k / RUN); for (let q = 0; q < due; q++) { const L = living(); if (L.length > 1) cut.push(L[Math.floor(rng.next() * L.length)]); } }
    for (const i of cut) remove(i, x, y, k);
    if (k % 500 === 499) { for (let i = 0; i < N; i++) if (alive[i] && y[i] > PARK_Y - 0.5) strayed++; const P = pieces(); track.push({ step: k + 1, cells: living().length, births: birthLog.length, cuts: cutLog.length, ownFirings, collisionEvents, pieces: P.filter((c) => c >= 5).length, sizes: P.filter((c) => c >= 5) }); }
    if (k % 100 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), Math.round(Math.min(1, v[i]) * 100), kicked[i] > 5 && rest[i] === C.rest ? 1 : 0, born[i], Math.round(kickOf(i, k) * 100)])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: WORLD_R }, makeRandom(47400501 + SEED * 1000), { external, noSettle: true, init, allowed });
const res = { arm: ARM, seed: SEED, strayed, track, birthLog, ownLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); const NAME = `${ARM}-s${SEED}`; fs.writeFileSync(path.join(__dirname, 'out', `${NAME}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${NAME}.json`), JSON.stringify(frames));
const T = track[track.length - 1];
console.log(`${ARM} s${SEED} · births ${birthLog.length} · cuts ${cutLog.length} · own firings ${ownFirings} · collision events ${collisionEvents} · strayed ${strayed}`);
for (const q of track.filter((_, i) => i % 10 === 9)) console.log(`   to step ${q.step}: cells ${q.cells}, births ${q.births}, cuts ${q.cuts}, pieces ${q.pieces}: ${q.sizes.slice(0, 12).join(' ')}${q.sizes.length > 12 ? ' …' : ''}`);

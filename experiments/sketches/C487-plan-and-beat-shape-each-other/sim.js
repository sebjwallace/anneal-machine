// C487 · Plan and beat shape each other: C486's strong arm plus pace by kind (core 1.1, middle 1, rim 0) and rim conduction c. node sim.js <plan|pace|weakrim> <seed>.
// Built on C486 · Territories become body plans: C483's full arm, with each cell's kind from its average relay number in its pacemaker's waves (core < 1.5 < middle < 4.5 < rim)
// and stickiness by kind (arms labels | layers | strong). Was: C483 · Pacemakers keep their distance. One growing body (40 to 600 cells), one kind, C462 cohesion. Each cell's gain = base + drive·p; p rises slowly and is held
// down by h, which every own firing adds to all other cells within reach R; waves fade: a cell at relay H fires but kicks no one. Each own firing grows one cell where
// its wave ended (last reached cell with room). See hypothesis.md.   node sim.js <full|nofade|nohold|random> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
if (!['plan', 'pace', 'weakrim'].includes(ARM)) throw new Error('arm');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/territory-plan.json'))), C = gene.charge, GR = gene.growth, KD = gene.kinds_from_delay;
const T3 = (a) => [{ shape: 'tri', a, lo: 0.035, hi: 0.07 }], ST = [0.7, 0.3, 0, 0.25, 0.25, 0.25], PACE = ARM === 'plan' ? [1, 1, 1] : [1.1, 1, process.env.PART === '1' ? 0 : 1], // Part 2: rim paces at 1 (Part 1: 0, env PART=1)
  _unused = 0, COND = [1, 1, ARM === 'weakrim' ? 0.5 : 1]; // cc, cm, cr, mm, mr, rr
gene.pairs = [{ of: [0, 0], terms: T3(ST[0]) }, { of: [0, 1], terms: T3(ST[1]) }, { of: [0, 2], terms: T3(ST[2]) }, { of: [1, 1], terms: T3(ST[3]) }, { of: [1, 2], terms: T3(ST[4]) }, { of: [2, 2], terms: T3(ST[5]) }];
const R = gene.reach.R, H = gene.reach.H;
const N = GR.cap, SETTLE = 300, RUN = Number(process.env.RUN || 150000); gene.counts = [N, 0, 0]; gene.steps = SETTLE + RUN;
const rng = makeRandom(48700001 + SEED * 1000 + ['plan', 'pace', 'weakrim'].indexOf(ARM) * 100);
const PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08, allowed = (x, y) => y < PARK_Y - 0.05;
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), relay = new Int32Array(N), src = new Int32Array(N).fill(-1), lastKicker = new Int32Array(N).fill(-1);
let kind = null; const avgRelay = new Float64Array(N).fill(KD.middle), p = new Float64Array(N), h = new Float64Array(N), born = new Int32Array(N).fill(-1), ownRecent = new Uint16Array(N), ownTotal = new Uint32Array(N);
let nb = [], t = 0, skips = 0, ownBeats = 0; const waveOrder = new Map(), birthLog = [], track = [], frames = [];
const init = (x, y, k) => { kind = k; const s = 0.037, pts = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  for (let i = 0; i < N; i++) { k[i] = 1; if (i < GR.start) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; alive[i] = 1; born[i] = 0; p[i] = 0.3 * rng.next(); v[i] = 0.9 * rng.next(); } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (!alive[i]) continue; for (let j = i + 1; j < N; j++) if (alive[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < C.contact) { nb[i].push(j); nb[j].push(i); } } };
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const hasRoom = (i) => nb[i].length < GR.room;
const divide = (i, x, y, k) => { let j = -1; for (let q = 0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return -1;
  let ax = 0, ay = 0; for (const q of nb[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; } let a = Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k; p[j] = 0; h[j] = h[i]; avgRelay[j] = avgRelay[i]; kind[j] = kind[i]; v[j] = 0; rest[j] = C.rest; kicked[j] = 0; src[j] = src[i];
  nb[j] = [i]; nb[i].push(j); return j; };
const shape = (x, y) => { const L = living(), n = L.length; let mx = 0, my = 0; for (const i of L) { mx += x[i]; my += y[i]; } mx /= n; my /= n; let sxx = 0, syy = 0, sxy = 0, s2 = 0, rmax = 0;
  for (const i of L) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; s2 += dx * dx + dy * dy; rmax = Math.max(rmax, Math.hypot(dx, dy)); }
  const tr = (sxx + syy) / n, det = (sxx * syy - sxy * sxy) / (n * n), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
  return { cells: n, elongation: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), reachOverSize: +(rmax / Math.sqrt(s2 / n)).toFixed(2) }; };
const external = (x, y, fx, fy) => {
  for (let i = 0; i < N; i++) if (!alive[i]) { fx[i] = 0; fy[i] = 0; }
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; h[i] *= 1 - C.holdDecay; p[i] = Math.min(1, Math.max(0, p[i] + C.driveRise * (1 - p[i]) - C.driveFall * h[i] * p[i]));
      kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gainBase + C.gainDrive * PACE[kind[i]] * p[i] - C.leak * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    const own = [];
    const prevSrc = new Map(); for (const i of fire) prevSrc.set(i, src[i]);
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; const started = kicked[i] > 5 || lastKicker[i] < 0; if (started) { relay[i] = 0; src[i] = i; own.push(i); } else { relay[i] = relay[lastKicker[i]] + 1; src[i] = src[lastKicker[i]]; }
      avgRelay[i] += KD.rate * (Math.min(relay[i], H) - avgRelay[i]); kind[i] = avgRelay[i] < KD.core ? 0 : avgRelay[i] < KD.middle ? 1 : 2;
      if (src[i] >= 0) { if (!waveOrder.has(src[i])) waveOrder.set(src[i], []); waveOrder.get(src[i]).push(i); } }
    for (const i of fire) if (relay[i] < H) for (const j of nb[i]) if (rest[j] === 0 && alive[j]) { const kk = C.kick * COND[kind[i]] * COND[kind[j]]; if (kk <= 0) continue; v[j] += kk; kicked[j] = 0; lastKicker[j] = i; }
    for (const i of own) {
      ownBeats++; ownRecent[i]++; ownTotal[i]++;
      if (R > 0) for (let j = 0; j < N; j++) if (alive[j] && j !== i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) h[j] += 1;
      if (living().length < N) {
        let d = -1;
        { const ps = prevSrc.get(i), W = (ps >= 0 && waveOrder.get(ps)) || []; for (let q = W.length - 1; q >= 0; q--) if (alive[W[q]] && src[W[q]] === ps && hasRoom(W[q])) { d = W[q]; break; } } // the end of the last wave that passed this cell (its pacemaker's previous wave, whichever cell of the pacemaker region started it)
        if (d >= 0) { const j = divide(d, x, y, k); if (j >= 0) birthLog.push([k, d, j, i]); } else skips++;
      }
      waveOrder.set(i, [i]);
    }
    if (k % 1000 === 999) {
      const pm = living().filter((i) => ownRecent[i] >= 2); let sp = 0; for (const i of pm) { let m = Infinity; for (const j of pm) if (j !== i) m = Math.min(m, Math.hypot(x[j] - x[i], y[j] - y[i])); if (m < Infinity) sp += m; }
      track.push({ step: k + 1, births: birthLog.length, skips, pacemakers: pm.length, spacing: pm.length > 1 ? +(sp / pm.length).toFixed(3) : null, cellsPerPacemaker: pm.length ? Math.round(living().length / pm.length) : null, pm: pm.slice(), ...shape(x, y) });
      ownRecent.fill(0);
    }
    if (k % 50 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), src[i], rest[i] > C.rest - 4 ? 1 : 0, kind[i], kicked[i] > 5 && rest[i] === C.rest ? 1 : 0])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 8 }, makeRandom(48700501 + SEED * 1000), { external, noSettle: true, init, allowed });
// persistence: for pacemakers in the last 10 windows, how many of those windows each was a pacemaker
const last = track.slice(-10), seen = new Map(); for (const T of last) for (const i of T.pm) seen.set(i, (seen.get(i) || 0) + 1);
const persistent = [...seen.values()].filter((c) => c >= 8).length;
const res = { arm: ARM, seed: SEED, R, H: H === Infinity ? null : H, ownBeats, births: birthLog.length, skips, persistentPacemakers: persistent, track: track.map(({ pm, ...q }) => q), birthLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED}: own beats ${ownBeats}, births ${birthLog.length} (skips ${skips}), pacemakers holding 8 of the last 10 windows ${persistent}`);
for (const T of track.filter((_, q) => q % 5 === 4)) console.log(`   step ${T.step}: cells ${T.cells}, pacemakers ${T.pacemakers}, spacing ${T.spacing}, cells per pacemaker ${T.cellsPerPacemaker}, elongation ${T.elongation}`);

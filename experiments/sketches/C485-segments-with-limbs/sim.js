// C485 · Segments with limbs: C483's full arm with fading by direction. Each cell has an axis θ (founders 0, daughters inherit ±0.05 rad); a wave's budget starts at 1 and each
// kick i→j costs cos²φ/Ha + sin²φ/Hc (φ: the step's angle to i's axis); a cell with no budget left fires but kicks no one. Paces even.
// Part 2 (default; env PART=1 for Part 1): growth at a random local wave end of the region's last wave (a cell of the wave with no touching cell of the same wave firing after it, with room).
// node sim.js <polar|polar16|even8|nofade> <seed>. Built from C484 (pace factor kept at 1) and C483 · Pacemakers keep their distance. One growing body (40 to 600 cells), one kind, C462 cohesion. Each cell's gain = base + drive·p; p rises slowly and is held
// down by h, which every own firing adds to all other cells within reach R; waves fade: a cell at relay H fires but kicks no one. Each own firing grows one cell where
// its wave ended (last reached cell with room). See hypothesis.md.   node sim.js <full|nofade|nohold|random> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
if (!['polar', 'polar16', 'even8', 'nofade'].includes(ARM)) throw new Error('arm');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/pacemaker-reach.json'))), C = gene.charge, GR = gene.growth;
const R = gene.reach.R, S = 0, HA = { polar: Infinity, polar16: 16, even8: 8, nofade: Infinity }[ARM], HC = { polar: 8, polar16: 8, even8: 8, nofade: Infinity }[ARM], H = Infinity;
const N = GR.cap, SETTLE = 300, RUN = Number(process.env.RUN || 150000); gene.counts = [N, 0]; gene.steps = SETTLE + RUN;
const rng = makeRandom(48500001 + SEED * 1000 + ['polar', 'polar16', 'even8', 'nofade'].indexOf(ARM) * 100);
const PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08, allowed = (x, y) => y < PARK_Y - 0.05;
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), relay = new Int32Array(N), src = new Int32Array(N).fill(-1), lastKicker = new Int32Array(N).fill(-1);
const fireAt = new Int32Array(N).fill(-1), PART = Number(process.env.PART || 2), th = new Float64Array(N), budget = new Float64Array(N), offered = new Float64Array(N), offeredAt = new Int32Array(N).fill(-9), f = new Float64Array(N), founder = new Int32Array(N).fill(-1), p = new Float64Array(N), h = new Float64Array(N), born = new Int32Array(N).fill(-1), ownRecent = new Uint16Array(N), ownTotal = new Uint32Array(N);
let nb = [], t = 0, skips = 0, ownBeats = 0; const waveOrder = new Map(), birthLog = [], track = [], frames = [];
const init = (x, y, k) => { const s = 0.037, pts = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  for (let i = 0; i < N; i++) { k[i] = 0; if (i < GR.start) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; alive[i] = 1; born[i] = 0; p[i] = 0.3 * rng.next(); v[i] = 0.9 * rng.next(); f[i] = 1 + S * (2 * rng.next() - 1); founder[i] = i; th[i] = 0; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (!alive[i]) continue; for (let j = i + 1; j < N; j++) if (alive[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < C.contact) { nb[i].push(j); nb[j].push(i); } } };
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const hasRoom = (i) => nb[i].length < GR.room;
const divide = (i, x, y, k) => { let j = -1; for (let q = 0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return -1;
  let ax = 0, ay = 0; for (const q of nb[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; } let a = Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k; p[j] = 0; h[j] = h[i]; f[j] = f[i]; founder[j] = founder[i]; th[j] = th[i] + 0.05 * (2 * rng.next() - 1); v[j] = 0; rest[j] = C.rest; kicked[j] = 0; src[j] = src[i];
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
      kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gainBase + C.gainDrive * f[i] * p[i] - C.leak * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    const own = [];
    const prevSrc = new Map(); for (const i of fire) prevSrc.set(i, src[i]); for (const i of fire) fireAt[i] = k;
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; const started = kicked[i] > 5 || lastKicker[i] < 0; if (started) { relay[i] = 0; src[i] = i; budget[i] = 1; own.push(i); } else { relay[i] = relay[lastKicker[i]] + 1; src[i] = src[lastKicker[i]]; budget[i] = offered[i]; }
      if (src[i] >= 0) { if (!waveOrder.has(src[i])) waveOrder.set(src[i], []); waveOrder.get(src[i]).push(i); } }
    // a kick passes the sender's budget minus the step's cost; within one step a cell keeps the kick offering the most budget
    for (const i of fire) if (budget[i] > 0) for (const j of nb[i]) if (rest[j] === 0 && alive[j]) { const dx = x[j] - x[i], dy = y[j] - y[i], dd = Math.hypot(dx, dy) || 1, c = (dx * Math.cos(th[i]) + dy * Math.sin(th[i])) / dd, cost = c * c / HA + (1 - c * c) / HC;
      v[j] += C.kick; kicked[j] = 0; if (offeredAt[j] !== k || budget[i] - cost > offered[j]) { lastKicker[j] = i; offered[j] = budget[i] - cost; offeredAt[j] = k; } }
    for (const i of own) {
      ownBeats++; ownRecent[i]++; ownTotal[i]++;
      if (R > 0) for (let j = 0; j < N; j++) if (alive[j] && j !== i && Math.hypot(x[j] - x[i], y[j] - y[i]) < R) h[j] += 1;
      if (living().length < N) {
        let d = -1;
        { const ps = prevSrc.get(i), W = (ps >= 0 && waveOrder.get(ps)) || [];
          if (PART === 1) { for (let q = W.length - 1; q >= 0; q--) if (alive[W[q]] && src[W[q]] === ps && hasRoom(W[q])) { d = W[q]; break; } }
          else { const inW = new Set(W.filter((q) => alive[q] && src[q] === ps)); const ends = [...inW].filter((q) => hasRoom(q) && !nb[q].some((z) => inW.has(z) && fireAt[z] > fireAt[q])); if (ends.length) d = ends[Math.floor(rng.next() * ends.length)]; } } // the end of the last wave that passed this cell (its pacemaker's previous wave, whichever cell of the pacemaker region started it)
        if (d >= 0) { const j = divide(d, x, y, k); if (j >= 0) birthLog.push([k, d, j, i]); } else skips++;
      }
      waveOrder.set(i, [i]);
    }
    if (k % 1000 === 999) {
      const pm = living().filter((i) => ownRecent[i] >= 2); let sp = 0; for (const i of pm) { let m = Infinity; for (const j of pm) if (j !== i) m = Math.min(m, Math.hypot(x[j] - x[i], y[j] - y[i])); if (m < Infinity) sp += m; }
      track.push({ step: k + 1, births: birthLog.length, skips, pacemakers: pm.length, spacing: pm.length > 1 ? +(sp / pm.length).toFixed(3) : null, cellsPerPacemaker: pm.length ? Math.round(living().length / pm.length) : null, pm: pm.slice(), ...shape(x, y) });
      ownRecent.fill(0);
    }
    if (k % 50 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), src[i], rest[i] > C.rest - 4 ? 1 : 0, Math.round(((th[i] % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) * 100), kicked[i] > 5 && rest[i] === C.rest ? 1 : 0])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 8 }, makeRandom(48500501 + SEED * 1000), { external, noSettle: true, init, allowed });
// persistence: for pacemakers in the last 10 windows, how many of those windows each was a pacemaker
const last = track.slice(-10), seen = new Map(); for (const T of last) for (const i of T.pm) seen.set(i, (seen.get(i) || 0) + 1);
const holders = [...seen.entries()].filter(([, c]) => c >= 8).map(([i]) => i), persistent = holders.length;
const Lv = living(), fAll = Lv.map((i) => f[i]).sort((a, b) => a - b), q = (a, z) => +a[Math.min(a.length - 1, Math.floor(z * a.length))].toFixed(3);
const fF = Array.from({ length: GR.start }, (_, i) => f[i]).map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]), fastThird = new Set(fF.slice(0, Math.ceil(GR.start / 3)).map((z) => z[1]));
const fastShare = +(Lv.filter((i) => fastThird.has(founder[i])).length / Lv.length).toFixed(2), lineages = new Set(Lv.map((i) => founder[i])).size;
const holderPace = holders.map((i) => +f[i].toFixed(3)).sort((a, b) => a - b);
const res = { arm: ARM, seed: SEED, R, H: H === Infinity ? null : H, ownBeats, births: birthLog.length, skips, persistentPacemakers: persistent, holderPace, cellPace: [q(fAll, 0), q(fAll, 0.25), q(fAll, 0.5), q(fAll, 0.75), q(fAll, 0.999)], fastThirdShare: fastShare, lineages, track: track.map(({ pm, ...q }) => q), birthLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED}: own beats ${ownBeats}, births ${birthLog.length} (skips ${skips}), holding pacemakers ${persistent}, their pace ${holderPace.join(' ')}; cells' pace min/quartiles/max ${res.cellPace.join(' ')}; body from the fastest third of founders ${fastShare}; lineages left ${lineages} of 40`);
for (const T of track.filter((_, q) => q % 5 === 4)) console.log(`   step ${T.step}: cells ${T.cells}, pacemakers ${T.pacemakers}, spacing ${T.spacing}, cells per pacemaker ${T.cellsPerPacemaker}, elongation ${T.elongation}`);

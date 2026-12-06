// C488 · Units of units. One growing body (40 to 1,000 cells). Two separate channels per cell, the same rule at two scales: each channel has a charge (gain = base + drive·p, leak,
// fire at 1, rest), a pacemaker drive p held down by h (every own firing adds 1 to h of all other cells within the channel's reach R), and waves that fade after H relays.
// Fast channel: units (and growth: each fast own beat grows one cell at the end of its region's last fast wave, C483). Slow channel: x3 slower, x3 longer reach: groups.
// Kind = fast kind (core/middle/rim from the fast average relay) + 3 x role (inner/outer from the slow average relay). Stickiness by kind (C486 strong); arm clefts: outer rim weak.
// node sim.js <one|two|clefts> <seed>     See hypothesis.md.
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
if (!['one', 'two', 'clefts'].includes(ARM)) throw new Error('arm: one | two | clefts');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/two-levels.json'))), GR = gene.growth, KD = gene.kinds_from_delay, CH = [gene.fast, gene.slow], NCH = ARM === 'one' ? 1 : 2;
// stickiness: by fast kind (C486 strong); clefts: outer rim (kind 5) 0.1 to middle and rim, 0 to core
const base = (a, b) => { const [p, q] = [a % 3, b % 3].sort(); return { '0,0': 0.7, '0,1': 0.3, '0,2': 0, '1,1': 0.25, '1,2': 0.25, '2,2': 0.25 }[p + ',' + q]; };
gene.pairs = []; for (let a = 0; a < 6; a++) for (let b = a; b < 6; b++) { let s = base(a, b); if (ARM === 'clefts' && (a === 5 || b === 5)) s = (a % 3 === 0 || b % 3 === 0) ? 0 : 0.1; gene.pairs.push({ of: [a, b], terms: [{ shape: 'tri', a: s, lo: 0.035, hi: 0.07 }] }); }
const N = GR.cap, SETTLE = 300, RUN = Number(process.env.RUN || 120000); gene.counts = [N, 0, 0, 0, 0, 0]; gene.steps = SETTLE + RUN;
const rng = makeRandom(48800001 + SEED * 1000 + ['one', 'two', 'clefts'].indexOf(ARM) * 100);
const PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08, allowed = (x, y) => y < PARK_Y - 0.05;
const alive = new Uint8Array(N), born = new Int32Array(N).fill(-1);
const mk = () => ({ v: new Float64Array(N), rest: new Uint16Array(N), kicked: new Uint16Array(N).fill(999), relay: new Int32Array(N), src: new Int32Array(N).fill(-1), last: new Int32Array(N).fill(-1), p: new Float64Array(N), h: new Float64Array(N), avg: new Float64Array(N), own: 0 });
const S = [mk(), mk()]; S[0].avg.fill(KD.middle); S[1].avg.fill(KD.inner * 2);
let kind = null, nb = [], t = 0, skips = 0; const waveOrder = new Map(), birthLog = [], track = [], frames = [];
const setKind = (i) => { const fk = S[0].avg[i] < KD.core ? 0 : S[0].avg[i] < KD.middle ? 1 : 2, role = NCH === 1 ? 0 : S[1].avg[i] < KD.inner ? 0 : 1; kind[i] = fk + 3 * role; };
const init = (x, y, k) => { kind = k; const s = 0.037, pts = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  for (let i = 0; i < N; i++) { k[i] = 1; if (i < GR.start) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; alive[i] = 1; born[i] = 0; for (const c of S) { c.p[i] = 0.3 * rng.next(); c.v[i] = 0.9 * rng.next(); } } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (!alive[i]) continue; for (let j = i + 1; j < N; j++) if (alive[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < gene.contact) { nb[i].push(j); nb[j].push(i); } } };
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const hasRoom = (i) => nb[i].length < GR.room;
const divide = (i, x, y, k) => { let j = -1; for (let q = 0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return -1;
  let ax = 0, ay = 0; for (const q of nb[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; } let a = Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k;
  for (const c of S) { c.p[j] = 0; c.h[j] = c.h[i]; c.avg[j] = c.avg[i]; c.v[j] = 0; c.rest[j] = 0; c.kicked[j] = 0; c.src[j] = c.src[i]; } S[0].rest[j] = CH[0].rest; kind[j] = kind[i];
  nb[j] = [i]; nb[i].push(j); return j; };
const shape = (x, y) => { const L = living(), n = L.length; let mx = 0, my = 0; for (const i of L) { mx += x[i]; my += y[i]; } mx /= n; my /= n; let sxx = 0, syy = 0, sxy = 0;
  for (const i of L) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
  const tr = (sxx + syy) / n, det = (sxx * syy - sxy * sxy) / (n * n), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
  return { cells: n, elongation: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2) }; };
// one channel's step; returns its own firings; ch 0 records waves for growth
const stepChannel = (c, P, x, y, k, record) => {
  const fire = [];
  for (let i = 0; i < N; i++) { if (!alive[i]) continue; c.h[i] *= 1 - P.holdDecay; c.p[i] = Math.min(1, Math.max(0, c.p[i] + P.driveRise * (1 - c.p[i]) - P.driveFall * c.h[i] * c.p[i]));
    c.kicked[i] = Math.min(999, c.kicked[i] + 1); if (c.rest[i] > 0) { c.rest[i]--; c.v[i] = 0; continue; } c.v[i] += P.gainBase + P.gainDrive * c.p[i] - P.leak * c.v[i]; if (c.v[i] >= gene.threshold) fire.push(i); }
  const own = [], prevSrc = new Map(); for (const i of fire) prevSrc.set(i, c.src[i]);
  for (const i of fire) { c.v[i] = 0; c.rest[i] = P.rest; const started = c.kicked[i] > 5 || c.last[i] < 0; if (started) { c.relay[i] = 0; c.src[i] = i; own.push(i); } else { c.relay[i] = c.relay[c.last[i]] + 1; c.src[i] = c.src[c.last[i]]; }
    c.avg[i] += KD.rate * (Math.min(c.relay[i], P.H) - c.avg[i]); setKind(i);
    if (record && c.src[i] >= 0) { if (!waveOrder.has(c.src[i])) waveOrder.set(c.src[i], []); waveOrder.get(c.src[i]).push(i); } }
  for (const i of fire) if (c.relay[i] < P.H) for (const j of nb[i]) if (c.rest[j] === 0 && alive[j]) { c.v[j] += P.kick; c.kicked[j] = 0; c.last[j] = i; }
  for (const i of own) { c.own++; for (let j = 0; j < N; j++) if (alive[j] && j !== i && Math.hypot(x[j] - x[i], y[j] - y[i]) < P.R) c.h[j] += 1; }
  return { own, prevSrc };
};
const external = (x, y, fx, fy) => {
  for (let i = 0; i < N; i++) if (!alive[i]) { fx[i] = 0; fy[i] = 0; }
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const { own, prevSrc } = stepChannel(S[0], CH[0], x, y, k, true);
    if (NCH === 2) stepChannel(S[1], CH[1], x, y, k, false);
    for (const i of own) {
      if (living().length < N) { let d = -1; const ps = prevSrc.get(i), W = (ps >= 0 && waveOrder.get(ps)) || [];
        for (let q = W.length - 1; q >= 0; q--) if (alive[W[q]] && S[0].src[W[q]] === ps && hasRoom(W[q])) { d = W[q]; break; }
        if (d >= 0) { const j = divide(d, x, y, k); if (j >= 0) birthLog.push([k, d, j, i]); } else skips++; }
      waveOrder.set(i, [i]);
    }
    if (k % 1000 === 999) track.push({ step: k + 1, births: birthLog.length, skips, ...shape(x, y) });
    if (k % 100 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), S[0].src[i], S[0].rest[i] > CH[0].rest - 4 ? 1 : 0, kind[i], S[1].src[i], S[1].rest[i] > CH[1].rest - 6 ? 1 : 0])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: 8 }, makeRandom(48800501 + SEED * 1000), { external, noSettle: true, init, allowed });
const res = { arm: ARM, seed: SEED, fastOwn: S[0].own, slowOwn: S[1].own, births: birthLog.length, skips, track, birthLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED}: fast own beats ${S[0].own}, slow own beats ${S[1].own}, births ${birthLog.length} (skips ${skips})`);
for (const T of track.filter((_, q) => q % 10 === 9)) console.log(`   step ${T.step}: cells ${T.cells}, elongation ${T.elongation}`);

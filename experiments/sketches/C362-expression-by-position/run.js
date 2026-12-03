// C362 · Expression by position (backlogs B-89, B-88). C357's body frozen and passive; its core kind's smooth field is a signal; children share one genome and express kind (flag) or reach (graded) from it; random = C361's Part 2 hard arm.
// ARM=random|flag|graded TABLE=2|4 node run.js → out-<arm>-t<table>.txt, results-…json; states to /tmp/c362-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const K = 4, NF = 400, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = [0.3, 0.15, 0.075, 0.04];
const EDGE = 0.02, RCUT = 0.09, KC = 3, RSC = 0.01, RC = 0.04, PHASE1 = 3000, PHASE2 = 2000, CLOSE = 0.02;
const ARM = process.env.ARM || 'graded', TABLE = Number(process.env.TABLE ?? 4), START = 1;
const POS_DIR = '/tmp/c362-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const R2 = REACH.map((a) => REACH.map((b) => Math.sqrt(a * b)));
const expF = (d, R, a, rs) => { if (d <= rs) return 0; const c = (R - rs) / 2 / (R * Math.exp(-rs / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };

// phase one: C357 exactly
const tr = makeRandom(34100001 + TABLE * 1000), r = makeRandom(34150001 + START * 1000);
const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
const px = new Float64Array(NF), py = new Float64Array(NF), pvx = new Float64Array(NF), pvy = new Float64Array(NF), pk = new Uint8Array(NF);
for (let i = 0; i < NF; i++) { px[i] = r.next(); py[i] = r.next(); pk[i] = i % K; }
const fx = new Float64Array(NF), fy = new Float64Array(NF), t0 = Date.now();
for (let step = 0; step < PHASE1; step++) { // bounded
  fx.fill(0); fy.fill(0);
  for (let i = 0; i < NF; i++) for (let j = i + 1; j < NF; j++) {
    const dx = wrap(px[j] - px[i]), dy = wrap(py[j] - py[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
    const f = ((d < RS ? -S * (1 - d / RS) : 0) + expF(d, R2[pk[i]][pk[j]], A[pk[i]][pk[j]], RS)) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  for (let i = 0; i < NF; i++) { pvx[i] = pvx[i] * FRICTION + fx[i] * FORCE * DT; pvy[i] = pvy[i] * FRICTION + fy[i] * FORCE * DT; px[i] = ((px[i] + pvx[i] * DT) % 1 + 1) % 1; py[i] = ((py[i] + pvy[i] * DT) % 1 + 1) % 1; }
}
const t1 = Date.now();
// compartments: nearest frozen parent's kind, with a static grid of parents (cell 0.05) for speed; search widens until a parent is found (bounded)
const G = 20, cells = Array.from({ length: G * G }, () => []);
for (let i = 0; i < NF; i++) cells[(Math.floor(py[i] * G) % G) * G + Math.floor(px[i] * G) % G].push(i);
const region = (x, y) => {
  const cx = Math.floor(x * G) % G, cy = Math.floor(y * G) % G; let best = 9, bk = -1;
  for (let ring = 0; ring <= G / 2; ring++) { // bounded
    for (let oy = -ring; oy <= ring; oy++) for (let ox = -ring; ox <= ring; ox++) { if (Math.max(Math.abs(ox), Math.abs(oy)) !== ring) continue;
      for (const j of cells[((cy + oy + G) % G) * G + (cx + ox + G) % G]) { const d = Math.hypot(wrap(px[j] - x), wrap(py[j] - y)); if (d < best) { best = d; bk = pk[j]; } } }
    if (bk >= 0 && best < ring / G) break; // anything further out is beyond this ring
  }
  return best < EDGE ? bk : -1; // C361 Part 2: closed at the body's edge
};
const inBody = (x, y) => region(x, y) >= 0;
// signal: the core kind's smooth field
const T2 = 2 * Math.PI, bcx = Math.atan2(px.reduce((t, v) => t + Math.sin(T2 * v), 0), px.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2, bcy = Math.atan2(py.reduce((t, v) => t + Math.sin(T2 * v), 0), py.reduce((t, v) => t + Math.cos(T2 * v), 0)) / T2;
const meanR = [0, 1, 2, 3].map((k) => { let s2 = 0, n2 = 0; for (let i = 0; i < NF; i++) if (pk[i] === k) { s2 += Math.hypot(wrap(px[i] - bcx), wrap(py[i] - bcy)); n2++; } return s2 / n2; });
const CORE = meanR.indexOf(Math.min(...meanR)), coreIdx = [...Array(NF).keys()].filter((i) => pk[i] === CORE);
const phiRaw = (x0, y0) => { let p = 0; for (const j of coreIdx) p += Math.exp(-Math.hypot(wrap(px[j] - x0), wrap(py[j] - y0)) / 0.05); return p; };
let PHIMAX = 0; for (let i = 0; i < NF; i++) PHIMAX = Math.max(PHIMAX, phiRaw(px[i], py[i]));
const signal = (x0, y0) => Math.min(1, phiRaw(x0, y0) / PHIMAX);
// children: at the parents' positions; three kinds per region (cycling); each region its own table
const cr = makeRandom(36100001 + TABLE * 1000), CT = [];
for (let k = 0; k < K; k++) { const T = []; for (let a = 0; a < KC; a++) T.push(new Array(KC).fill(0)); for (let a = 0; a < KC; a++) for (let b = a; b < KC; b++) { const v = Math.max(-1, Math.min(1, 2 * cr.next() - 1 + BIAS)); T[a][b] = v; T[b][a] = v; } CT.push(T); }
const x = Float64Array.from(px), y = Float64Array.from(py), vx = new Float64Array(NF), vy = new Float64Array(NF), reg = Uint8Array.from(pk), ck = new Uint8Array(NF);
const seen = [0, 0, 0, 0]; for (let i = 0; i < NF; i++) ck[i] = seen[reg[i]]++ % KC;
const band = (sv) => (sv > 2 / 3 ? 0 : sv > 1 / 3 ? 1 : 2);
const ST = CT[0]; // flag: one shared child table for the whole body
const sig = new Float64Array(NF);
if (ARM === 'flag') for (let i = 0; i < NF; i++) ck[i] = band(signal(x[i], y[i]));
if (ARM === 'graded') ck.fill(0);
const everyone = [[...Array(NF).keys()]];
const byReg = [0, 1, 2, 3].map((k) => [...Array(NF).keys()].filter((i) => reg[i] === k));
let refused = 0;
for (let step = 0; step < PHASE2; step++) { // bounded
  fx.fill(0); fy.fill(0);
  if (ARM !== 'random') for (let i = 0; i < NF; i++) { sig[i] = signal(x[i], y[i]); if (ARM === 'flag') ck[i] = band(sig[i]); }
  for (const m of (ARM === 'random' ? byReg : everyone)) for (let a = 0; a < m.length; a++) for (let b = a + 1; b < m.length; b++) {
    const i = m[a], j = m[b], dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > RCUT || Math.abs(dy) > RCUT) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= RCUT) continue;
    let f = d < RSC ? -S * (1 - d / RSC) : 0;
    if (ARM === 'random') f += tri(d, RSC, RC, CT[reg[i]][ck[i]][ck[j]]);
    else if (ARM === 'flag') f += tri(d, RSC, RC, ST[ck[i]][ck[j]]);
    else { const Rg = 0.015 + 0.03 * (1 - (sig[i] + sig[j]) / 2); f += tri(d, RSC, Rg, 1) + tri(d, Rg, 2 * Rg, -0.5); }
    f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  for (let i = 0; i < NF; i++) {
    vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
    const nx = ((x[i] + vx[i] * DT) % 1 + 1) % 1, ny = ((y[i] + vy[i] * DT) % 1 + 1) % 1;
    if (ARM === 'random' ? region(nx, ny) === reg[i] : inBody(nx, ny)) { x[i] = nx; y[i] = ny; } else { vx[i] = vy[i] = 0; refused++; }
  }
}
// readings: local cluster size (single-link 0.015 within a kind) against the signal
const cp = Int32Array.from({ length: NF }, (_, i) => i), cf = (q) => { while (cp[q] !== q) { cp[q] = cp[cp[q]]; q = cp[q]; } return q; };
let outside = 0;
for (let i = 0; i < NF; i++) { if (!inBody(x[i], y[i])) outside++; for (let j = i + 1; j < NF; j++) if (ck[i] === ck[j] && (ARM !== 'random' || reg[i] === reg[j]) && Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < 0.015) cp[cf(i)] = cf(j); }
const csz = new Map(); for (let i = 0; i < NF; i++) csz.set(cf(i), (csz.get(cf(i)) || 0) + 1);
const sv = Array.from({ length: NF }, (_, i) => signal(x[i], y[i])), size = Array.from({ length: NF }, (_, i) => csz.get(cf(i)));
const mean = (v) => v.reduce((p, q) => p + q, 0) / (v.length || 1), mAll = mean(size), tot = size.reduce((p, q) => p + (q - mAll) ** 2, 0);
const bins = Array.from({ length: 10 }, () => []); for (let i = 0; i < NF; i++) bins[Math.min(9, Math.floor(sv[i] * 10))].push(size[i]);
const expl = bins.reduce((p, b) => p + (b.length ? b.length * (mean(b) - mAll) ** 2 : 0), 0), COORD = tot ? expl / tot : 0;
const binMeans = bins.map((b) => (b.length ? +mean(b).toFixed(1) : null));
const bandMatch = ARM === 'flag' ? sv.filter((q, i) => band(q) === ck[i]).length / NF : null;
const res = { arm: ARM, table: TABLE, coreKind: CORE, refused, outside, R2: COORD, binMeans, bandMatch, clusters: csz.size, seconds: [(t1 - t0) / 1000, (Date.now() - t1) / 1000] };
fs.writeFileSync(path.join(POS_DIR, `${ARM}-t${TABLE}.json`), JSON.stringify({ parents: Array.from({ length: NF }, (_, i) => [+px[i].toFixed(4), +py[i].toFixed(4), pk[i]]), children: Array.from({ length: NF }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), reg[i], ck[i], +signal(x[i], y[i]).toFixed(3)]) }));
say(`C362 · ${ARM} · table ${TABLE} · core kind ${CORE} · outside ${outside} · refused ${refused} · coordination R² ${COORD.toFixed(2)} · cluster size by signal (low → high) ${binMeans.join(' ')}${bandMatch === null ? '' : ' · kind matches band ' + (100 * bandMatch).toFixed(0) + ' %'} · ${res.seconds.map((q) => q.toFixed(0)).join(' + ')} s`);
fs.writeFileSync(path.join(__dirname, `results-${ARM}-t${TABLE}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${ARM}-t${TABLE}.txt`), out.join('\n') + '\n');

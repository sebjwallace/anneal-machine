// C361 · Compartments (backlogs B-88, B-72, B-89). C357's body freezes into passive walls; children at the parents' positions, three kinds per region, each region its own table, bounded to its region, no cross-region interaction. See hypothesis.md.
// ARM=hard|smooth|control TABLE=2|4 node run.js → out-<arm>-t<table>.txt, results-…json; states to /tmp/c361-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const K = 4, NF = 400, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = [0.3, 0.15, 0.075, 0.04];
const EDGE = 0.02, KC = 3, RSC = 0.01, RC = 0.04, PHASE1 = 3000, PHASE2 = 2000, CLOSE = 0.02;
const ARM = process.env.ARM || 'hard', TABLE = Number(process.env.TABLE ?? 4), START = 1;
const POS_DIR = '/tmp/c361-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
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
  return best < EDGE ? bk : -1; // Part 2: closed at the body's edge
};
// children: at the parents' positions; three kinds per region (cycling); each region its own table
const cr = makeRandom(36100001 + TABLE * 1000), CT = [];
for (let k = 0; k < K; k++) { const T = []; for (let a = 0; a < KC; a++) T.push(new Array(KC).fill(0)); for (let a = 0; a < KC; a++) for (let b = a; b < KC; b++) { const v = Math.max(-1, Math.min(1, 2 * cr.next() - 1 + BIAS)); T[a][b] = v; T[b][a] = v; } CT.push(T); }
const x = Float64Array.from(px), y = Float64Array.from(py), vx = new Float64Array(NF), vy = new Float64Array(NF), reg = Uint8Array.from(pk), ck = new Uint8Array(NF);
const seen = [0, 0, 0, 0]; for (let i = 0; i < NF; i++) ck[i] = seen[reg[i]]++ % KC;
const byReg = [0, 1, 2, 3].map((k) => [...Array(NF).keys()].filter((i) => reg[i] === k));
let refused = 0;
for (let step = 0; step < PHASE2; step++) { // bounded
  fx.fill(0); fy.fill(0);
  for (const m of byReg) for (let a = 0; a < m.length; a++) for (let b = a + 1; b < m.length; b++) {
    const i = m[a], j = m[b], dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > RC || Math.abs(dy) > RC) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= RC) continue;
    const t = CT[reg[i]][ck[i]][ck[j]];
    let f = d < RSC ? -S * (1 - d / RSC) : 0;
    if (ARM === 'hard') f += tri(d, RSC, RC, t); else if (ARM === 'smooth') f += expF(d, RC, t, RSC);
    f *= SCALE; const ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
  }
  for (let i = 0; i < NF; i++) {
    vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
    const nx = ((x[i] + vx[i] * DT) % 1 + 1) % 1, ny = ((y[i] + vy[i] * DT) % 1 + 1) % 1;
    if (region(nx, ny) === reg[i]) { x[i] = nx; y[i] = ny; } else { vx[i] = vy[i] = 0; refused++; }
  }
}
// readings per compartment
const comps = [0, 1, 2, 3].map((k) => {
  const m = byReg[k]; let own = 0, all = 0, outside = 0; const nn = [];
  const cp = new Map(m.map((i) => [i, i])), cf = (q) => { while (cp.get(q) !== q) { cp.set(q, cp.get(cp.get(q))); q = cp.get(q); } return q; };
  for (const i of m) { if (region(x[i], y[i]) !== k) outside++; let b = 1; for (const j of m) if (j !== i) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < b) b = d; if (j > i && d < CLOSE) { all++; if (ck[i] === ck[j]) { own++; cp.set(cf(i), cf(j)); } } } nn.push(b); }
  const g = new Map(); for (const i of m) { const q = cf(i); g.set(q, (g.get(q) || 0) + 1); }
  const domains = [...g.values()].filter((v) => v >= 3).length / KC, mn = nn.reduce((p, q) => p + q, 0) / nn.length, cv = Math.sqrt(nn.reduce((p, q) => p + (q - mn) ** 2, 0) / nn.length) / mn;
  const T2 = 2 * Math.PI, ccx = Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * x[i]), 0), m.reduce((t, i) => t + Math.cos(T2 * x[i]), 0)) / T2, ccy = Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * y[i]), 0), m.reduce((t, i) => t + Math.cos(T2 * y[i]), 0)) / T2;
  const kd = [0, 1, 2].map((c) => { const q = m.filter((i) => ck[i] === c); return q.reduce((t, i) => t + Math.hypot(wrap(x[i] - ccx), wrap(y[i] - ccy)), 0) / q.length; });
  return { kindDistances: kd, lining: Math.max(...kd) / Math.min(...kd), region: k, children: m.length, outside, ownShare: all ? own / all : 0, domainsPerKind: domains, spacing: mn, spacingCV: cv, table: CT[k].map((row) => row.map((q) => +q.toFixed(2))) };
});
const res = { arm: ARM, table: TABLE, refused, comps, seconds: [(t1 - t0) / 1000, (Date.now() - t1) / 1000] };
fs.writeFileSync(path.join(POS_DIR, `${ARM}-t${TABLE}.json`), JSON.stringify({ parents: Array.from({ length: NF }, (_, i) => [+px[i].toFixed(4), +py[i].toFixed(4), pk[i]]), children: Array.from({ length: NF }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), reg[i], ck[i]]) }));
say(`C361 · ${ARM} · table ${TABLE} · refused steps ${refused} · ${res.seconds.map((q) => q.toFixed(0)).join(' + ')} s`);
comps.forEach((c) => say(`  region ${c.region}: ${c.children} children · outside ${c.outside} · own-kind share ${c.ownShare.toFixed(2)} · domains per kind ${c.domainsPerKind.toFixed(1)} · lining ${c.lining.toFixed(2)} (${c.kindDistances.map((q) => q.toFixed(3)).join(' ')}) · spacing ${c.spacing.toFixed(4)} (variation ${c.spacingCV.toFixed(2)})`));
fs.writeFileSync(path.join(__dirname, `results-${ARM}-t${TABLE}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${ARM}-t${TABLE}.txt`), out.join('\n') + '\n');

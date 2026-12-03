// C314 · A composite body (backlog B-67). See hypothesis.md (written before this ran).
// 128 × 128: plan (gradients, 9 regions) → region organisers → segments in the trunk (clocks and a front) → segment organisers →
// spots anchored to all organisers, sized by band → an orientation field combed by the organisers.
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');
const W = 128, S = makeSheet(W, W), N = S.N, at = S.at, TAU = 2 * Math.PI;
const SEEDS = [1, 2, 3, 4, 5], NEAR = 3;
const DECAY = 1 / 1024, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 40000, DECAY1 = 1 / 16, GSTEPS1 = 5000, DECAY_E = 1 / 9; // plan and organisers
const PERIOD = 200, OMEGA = TAU / PERIOD, FNOISE = 0.05, K = 0.02, START = 3000, SPEED = 0.06, LIMIT = 40000; // segments
const DU = 1, DV = 40, A0 = 0.1, B0 = 0.9, DT = 0.005, STEPS = 20000, RNOISE = 0.05, INIT = 0.01, BOOST = 0.2, GAMMA_BY_BAND = [3, 2, 1]; // spots
const ORATE = 0.1, ONOISE = 0.05, OSTEPS = 5000, OG = 0.2; // orientation
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const corr = (a, b) => { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return da && db ? n / Math.sqrt(da * db) : 0; };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);
const wrap = (d) => { while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
function field(src, decay, steps) { const m = new Float64Array(N), L = new Float64Array(N); for (let s = 0; s < steps; s++) { S.laplacian(m, L); for (let c = 0; c < N; c++) m[c] = src[c] ? 1 : m[c] + GSTEP * (L[c] - decay[c] * m[c]); } return m; } // fixed steps
const srcOf = (p) => Uint8Array.from({ length: N }, (_, c) => (p(...S.xy(c)) ? 1 : 0)), flat = new Float64Array(N).fill(DECAY);
const Ac = field(srcOf((x) => x === 0), flat, GSTEPS), Bc = field(srcOf((x, y) => y === 0), flat, GSTEPS);
const thrA = [Ac[at(43, 64)], Ac[at(85, 64)]], thrB = [Bc[at(64, 43)], Bc[at(64, 85)]], band = (v, t) => (v > t[0] ? 0 : v > t[1] ? 1 : 2);
const noisy = (r, base) => Float64Array.from({ length: N }, () => base * Math.max(0.2, 1 + NOISE * normal(r)));

function body(seed) {
  const r = makeRandom(6900001 + seed * 1000);
  // 1 · plan
  const A = field(srcOf((x) => x === 0), noisy(r, DECAY), GSTEPS), B = field(srcOf((x, y) => y === 0), noisy(r, DECAY), GSTEPS);
  const bA = Int32Array.from(A, (v) => band(v, thrA)), bB = Int32Array.from(B, (v) => band(v, thrB)), id9 = Int32Array.from(bA, (v, c) => v * 3 + bB[c]);
  // 2 · region organisers
  const sC = new Uint8Array(N), sD = new Uint8Array(N);
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < W && bA[at(X, y)] !== bA[c]) sC[c] = 1; } for (const dy of [-1, 1]) { const Y = y + dy; if (Y >= 0 && Y < W && bB[at(x, Y)] !== bB[c]) sD[c] = 1; } }
  const C = field(sC, noisy(r, DECAY1), GSTEPS1), D = field(sD, noisy(r, DECAY1), GSTEPS1);
  // 3 · segments: clocks in the trunk (band 1 of B), started together, coupled; a front from the left
  const trunk = Uint8Array.from(bB, (v) => (v === 1 ? 1 : 0)), theta = new Float64Array(N), freq = Float64Array.from({ length: N }, () => OMEGA * (1 + FNOISE * normal(r))), frozen = Uint8Array.from(trunk, (v) => (v ? 0 : 1));
  const NB = Array.from({ length: N }, (_, c) => { const [x, y] = S.xy(c), l = []; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < W && trunk[at(X, Y)]) l.push(at(X, Y)); } return l; });
  let t = 0, xf = -1;
  while (t < LIMIT && frozen.some((f) => !f)) { // bounded
    t++; const old = Float64Array.from(theta);
    for (let c = 0; c < N; c++) { if (frozen[c]) continue; let p = 0; for (const j of NB[c]) p += Math.sin(old[j] - old[c]); theta[c] = old[c] + freq[c] + K * p; }
    if (t > START) { xf += SPEED; for (let c = 0; c < N; c++) if (!frozen[c] && S.xy(c)[0] <= xf) frozen[c] = 1; }
  }
  const seg = Uint8Array.from(theta, (v, c) => (trunk[c] ? (Math.cos(v) >= 0 ? 1 : 2) : 0)); // 0 outside the trunk
  // 4 · segment organisers
  const sE = new Uint8Array(N); for (let c = 0; c < N; c++) { if (!trunk[c]) continue; const [x, y] = S.xy(c); for (const dx of [-1, 1]) { const X = x + dx; if (X >= 0 && X < W && trunk[at(X, y)] && seg[at(X, y)] !== seg[c]) sE[c] = 1; } }
  const E = field(sE, noisy(r, DECAY_E), GSTEPS1);
  // 5 · spots
  const u = new Float64Array(N), v = new Float64Array(N), g = new Float64Array(N), a = new Float64Array(N), lu = new Float64Array(N), lv = new Float64Array(N);
  for (let c = 0; c < N; c++) { g[c] = GAMMA_BY_BAND[bB[c]] * (1 + RNOISE * normal(r)); a[c] = A0 + Math.min(BOOST, BOOST * (C[c] + D[c] + E[c])); u[c] = a[c] + B0 + INIT * normal(r); v[c] = B0 / (a[c] + B0) ** 2 + INIT * normal(r); }
  for (let s = 0; s < STEPS; s++) { S.laplacian(u, lu); S.laplacian(v, lv); for (let c = 0; c < N; c++) { const uuv = u[c] * u[c] * v[c]; u[c] += DT * (DU * lu[c] + g[c] * (a[c] - u[c] + uuv)); v[c] += DT * (DV * lv[c] + g[c] * (B0 - uuv)); } } // fixed steps
  // 6 · orientation
  const M = Float64Array.from(C, (val, c) => val + D[c] + E[c]), cue = new Float64Array(N), w = new Float64Array(N); let mx = 0;
  for (let c = 0; c < N; c++) { const [x, y] = S.xy(c), gx = (M[at(Math.min(W - 1, x + 1), y)] - M[at(Math.max(0, x - 1), y)]) / 2, gy = (M[at(x, Math.min(W - 1, y + 1))] - M[at(x, Math.max(0, y - 1))]) / 2; cue[c] = Math.atan2(-gy, -gx); w[c] = Math.hypot(gx, gy); mx = Math.max(mx, w[c]); }
  const th = Float64Array.from({ length: N }, () => TAU * r.next());
  for (let s = 0; s < OSTEPS; s++) { const old = Float64Array.from(th); for (let c = 0; c < N; c++) { const [x, y] = S.xy(c); let p = 0; for (const [X, Y] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) if (X >= 0 && Y >= 0 && X < W && Y < W) p += Math.sin(old[at(X, Y)] - old[c]); p += OG * (w[c] / mx) * Math.sin(cue[c] - old[c]); th[c] = old[c] + ORATE * p + ONOISE * normal(r); } } // fixed steps
  return { id9, bB, trunk, seg, u, th, segments: (() => { const y = 64; let n = 0; for (let x = 1; x < W; x++) if (trunk[at(x, y)] && seg[at(x, y)] !== seg[at(x - 1, y)]) n++; return n + 1; })() };
}
function spots(f) {
  const m = mean(Array.from(f)), seen = new Uint8Array(N), list = [];
  for (let c = 0; c < N; c++) { if (seen[c] || f[c] <= m) continue; const cells = [c]; seen[c] = 1; const st = [c]; while (st.length) { const k = st.pop(), [x, y] = S.xy(k); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= W) continue; const j = at(X, Y); if (!seen[j] && f[j] > m) { seen[j] = 1; st.push(j); cells.push(j); } } } list.push({ x: mean(cells.map((k) => S.xy(k)[0])), y: mean(cells.map((k) => S.xy(k)[1])) }); }
  return list;
}
const samePlace = (P, Q) => (P.length ? mean(P.map((p) => (Q.some((q) => Math.hypot(p.x - q.x, p.y - q.y) <= NEAR) ? 1 : 0))) : 0);
function defects(th) { let n = 0; for (let y = 0; y < W - 1; y++) for (let x = 0; x < W - 1; x++) { const a = th[at(x, y)], b = th[at(x + 1, y)], c = th[at(x + 1, y + 1)], d = th[at(x, y + 1)]; if (Math.round((wrap(b - a) + wrap(c - b) + wrap(d - c) + wrap(a - d)) / TAU)) n++; } return n; }

// pictures
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
const tint = (col, k) => col.map((x) => Math.round(255 - (255 - x) * k));
function hsv(h, s, v) { const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), t2 = v * (1 - (1 - f) * s); const [rr, gg, bb] = [[v, t2, p], [q, v, p], [p, v, t2], [p, q, v], [t2, p, v], [v, p, q]][((i % 6) + 6) % 6]; return [Math.round(rr * 255), Math.round(gg * 255), Math.round(bb * 255)]; }
const planCol = (b, c) => (b.trunk[c] ? tint(PAL[b.id9[c]], b.seg[c] === 1 ? 0.75 : 0.35) : tint(PAL[b.id9[c]], 0.5));
function render(name, bodies, mode, scale = 3, gap = 8) {
  const PW = W * scale, Wd = bodies.length * PW + (bodies.length - 1) * gap, h = W * scale, buf = Buffer.alloc(Wd * h * 3, 255);
  bodies.forEach((b, k) => {
    const m = mean(Array.from(b.u)), x0 = k * (PW + gap);
    const put = (X, Y, col) => { if (X < 0 || Y < 0 || X >= PW || Y >= h) return; const o = (Y * Wd + x0 + X) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; };
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < PW; X++) { const c = at(Math.floor(X / scale), Math.floor(Y / scale)); let col;
      if (mode === 'plan') col = planCol(b, c); else if (mode === 'spots') col = b.u[c] > m ? [0x1b, 0x1b, 0x1b] : planCol(b, c); else if (mode === 'orientation') col = hsv(((b.th[c] % TAU) + TAU) % TAU / TAU, 0.6, 0.95); else col = b.u[c] > m ? [0x1b, 0x1b, 0x1b] : planCol(b, c);
      put(X, Y, col); }
    if (mode === 'all') for (let gy = 2; gy < W; gy += 4) for (let gx = 2; gx < W; gx += 4) { const c = at(gx, gy), cx = gx * scale + 1, cy = gy * scale + 1, dx = Math.cos(b.th[c]), dy = Math.sin(b.th[c]); for (let s2 = -4; s2 <= 4; s2++) put(Math.round(cx + dx * s2), Math.round(cy + dy * s2), [0xff, 0xff, 0xff]); }
  });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${Wd} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}

const started = Date.now();
say(`C314 · a composite body · ${W} × ${W} · plan (gradients decay length 32, 9 regions) → region organisers → trunk segmented by clocks (front ${SPEED} a step) → segment organisers → spots (γ head ${GAMMA_BY_BAND[0]}, trunk ${GAMMA_BY_BAND[1]}, tail ${GAMMA_BY_BAND[2]}) → orientation · 5 seeds`);
const bodies = SEEDS.map(body);
const agreeOn = (key, pred = () => true) => mean(pairs.map(([i, j]) => { let n = 0, m = 0; for (let c = 0; c < N; c++) if (pred(c, i, j)) { m++; n += bodies[i][key][c] === bodies[j][key][c]; } return n / m; }));
const sp = bodies.map((b) => spots(b.u)), bandOf = (b, p) => b.bB[at(Math.round(p.x), Math.round(p.y))];
say(`  plan: regions agree ${(100 * agreeOn('id9')).toFixed(1)}% · segments along the middle row ${bodies.map((b) => b.segments).join(', ')} · trunk segments agree ${(100 * agreeOn('seg', (c, i, j) => bodies[i].trunk[c] && bodies[j].trunk[c])).toFixed(1)}%`);
const crBand = [0, 1, 2].map((bd) => mean(pairs.map(([i, j]) => { const idx = []; for (let c = 0; c < N; c++) if (bodies[0].bB[c] === bd) idx.push(c); return corr(idx.map((c) => bodies[i].u[c]), idx.map((c) => bodies[j].u[c])); })));
const sameBand = [0, 1, 2].map((bd) => mean(pairs.map(([i, j]) => { const P = sp[i].filter((p) => bandOf(bodies[i], p) === bd), Q = sp[j].filter((q) => bandOf(bodies[j], q) === bd); return (samePlace(P, Q) + samePlace(Q, P)) / 2; })));
say(`  spots: per seed ${sp.map((s) => s.length).join(', ')} · per band (head/trunk/tail), seed 1: ${[0, 1, 2].map((bd) => sp[0].filter((p) => bandOf(bodies[0], p) === bd).length).join('/')} · field correlation between seeds ${mean(pairs.map(([i, j]) => corr(Array.from(bodies[i].u), Array.from(bodies[j].u)))).toFixed(2)} (head ${crBand[0].toFixed(2)}, trunk ${crBand[1].toFixed(2)}, tail ${crBand[2].toFixed(2)}) · spots in the same place: head ${(100 * sameBand[0]).toFixed(1)}%, trunk ${(100 * sameBand[1]).toFixed(1)}%, tail ${(100 * sameBand[2]).toFixed(1)}%`);
const like = mean(pairs.map(([i, j]) => mean(Array.from(bodies[i].th, (val, c) => Math.cos(val - bodies[j].th[c]))))), likeTrunk = mean(pairs.map(([i, j]) => { const v = []; for (let c = 0; c < N; c++) if (bodies[0].trunk[c]) v.push(Math.cos(bodies[i].th[c] - bodies[j].th[c])); return mean(v); }));
say(`  orientation: likeness between seeds ${like.toFixed(2)} (trunk ${likeTrunk.toFixed(2)}) · defects per seed ${bodies.map((b) => defects(b.th)).join(', ')}`);
['plan', 'spots', 'orientation', 'all'].forEach((m) => render(`level-${m}`, [bodies[0]], m));
render('composite-seeds', bodies, 'all', 2, 6);
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');

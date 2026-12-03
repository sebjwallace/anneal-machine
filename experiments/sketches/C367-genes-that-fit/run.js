// C367 · Genes that fit (backlog B-90). C366 with a soft boundary (frozen parents pull a gene to its region and push it from others; no inner walls) and scales 0.6 and 0.37. See hypothesis.md.
// GENE=… ENV=core|green|red|cap LAM=0.6|0.37 node run.js → out-<gene>-<env>-l<lam>.txt, results-…json; states to /tmp/c367-pos (level 1 from /tmp/c366-pos/level1.json).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, EDGE = 0.02, LAM = Number(process.env.LAM ?? 0.6), ROT = 25, N2 = 100;
const GENE = process.env.GENE || 'spots', ENV = process.env.ENV || 'core', TAG = `${GENE}-${ENV}-l${LAM}`;
const ENVKIND = { core: 1, green: 3, red: 0, cap: 2 };
const POS_DIR = '/tmp/c367-pos', L1DIR = '/tmp/c366-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const expF = (d, R, a, rs) => { if (d <= rs) return 0; const c = (R - rs) / 2 / (R * Math.exp(-rs / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, lo, hi, a) => { if (d >= hi) return 0; const L = hi - lo, u = Math.max(0, (d - lo) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2;
// module → pair terms (lengths in module units)
function load(name) {
  const m = JSON.parse(fs.readFileSync(path.join(__dirname, 'modules', name + '.json')));
  if (!m.terms) { const R2 = m.reach.map((a) => m.reach.map((b) => Math.sqrt(a * b))); m.terms = m.table.map((row, a) => row.map((v, b) => [{ shape: 'exp', a: v, R: R2[a][b] }])); }
  return m;
}
// express a module at scale lam; allowed(x, y) confines; wrapWorld for the wrapped unit box
function express(M, lam, x, y, th, kind, allowed, wrapWorld, external) {
  const N = x.length, vx = new Float64Array(N), vy = new Float64Array(N), fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), RS = M.personal.radius * lam, S = M.personal.strength, dw = wrapWorld ? wrap : (q) => q;
  for (let step = 0; step < M.steps; step++) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = dw(x[j] - x[i]), dy = dw(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
      let fr = d < RS ? -S * (1 - d / RS) : 0;
      for (const t of M.terms[kind[i]][kind[j]]) {
        if (t.shape === 'exp') { fr += expF(d, t.R * lam, t.a, RS); continue; }
        const lo = t.lo * lam, hi = t.hi * lam; if (d >= hi) continue;
        if (t.sense === undefined) { fr += tri(d, lo, hi, t.a); continue; }
        const ph = t.sense * Math.PI / 180, b = Math.atan2(dy, dx), ai = b - th[i] - ph, aj = b + Math.PI - th[j] - ph, U0 = triU(d, lo, hi, t.a);
        fr += tri(d, lo, hi, t.a) * (g1(ai) + g1(aj)) / 2; const Gd = (g1d(ai) + g1d(aj)) / 2;
        const sx = -U0 * Gd * dy / (d * d) * SCALE * lam, sy = U0 * Gd * dx / (d * d) * SCALE * lam; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
        tq[i] -= U0 * 0.5 * g1d(ai) * SCALE; tq[j] -= U0 * 0.5 * g1d(aj) * SCALE;
      }
      const F = lam * fr * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    if (external) external(x, y, fx, fy);
    for (let i = 0; i < N; i++) {
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; th[i] -= ROT * DT * tq[i] * FORCE / lam;
      let nx = x[i] + vx[i] * DT, ny = y[i] + vy[i] * DT; if (wrapWorld) { nx = (nx % 1 + 1) % 1; ny = (ny % 1 + 1) % 1; }
      if (!allowed || allowed(nx, ny)) { x[i] = nx; y[i] = ny; } else { vx[i] = vy[i] = 0; }
    }
  }
}
// level 1: C357 table 4, start 1 (cached)
const L1F = path.join(L1DIR, 'level1.json'); let L1;
if (fs.existsSync(L1F)) L1 = JSON.parse(fs.readFileSync(L1F));
else {
  const M1 = load('body-t4'), N1 = 400, r1 = makeRandom(M1.startSeedBase + 1000), x = new Float64Array(N1), y = new Float64Array(N1), th = new Float64Array(N1), k = Uint8Array.from({ length: N1 }, (_, i) => i % 4);
  for (let i = 0; i < N1; i++) { x[i] = r1.next(); y[i] = r1.next(); }
  express(M1, 1, x, y, th, k, null, true); L1 = Array.from({ length: N1 }, (_, i) => [x[i], y[i], k[i]]); fs.writeFileSync(L1F, JSON.stringify(L1));
}
const t0 = Date.now();
// environment
const ek = ENVKIND[ENV];
const G = 25, cells = Array.from({ length: G * G }, () => []); L1.forEach((p, j) => cells[(Math.floor(p[1] * G) % G) * G + Math.floor(p[0] * G) % G].push(j));
const near = (x, y, rad) => { const out2 = [], cx2 = Math.floor(x * G) % G, cy2 = Math.floor(y * G) % G, span = Math.ceil(rad * G); for (let oy = -span; oy <= span; oy++) for (let ox = -span; ox <= span; ox++) for (const j of cells[((cy2 + oy + G * 4) % G) * G + (cx2 + ox + G * 4) % G]) out2.push(j); return out2; };
const allowed = (x, y) => near(x, y, 0.03).some((j) => Math.hypot(wrap(L1[j][0] - x), wrap(L1[j][1] - y)) < 0.03); // only the body's outer edge is a wall
const external = (x, y, fx, fy) => { for (let i = 0; i < x.length; i++) for (const j of near(x[i], y[i], 0.04)) { const dx = wrap(L1[j][0] - x[i]), dy = wrap(L1[j][1] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= 0.04) continue;
  let F = (d < 0.01 ? -5 * (1 - d / 0.01) : 0) + tri(d, 0.01, 0.04, L1[j][2] === ek ? 1 : -0.5); F *= SCALE; fx[i] += dx / d * F; fy[i] += dy / d * F; } };
const M = load(GENE), K = M.kinds, kind = Uint8Array.from({ length: N2 }, (_, i) => i % K), r = makeRandom(36600001 + Object.keys(ENVKIND).concat('free').indexOf(ENV) * 1000 + ['body-t4', 'body-t2', 'spots', 'rings'].indexOf(GENE) * 100);
const x = new Float64Array(N2), y = new Float64Array(N2), th = Float64Array.from({ length: N2 }, () => 2 * Math.PI * r.next());
if (ENV === 'free') for (let i = 0; i < N2; i++) { x[i] = (r.next() - 0.5) * 0.25; y[i] = (r.next() - 0.5) * 0.25; }
else { const mem = L1.filter((p) => p[2] === ek); for (let i = 0; i < N2; i++) { const p = mem[Math.floor(r.next() * mem.length)]; x[i] = (p[0] + (r.next() - 0.5) * 0.01 + 1) % 1; y[i] = (p[1] + (r.next() - 0.5) * 0.01 + 1) % 1; } }
express(M, LAM, x, y, th, kind, allowed, true, external);
// readings
const dw = ENV === 'free' ? (q) => q : wrap, T2 = 2 * Math.PI, all = [...Array(N2).keys()];
const cx = ENV === 'free' ? x.reduce((p, q) => p + q, 0) / N2 : Math.atan2(all.reduce((t, i) => t + Math.sin(T2 * x[i]), 0), all.reduce((t, i) => t + Math.cos(T2 * x[i]), 0)) / T2;
const cy = ENV === 'free' ? y.reduce((p, q) => p + q, 0) / N2 : Math.atan2(all.reduce((t, i) => t + Math.sin(T2 * y[i]), 0), all.reduce((t, i) => t + Math.cos(T2 * y[i]), 0)) / T2;
let sxx = 0, syy = 0, sxy = 0; for (const i of all) { const a = dw(x[i] - cx), b = dw(y[i] - cy); sxx += a * a; syy += b * b; sxy += a * b; }
const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det)), elongation = Math.sqrt(l1 / Math.max(l2, 1e-12));
const meanR = all.reduce((t, i) => t + Math.hypot(dw(x[i] - cx), dw(y[i] - cy)), 0) / N2;
const radii = [...Array(K).keys()].map((k) => { const m = all.filter((i) => kind[i] === k); return m.reduce((t, i) => t + Math.hypot(dw(x[i] - cx), dw(y[i] - cy)), 0) / m.length; });
const offsets = [...Array(K).keys()].map((k) => { const m = all.filter((i) => kind[i] === k); return Math.hypot(m.reduce((t, i) => t + dw(x[i] - cx), 0) / m.length, m.reduce((t, i) => t + dw(y[i] - cy), 0) / m.length) / meanR; });
const cap = offsets.indexOf(Math.max(...offsets));
const link = 1.3 * M.personal.radius * LAM, par = Int32Array.from({ length: N2 }, (_, i) => i), fd = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
for (let i = 0; i < N2; i++) for (let j = i + 1; j < N2; j++) if (Math.hypot(dw(x[j] - x[i]), dw(y[j] - y[i])) < link) par[fd(i)] = fd(j);
const g = new Map(); for (const i of all) { const q = fd(i); if (!g.has(q)) g.set(q, []); g.get(q).push(i); }
const cl = [...g.values()].filter((m) => m.length >= 3); let ro = 0, nr = 0;
for (const m of cl) if (m.length >= 4) { const ccx = m.reduce((t, i) => t + dw(x[i] - x[m[0]]), 0) / m.length + x[m[0]], ccy = m.reduce((t, i) => t + dw(y[i] - y[m[0]]), 0) / m.length + y[m[0]]; let s2 = 0, n2 = 0; for (const i of m) { const rx = dw(ccx - x[i]), ry = dw(ccy - y[i]); if (Math.hypot(rx, ry) < 1e-4) continue; s2 += Math.sin(Math.atan2(ry, rx) - th[i]); n2++; } if (n2) { ro += Math.abs(s2 / n2); nr++; } }
const regionParents = L1.filter((p) => p[2] === ek), coverage = regionParents.filter((p) => all.some((i) => Math.hypot(wrap(p[0] - x[i]), wrap(p[1] - y[i])) < 0.02)).length / regionParents.length;
const placement = all.filter((i) => { let best = 9, bk = -1; for (const j of near(x[i], y[i], 0.06)) { const d = Math.hypot(wrap(L1[j][0] - x[i]), wrap(L1[j][1] - y[i])); if (d < best) { best = d; bk = L1[j][2]; } } return bk === ek; }).length / N2;
const res = { lam: LAM, coverage, placement, gene: GENE, env: ENV, elongation, radii, offsets, cap: offsets[cap] >= 0.5 ? cap : null, clusters: cl.length, clusterSize: cl.reduce((t, m) => t + m.length, 0) / (cl.length || 1), roundness: nr ? ro / nr : null, seconds: (Date.now() - t0) / 1000 };
fs.writeFileSync(path.join(POS_DIR, `${TAG}.json`), JSON.stringify({ free: ENV === 'free', p: Array.from({ length: N2 }, (_, i) => [+x[i].toFixed(5), +y[i].toFixed(5), kind[i], +th[i].toFixed(3)]) }));
say(`C367 · ${GENE} · ${ENV} · scale ${LAM} · coverage ${coverage.toFixed(2)} · placement ${placement.toFixed(2)} · ${K > 1 ? `radii ${radii.map((q) => q.toFixed(4)).join(' ')} · cap ${res.cap}` : `clusters ${cl.length} (mean ${res.clusterSize.toFixed(1)})${res.roundness === null ? '' : ' · roundness ' + res.roundness.toFixed(2)}`} · ${res.seconds.toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

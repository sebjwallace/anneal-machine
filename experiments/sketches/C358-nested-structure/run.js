// C358 · Nested structure (backlogs B-88, B-78, B-87). Long-reach kinds with smooth (exponential) forces lay out the body plan; short-reach kinds with hard-edged forces among themselves texture it; optional side-sensing rings. See hypothesis.md.
// ARM=smooth|mixed|rings TABLES=1 node run.js → out-<arm>-t<tables>.txt, results-…json; states to /tmp/c358-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const K = 6, PER = 60, N = K * PER, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 30, RS = 0.035, ROT = 25;
const REACH = [0.3, 0.2, 0.15, 0.08, 0.06, 0.04], LONG = [1, 1, 1, 0, 0, 0];
const ARM = process.env.ARM || 'mixed', TABLES = (process.env.TABLES || '1').split(',').map(Number), STARTS = [1, 2];
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100;
const POS_DIR = '/tmp/c358-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const R2 = REACH.map((a) => REACH.map((b) => Math.sqrt(a * b)));
const SMOOTH = REACH.map((_, a) => REACH.map((_, b) => ARM === 'smooth' || LONG[a] || LONG[b]));
const RING = REACH.map((_, a) => REACH.map((_, b) => ARM === 'rings' && a === b && !LONG[a]));
const triF = (d, R, a) => { if (d <= RS || d >= R) return 0; const u = (d - RS) / (R - RS); return a * (1 - Math.abs(2 * u - 1)); };
const triU = (d, R, a) => { if (d >= R) return 0; const L = R - RS, u = Math.max(0, (d - RS) / L); return -a * L * (u < 0.5 ? 0.5 - u * u : (1 - u) * (1 - u)); };
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const space = (d) => (d < RS ? -S * (1 - d / RS) : 0);
const g1 = (a) => (1 + Math.cos(a)) / 2, g1d = (a) => -Math.sin(a) / 2, PHI = Math.PI / 2;

function runOne(table, start) {
  const tr = makeRandom(35800001 + table * 1000), r = makeRandom(35850001 + start * 1000);
  const A = []; for (let a = 0; a < K; a++) A.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); A[a][b] = v; A[b][a] = v; }
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), th = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); th[i] = 2 * Math.PI * r.next(); kind[i] = i % K; }
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), speeds = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    fx.fill(0); fy.fill(0); tq.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
      const ki = kind[i], kj = kind[j], a = A[ki][kj], R = R2[ki][kj];
      let fr = space(d);
      if (SMOOTH[ki][kj]) fr += expF(d, R, a);
      else if (d < R) {
        if (!RING[ki][kj]) fr += triF(d, R, a);
        else {
          const F0 = triF(d, R, a), U0 = triU(d, R, a), b = Math.atan2(dy, dx), ai = b - th[i] - PHI, aj = b + Math.PI - th[j] - PHI;
          const G = (g1(ai) + g1(aj)) / 2, Gd = (g1d(ai) + g1d(aj)) / 2; fr += F0 * G;
          const sx = -U0 * Gd * dy / (d * d) * SCALE, sy = U0 * Gd * dx / (d * d) * SCALE; fx[i] += sx; fy[i] += sy; fx[j] -= sx; fy[j] -= sy;
          tq[i] -= U0 * 0.5 * g1d(ai) * SCALE; tq[j] -= U0 * 0.5 * g1d(aj) * SCALE;
        }
      }
      const f = fr * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    let s = 0;
    for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; th[i] -= ROT * DT * tq[i] * FORCE; s += Math.hypot(vx[i], vy[i]); }
    s /= N; speeds.push(s); if (steps >= PEAK_FROM) peak = Math.max(peak, s); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((a, b) => a + b, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  // readings
  const par = Int32Array.from({ length: N }, (_, i) => i), f = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  const kp = Int32Array.from({ length: N }, (_, i) => i), kf = (q) => { while (kp[q] !== q) { kp[q] = kp[kp[q]]; q = kp[q]; } return q; };
  const nn = new Float64Array(N).fill(1);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])); if (d < nn[i]) nn[i] = d; if (d < nn[j]) nn[j] = d; if (d < 0.05) { par[f(i)] = f(j); if (kind[i] === kind[j]) kp[kf(i)] = kf(j); } }
  const spacing = nn.reduce((a, b) => a + b, 0) / N;
  const bs = new Map(); for (let i = 0; i < N; i++) { const q = f(i); if (!bs.has(q)) bs.set(q, []); bs.get(q).push(i); }
  const main = [...bs.values()].sort((a, b) => b.length - a.length)[0], inMain = new Set(main);
  const T2 = 2 * Math.PI, circ = (m, v) => Math.atan2(m.reduce((t, i) => t + Math.sin(T2 * v[i]), 0), m.reduce((t, i) => t + Math.cos(T2 * v[i]), 0)) / T2;
  const cx = circ(main, x), cy = circ(main, y), meanR = main.reduce((t, i) => t + Math.hypot(wrap(x[i] - cx), wrap(y[i] - cy)), 0) / main.length;
  const layers = [...Array(K).keys()].map((k) => { const m = main.filter((i) => kind[i] === k); if (!m.length) return { count: 0, radius: null, offset: null };
    const rad = m.reduce((t, i) => t + Math.hypot(wrap(x[i] - cx), wrap(y[i] - cy)), 0) / m.length, mx = m.reduce((t, i) => t + wrap(x[i] - cx), 0) / m.length, my = m.reduce((t, i) => t + wrap(y[i] - cy), 0) / m.length;
    return { count: m.length, radius: rad, offset: Math.hypot(mx, my) / meanR }; });
  const texture = [3, 4, 5].map((k) => { const g = new Map(); for (const i of main) if (kind[i] === k) { const q = kf(i); if (!g.has(q)) g.set(q, []); g.get(q).push(i); }
    const cl = [...g.values()].filter((m) => m.length >= 2); let ro = 0, nr = 0;
    for (const m of cl) if (m.length >= 4) { const ccx = circ(m, x), ccy = circ(m, y); let s2 = 0, n2 = 0; for (const i of m) { const rx = wrap(ccx - x[i]), ry = wrap(ccy - y[i]); if (Math.hypot(rx, ry) < 0.005) continue; s2 += Math.sin(Math.atan2(ry, rx) - th[i]); n2++; } if (n2) { ro += Math.abs(s2 / n2); nr++; } }
    return { clumps: cl.length, mean: cl.reduce((t, m) => t + m.length, 0) / (cl.length || 1), roundness: nr ? ro / nr : null }; });
  const res = { table, start, A: A.map((row) => row.map((q) => +q.toFixed(2))), steps, settled, spacing, mainShare: main.length / N, layers, texture };
  fs.writeFileSync(path.join(POS_DIR, `${ARM}-t${table}-s${start}.json`), JSON.stringify({ p: Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), kind[i], +th[i].toFixed(3)]) }));
  say(`${ARM.padEnd(6)} table ${table} start ${start}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · spacing ${spacing.toFixed(3)} · main ${(100 * res.mainShare).toFixed(0)} % · long radii ${layers.slice(0, 3).map((q) => q.radius === null ? '—' : q.radius.toFixed(3)).join(' ')} · short clumps ${texture.map((q) => `${q.clumps}×${q.mean.toFixed(0)}${q.roundness === null ? '' : ' r' + q.roundness.toFixed(2)}`).join(' · ')}`);
  return res;
}
const rank = (v) => { const idx = v.map((q, k) => [q ?? 9, k]).sort((a, b) => a[0] - b[0]); const rr = new Array(v.length); idx.forEach(([, k], p) => { rr[k] = p; }); return rr; };
const spear = (a, b) => { const ra = rank(a), rb = rank(b), n = a.length; let d2 = 0; for (let k = 0; k < n; k++) d2 += (ra[k] - rb[k]) ** 2; return 1 - 6 * d2 / (n * (n * n - 1)); };
const t0 = Date.now(), results = [];
say(`C358 · ${ARM} · reaches ${REACH.join(', ')} · personal space ${S}`);
for (const t of TABLES) { const rs = STARTS.map((s) => runOne(t, s)); results.push(...rs); say(`  TABLE ${t}: plan repeatability (long kinds, Spearman) ${spear(rs[0].layers.slice(0, 3).map((q) => q.radius), rs[1].layers.slice(0, 3).map((q) => q.radius)).toFixed(2)}`); }
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const TT = TABLES.join('-');
fs.writeFileSync(path.join(__dirname, `results-${ARM}-t${TT}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${ARM}-t${TT}.txt`), out.join('\n') + '\n');

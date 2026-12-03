// C364 · Lateral inhibition (backlogs B-81, B-89). Plain particles with an internal state u (Notch–Delta, one variable); Part A fixed grid, Part B states decide relationships. See hypothesis.md.
// PART=A L=0.075 node run.js | PART=B ARM=coupled|control node run.js → out-*.txt, results-*.json; states to /tmp/c364-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const N = 400, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, RATE = 0.05, SEEDS = [1, 2, 3, 4];
const PART = process.env.PART || 'A', L = Number(process.env.L ?? 0.075), ARM = process.env.ARM || 'coupled', TAG = PART === 'A' ? `A-L${L}` : `B-${ARM}`;
const POS_DIR = '/tmp/c364-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const f = (I) => 1 / (1 + Math.pow(10 * I, 4));
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const v = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * v - 1)); };
function stateStep(x, y, u, Lr) {
  const I = new Float64Array(N), W = new Float64Array(N);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > Lr || Math.abs(dy) > Lr) continue; const d = Math.hypot(dx, dy); if (d >= Lr) continue; const w = 1 - d / Lr; I[i] += w * u[j]; W[i] += w; I[j] += w * u[i]; W[j] += w; }
  for (let i = 0; i < N; i++) { const Ib = W[i] ? I[i] / W[i] : 0; u[i] += RATE * (f(Ib) - u[i]); }
}
function regularity(x, y, isA, r) {
  const A = [...Array(N).keys()].filter((i) => isA[i]); if (A.length < 3) return { nA: A.length, cv: null, ratio: null, meanNN: null };
  const nnOf = (set) => set.map((i) => Math.min(...set.filter((j) => j !== i).map((j) => Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])))));
  const cvOf = (v) => { const m = v.reduce((p, q) => p + q, 0) / v.length; return Math.sqrt(v.reduce((p, q) => p + (q - m) ** 2, 0) / v.length) / m; };
  const nn = nnOf(A), cv = cvOf(nn); let rc = 0;
  for (let t = 0; t < 20; t++) { const idx = [...Array(N).keys()]; for (let k = N - 1; k > 0; k--) { const m = Math.floor(r.next() * (k + 1)); [idx[k], idx[m]] = [idx[m], idx[k]]; } rc += cvOf(nnOf(idx.slice(0, A.length))); }
  return { nA: A.length, cv, ratio: (rc / 20) / cv, meanNN: nn.reduce((p, q) => p + q, 0) / nn.length, nnList: nn };
}
function runA(seed) {
  const r = makeRandom(36400001 + seed * 1000), x = new Float64Array(N), y = new Float64Array(N), u = new Float64Array(N);
  for (let i = 0; i < N; i++) { x[i] = ((i % 20) * 0.05 + 0.025 + (r.next() - 0.5) * 0.02 + 1) % 1; y[i] = ((Math.floor(i / 20)) * 0.05 + 0.025 + (r.next() - 0.5) * 0.02 + 1) % 1; u[i] = 0.1 + (r.next() - 0.5) * 0.02; }
  for (let s = 0; s < 1000; s++) stateStep(x, y, u, L); // bounded
  const isA = Array.from(u, (q) => q > 0.5), reg = regularity(x, y, isA, r), adj = reg.nnList ? reg.nnList.filter((q) => q < 1.2 * 0.05).length / reg.nA : null;
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify(Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), +u[i].toFixed(3)])));
  say(`${TAG} seed ${seed}: A ${(100 * reg.nA / N).toFixed(0)} % · regularity ratio ${reg.ratio === null ? '—' : reg.ratio.toFixed(2)} (A CV ${reg.cv?.toFixed(2)}) · mean A–A ${reg.meanNN?.toFixed(3)} · A with an A neighbour ${adj === null ? '—' : (100 * adj).toFixed(0) + ' %'} · u values ${[...u].filter((q) => q > 0.2 && q < 0.8).length} undecided`);
  return { seed, fracA: reg.nA / N, ratio: reg.ratio, cv: reg.cv, meanNN: reg.meanNN, adj };
}
function runB(seed, nAControl) {
  const r = makeRandom(36450001 + seed * 1000), x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), u = new Float64Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); u[i] = 0.1 + (r.next() - 0.5) * 0.02; }
  if (ARM === 'control') { const idx = [...Array(N).keys()]; for (let k = N - 1; k > 0; k--) { const m = Math.floor(r.next() * (k + 1)); [idx[k], idx[m]] = [idx[m], idx[k]]; } u.fill(0); for (const i of idx.slice(0, nAControl)) u[i] = 1; }
  const fx = new Float64Array(N), fy = new Float64Array(N);
  for (let step = 0; step < 3000; step++) { // bounded
    if (ARM === 'coupled') stateStep(x, y, u, L);
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]); if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= 0.15) continue;
      const wAA = u[i] * u[j], wAB = u[i] * (1 - u[j]) + u[j] * (1 - u[i]), wBB = (1 - u[i]) * (1 - u[j]);
      const F = ((d < RS ? -S * (1 - d / RS) : 0) + wAA * tri(d, RS, 0.15, -0.5) + wAB * tri(d, RS, 0.08, 0.5) + wBB * tri(d, RS, 0.06, 0.2)) * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; }
  }
  const isA = Array.from(u, (q) => q > 0.5), reg = regularity(x, y, isA, makeRandom(36490001 + seed * 1000));
  const par = Int32Array.from({ length: N }, (_, i) => i), fd = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < 0.05) par[fd(i)] = fd(j);
  const cs = new Map(), ca = new Map(); for (let i = 0; i < N; i++) { const q = fd(i); cs.set(q, (cs.get(q) || 0) + 1); if (isA[i]) ca.set(q, (ca.get(q) || 0) + 1); }
  const big = [...cs.entries()].filter(([, v]) => v >= 3), aPer = big.map(([q]) => ca.get(q) || 0);
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-s${seed}.json`), JSON.stringify(Array.from({ length: N }, (_, i) => [+x[i].toFixed(4), +y[i].toFixed(4), +u[i].toFixed(3)])));
  say(`${TAG} seed ${seed}: A ${(100 * reg.nA / N).toFixed(0)} % · regularity ratio ${reg.ratio === null ? '—' : reg.ratio.toFixed(2)} (A CV ${reg.cv?.toFixed(2)}) · mean A–A ${reg.meanNN?.toFixed(3)} · clusters ${big.length} · A per cluster ${aPer.join(',')}`);
  return { seed, nA: reg.nA, fracA: reg.nA / N, ratio: reg.ratio, cv: reg.cv, meanNN: reg.meanNN, clusters: big.length, aPer };
}
const t0 = Date.now(); let results;
say(`C364 · ${TAG}${PART === 'B' ? ` · L ${L}` : ''}`);
if (PART === 'A') results = SEEDS.map(runA);
else { const ref = ARM === 'control' ? JSON.parse(fs.readFileSync(path.join(__dirname, 'results-B-coupled.json'))) : null; results = SEEDS.map((s, k) => runB(s, ref ? ref[k].nA : 0)); }
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

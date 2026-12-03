// C365 · Genes as modules (backlogs B-88, B-89). A body plan packaged as a module (modules/*.json), run at scale λ (lengths and forces × λ); level 2 is a small copy of the module run free, inside the frozen level-1 core, or inside the whole body. See hypothesis.md.
// MODULE=body-t4|body-t2 ARM=free|core|body START=1 node run.js → out-<module>-<arm>-s<start>.txt, results-…json; states to /tmp/c365-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, EDGE = 0.02;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, 'modules', (process.env.MODULE || 'body-t4') + '.json')));
const ARM = process.env.ARM || 'free', START = Number(process.env.START ?? 1), TAG = `${MOD.name}-${ARM}-s${START}`;
const POS_DIR = '/tmp/c365-pos'; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const K = MOD.kinds, N = MOD.count * K, R2 = MOD.reach.map((a) => MOD.reach.map((b) => Math.sqrt(a * b)));
const expF = (d, R, a, rs) => { if (d <= rs) return 0; const c = (R - rs) / 2 / (R * Math.exp(-rs / R)); return a * c * Math.exp(-d / R); };

// express a module at scale lam: positions x, y (wrapped unit box coordinates); allowed(x, y) limits where particles may go (null: anywhere); returns the final positions
function express(lam, x, y, kind, allowed, wrapWorld) {
  const vx = new Float64Array(N), vy = new Float64Array(N), fx = new Float64Array(N), fy = new Float64Array(N), RS = MOD.personal.radius * lam, S = MOD.personal.strength;
  const dw = wrapWorld ? wrap : (q) => q;
  for (let step = 0; step < MOD.steps; step++) { // bounded
    fx.fill(0); fy.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = dw(x[j] - x[i]), dy = dw(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
      const F = lam * ((d < RS ? -S * (1 - d / RS) : 0) + expF(d, R2[kind[i]][kind[j]] * lam, MOD.table[kind[i]][kind[j]], RS)) * SCALE, ux = dx / d * F, uy = dy / d * F; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
    }
    for (let i = 0; i < N; i++) {
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT;
      let nx = x[i] + vx[i] * DT, ny = y[i] + vy[i] * DT; if (wrapWorld) { nx = (nx % 1 + 1) % 1; ny = (ny % 1 + 1) % 1; }
      if (!allowed || allowed(nx, ny)) { x[i] = nx; y[i] = ny; } else { vx[i] = vy[i] = 0; }
    }
  }
}
const T2 = 2 * Math.PI, circ = (v, idx) => Math.atan2(idx.reduce((t, i) => t + Math.sin(T2 * v[i]), 0), idx.reduce((t, i) => t + Math.cos(T2 * v[i]), 0)) / T2;
function plan(x, y, kind, wrapWorld) {
  const all = [...Array(N).keys()], dw = wrapWorld ? wrap : (q) => q;
  const cx = wrapWorld ? circ(x, all) : x.reduce((p, q) => p + q, 0) / N, cy = wrapWorld ? circ(y, all) : y.reduce((p, q) => p + q, 0) / N;
  const meanR = all.reduce((t, i) => t + Math.hypot(dw(x[i] - cx), dw(y[i] - cy)), 0) / N;
  const radii = [...Array(K).keys()].map((k) => { const m = all.filter((i) => kind[i] === k); return m.reduce((t, i) => t + Math.hypot(dw(x[i] - cx), dw(y[i] - cy)), 0) / m.length; });
  const offsets = [...Array(K).keys()].map((k) => { const m = all.filter((i) => kind[i] === k); return Math.hypot(m.reduce((t, i) => t + dw(x[i] - cx), 0) / m.length, m.reduce((t, i) => t + dw(y[i] - cy), 0) / m.length) / meanR; });
  const capK = offsets.indexOf(Math.max(...offsets));
  return { cx, cy, meanR, radii, offsets, cap: offsets[capK] >= 0.5 ? capK : null };
}
const rank = (v) => { const idx = v.map((q, k) => [q, k]).sort((a, b) => a[0] - b[0]); const r = new Array(v.length); idx.forEach(([, k], p) => { r[k] = p; }); return r; };
const spear = (a, b) => { const ra = rank(a), rb = rank(b), n = a.length; let d2 = 0; for (let k = 0; k < n; k++) d2 += (ra[k] - rb[k]) ** 2; return 1 - 6 * d2 / (n * (n * n - 1)); };

const t0 = Date.now();
const kind = Uint8Array.from({ length: N }, (_, i) => i % K);
// level 1: the module at λ 1 (C357's start 1), always computed (its plan is the reference)
const r1 = makeRandom(MOD.startSeedBase + 1 * 1000), x1 = new Float64Array(N), y1 = new Float64Array(N);
for (let i = 0; i < N; i++) { x1[i] = r1.next(); y1[i] = r1.next(); }
express(1, x1, y1, kind, null, true);
const p1 = plan(x1, y1, kind, true), t1 = Date.now();
// level 2
const r2 = makeRandom(36500001 + START * 1000 + (MOD.name === 'body-t2' ? 500 : 0));
const x2 = new Float64Array(N), y2 = new Float64Array(N); let lam, allowed = null, wrapWorld = true;
if (ARM === 'free') { lam = 0.25; wrapWorld = false; for (let i = 0; i < N; i++) { x2[i] = (r2.next() - 0.5) * lam; y2[i] = (r2.next() - 0.5) * lam; } }
else {
  const nearest = (x, y, kinds) => { let best = 9; for (let j = 0; j < N; j++) if (kinds === null || kind[j] === kinds) { const d = Math.hypot(wrap(x1[j] - x), wrap(y1[j] - y)); if (d < best) best = d; } return best; };
  const coreK = p1.radii.indexOf(Math.min(...p1.radii));
  if (ARM === 'core') allowed = (x, y) => { let best = 9, bk = -1; for (let j = 0; j < N; j++) { const d = Math.hypot(wrap(x1[j] - x), wrap(y1[j] - y)); if (d < best) { best = d; bk = kind[j]; } } return bk === coreK && best < EDGE; };
  else allowed = (x, y) => nearest(x, y, null) < EDGE;
  const members = [...Array(N).keys()].filter((i) => ARM === 'body' || kind[i] === coreK), mcx = circ(x1, members), mcy = circ(y1, members);
  const rc = members.reduce((t, i) => t + Math.hypot(wrap(x1[i] - mcx), wrap(y1[i] - mcy)), 0) / members.length;
  lam = 0.8 * rc / p1.meanR;
  for (let i = 0; i < N; i++) { let tries = 0; do { x2[i] = (mcx + (r2.next() - 0.5) * 4 * rc + 1) % 1; y2[i] = (mcy + (r2.next() - 0.5) * 4 * rc + 1) % 1; tries++; } while (!allowed(x2[i], y2[i]) && tries < 10000); }
}
express(lam, x2, y2, kind, allowed, wrapWorld);
const p2 = plan(x2, y2, kind, wrapWorld), sim = spear(p1.radii, p2.radii);
const res = { module: MOD.name, arm: ARM, start: START, lambda: lam, level1: p1, level2: p2, selfSimilarity: sim, seconds: [(t1 - t0) / 1000, (Date.now() - t1) / 1000] };
fs.writeFileSync(path.join(POS_DIR, `${TAG}.json`), JSON.stringify({ lambda: lam, wrap: wrapWorld, l1: Array.from({ length: N }, (_, i) => [+x1[i].toFixed(4), +y1[i].toFixed(4), kind[i]]), l2: Array.from({ length: N }, (_, i) => [+x2[i].toFixed(5), +y2[i].toFixed(5), kind[i]]) }));
say(`C365 · ${MOD.name} · ${ARM} · start ${START} · λ ${lam.toFixed(3)} · level 1 radii ${p1.radii.map((q) => q.toFixed(3)).join(' ')} cap ${p1.cap} · level 2 radii ${p2.radii.map((q) => (q / lam).toFixed(3)).join(' ')} (÷ λ) cap ${p2.cap} · self-similarity ${sim.toFixed(2)} · ${res.seconds.map((q) => q.toFixed(0)).join(' + ')} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}.json`), JSON.stringify(res, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}.txt`), out.join('\n') + '\n');

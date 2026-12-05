// C454 · Force grain against fiber grain. Built on C448's sim (packed disc of 400 cells, one class as two identical kinds; fibers laid out at once).
// New here: genes may carry `forceGrain` (read by the engine, C454 addition); measurements of each piece's long axis. node sim.js <arm> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, K = gene.kinds, rng = makeRandom(44400101 + seed * 1000);
let kind = null, t = 0; const frames = [], speed = [];
const init = (x, y, k) => {
  const pts = []; const s = 0.037; for (let r = -15; r <= 15; r++) for (let c = -45; c <= 45; c++) { const px = (c + (r % 2) * 0.5) * s, py = r * s * 0.866; pts.push([px, py]); }
  const P = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  const xs = P.map((p) => p[0]), lo = Math.min(...xs), hi = Math.max(...xs);
  for (let i = 0; i < N; i++) { x[i] = P[i][0]; y[i] = P[i][1]; k[i] = (P[i][0] - lo) / (hi - lo + 1e-9) < 0.5 ? 0 : 1; }
  kind = Uint8Array.from(k); };
let prev = null;
const external = (x, y, fx, fy, u, fibers) => {
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)]), t === 0 ? [...fibers.keys()] : null]);
  if (t % 100 === 0) { if (prev) { let m = 0; for (let i = 0; i < N; i++) m += Math.hypot(x[i] - prev[0][i], y[i] - prev[1][i]); speed.push(+(m / N).toFixed(4)); } prev = [Float64Array.from(x), Float64Array.from(y)]; }
  t++;
};
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const X = out.x, Y = out.y;
// shape of a set of cells: spread along x over spread along y, long-axis angle (degrees, 0 = horizontal, 0 to 180), elongation (long spread / short spread)
const shape = (ids) => { let mx = 0, my = 0; for (const i of ids) { mx += X[i]; my += Y[i]; } mx /= ids.length; my /= ids.length; let sxx = 0, syy = 0, sxy = 0; for (const i of ids) { const a = X[i] - mx, b = Y[i] - my; sxx += a * a; syy += b * b; sxy += a * b; } sxx /= ids.length; syy /= ids.length; sxy /= ids.length;
  const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr - l1; let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy) * 180 / Math.PI; if (ang < 0) ang += 180;
  return { n: ids.length, wOverH: +Math.sqrt(sxx / syy).toFixed(2), angle: Math.round(ang), elong: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), size: +Math.sqrt(tr).toFixed(3) }; };
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 0.06) { nb[i].push(j); nb[j].push(i); }
const seen = new Uint8Array(N), pieces = []; for (let i = 0; i < N; i++) { if (seen[i]) continue; const ids = []; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); ids.push(a); for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (ids.length >= 10) pieces.push(shape(ids)); }
pieces.sort((a, b) => b.n - a.n);
const res = { arm: ARM, seed, kind: Array.from(kind), fibers: out.bonds.size, whole: shape([...Array(N).keys()]), pieces, speedLate: speed.slice(-5) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · fibers ${res.fibers} · whole: w/h ${res.whole.wOverH}, long axis ${res.whole.angle} deg, elongation ${res.whole.elong}, size ${res.whole.size} · pieces ${pieces.length}: ${pieces.map((p) => `${p.n} cells ${p.angle} deg x${p.elong}`).join('; ')} · movement last 500: ${res.speedLate.join(' ')}`);

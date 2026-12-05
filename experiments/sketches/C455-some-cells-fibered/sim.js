// C455 · Only some cells fibered. Built on C454's sim (packed disc of 400 cells). Kind 0 is fibered, kind 1 free; forces identical for every pair.
// gene.fibered = { share, placement: 'scattered' (at random) | 'bunched' (the leftmost share of the disc) }. node sim.js <arm> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], seed = Number(process.argv[3]);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`)));
const N = gene.count, rng = makeRandom(44400101 + seed * 1000), krng = makeRandom(45500301 + seed * 1000);
let kind = null, t = 0; const frames = [], speed = [];
const init = (x, y, k) => {
  const pts = []; const s = 0.037; for (let r = -15; r <= 15; r++) for (let c = -45; c <= 45; c++) { const px = (c + (r % 2) * 0.5) * s, py = r * s * 0.866; pts.push([px, py]); }
  const P = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  for (let i = 0; i < N; i++) { x[i] = P[i][0]; y[i] = P[i][1]; }
  const nF = Math.round(gene.fibered.share * N), order = gene.fibered.placement === 'bunched' ? [...Array(N).keys()].sort((a, b) => x[a] - x[b]) : krng.shuffle([...Array(N).keys()]);
  for (let i = 0; i < N; i++) k[i] = 1; for (let q = 0; q < nF; q++) k[order[q]] = 0;
  kind = Uint8Array.from(k); };
let prev = null;
const external = (x, y, fx, fy, u, fibers) => {
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)]), t === 0 ? [...fibers.keys()] : null]);
  if (t % 100 === 0) { if (prev) { let m = 0; for (let i = 0; i < N; i++) m += Math.hypot(x[i] - prev[0][i], y[i] - prev[1][i]); speed.push(+(m / N).toFixed(4)); } prev = [Float64Array.from(x), Float64Array.from(y)]; }
  t++;
};
const out = express(gene, { kind: 'disc', radius: 2.0 }, rng, { external, noSettle: true, init });
const X = out.x, Y = out.y, FIB = [...Array(N).keys()].filter((i) => kind[i] === 0), FREE = [...Array(N).keys()].filter((i) => kind[i] === 1);
const shape = (ids) => { let mx = 0, my = 0; for (const i of ids) { mx += X[i]; my += Y[i]; } mx /= ids.length; my /= ids.length; let sxx = 0, syy = 0, sxy = 0; for (const i of ids) { const a = X[i] - mx, b = Y[i] - my; sxx += a * a; syy += b * b; sxy += a * b; } sxx /= ids.length; syy /= ids.length; sxy /= ids.length;
  const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr - l1; let ang = 0.5 * Math.atan2(2 * sxy, sxx - syy) * 180 / Math.PI; if (ang < 0) ang += 180;
  return { n: ids.length, wOverH: +Math.sqrt(sxx / syy).toFixed(2), angle: Math.round(ang), elong: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), size: +Math.sqrt(tr).toFixed(3) }; };
const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < 0.06) { nb[i].push(j); nb[j].push(i); }
const groups = (adj, ids) => { const seen = new Uint8Array(N), gs = []; for (const i of ids) { if (seen[i]) continue; const g = []; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); g.push(a); for (const b of adj[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } gs.push(g); } return gs.sort((a, b) => b.length - a.length); };
const pieces = groups(nb, [...Array(N).keys()]).filter((g) => g.length >= 10).map((g) => ({ ...shape(g), fibered: g.filter((i) => kind[i] === 0).length }));
// the fibered network: groups of fibered cells joined by fibers
const fadj = Array.from({ length: N }, () => []); for (const key of out.bonds.keys()) { const i = Math.floor(key / N), j = key - i * N; fadj[i].push(j); fadj[j].push(i); }
const fg = FIB.length ? groups(fadj, FIB) : [];
const cx = X.reduce((a, b) => a + b, 0) / N, cy = Y.reduce((a, b) => a + b, 0) / N, rad = (ids) => ids.reduce((s, i) => s + Math.hypot(X[i] - cx, Y[i] - cy), 0) / ids.length;
const ownShare = (ids, k) => { let s = 0, n = 0; for (const i of ids) if (nb[i].length) { s += nb[i].filter((j) => kind[j] === k).length / nb[i].length; n++; } return n ? s / n : null; };
const edge = [...Array(N).keys()].filter((i) => nb[i].length < 4);
const res = { arm: ARM, seed, kind: Array.from(kind), fibered: FIB.length, fibers: out.bonds.size, fibersPerFibered: FIB.length ? +(2 * out.bonds.size / FIB.length).toFixed(2) : 0,
  whole: shape([...Array(N).keys()]), pieces, networkLargest: fg.length ? +(fg[0].length / FIB.length).toFixed(2) : null, networkGroups: fg.filter((g) => g.length >= 5).length,
  freeOverFiberedRadius: FIB.length && FREE.length ? +(rad(FREE) / rad(FIB)).toFixed(2) : null,
  fiberedOwn: FIB.length && FREE.length ? +ownShare(FIB, 0).toFixed(2) : null, freeOwn: FIB.length && FREE.length ? +ownShare(FREE, 1).toFixed(2) : null,
  edgeFreeShare: edge.length ? +(edge.filter((i) => kind[i] === 1).length / edge.length).toFixed(2) : null, freeShare: +(FREE.length / N).toFixed(2), speedLate: speed.slice(-5) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${seed}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${seed}.json`), JSON.stringify(frames));
console.log(`${ARM} s${seed} · fibered ${res.fibered} (fibers ${res.fibers}, ${res.fibersPerFibered} each) · whole w/h ${res.whole.wOverH} size ${res.whole.size} · pieces ${pieces.length} [${pieces.map((p) => `${p.n}/${p.fibered}f`).join(' ')}] · network largest ${res.networkLargest} groups ${res.networkGroups} · free radius/fibered ${res.freeOverFiberedRadius} · own-kind fibered ${res.fiberedOwn} free ${res.freeOwn} (mixed: ${1 - res.freeShare} / ${res.freeShare}) · edge free ${res.edgeFreeShare} · movement ${res.speedLate.join(' ')}`);

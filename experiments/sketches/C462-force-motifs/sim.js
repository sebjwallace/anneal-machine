// C462 · Force motifs (START=random for Part 2: random scattered start, nodes at random in the same share): the particle world only (no fibers). 300 cells in a packed disc (small random jitter), two kinds: matrix (0) and nodes (1) on a regular sub-lattice
// (gene.nodes.every: every k-th cell in both lattice directions; gene.nodes.rows: every k-th row). 3,000 steps to settle; then the body is stretched once (x 1.3 across, / 1.3 along y,
// about its centre) and left 2,000 steps to see whether it springs back, keeps the shape or flows. node sim.js <arm> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, `genes/${ARM}.json`))), N = gene.count, STRETCH_AT = 3000, ST = 1.3;
const jr = makeRandom(46200001 + SEED * 1000);
let kind = null, t = 0; const frames = [], snaps = {};
const init = (x, y, k) => {
  if (process.env.START === 'random') { // Part 2: scattered at random in a disc at about half the packed density; nodes chosen at random in the same share as the pattern
    const Rd = 0.037 * Math.sqrt(N * 0.866 * 2 / Math.PI), share = gene.nodes.rows ? 1 / gene.nodes.rows : 1 / (gene.nodes.every * gene.nodes.every);
    for (let i = 0; i < N; i++) { const a = 2 * Math.PI * jr.next(), r = Rd * Math.sqrt(jr.next()); x[i] = r * Math.cos(a); y[i] = r * Math.sin(a); }
    const order = jr.shuffle([...Array(N).keys()]), nn = Math.round(share * N); for (let i = 0; i < N; i++) k[i] = 0; for (let q = 0; q < nn; q++) k[order[q]] = 1;
    kind = Uint8Array.from(k); return; }
  const pts = []; const s = 0.037; for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866, r, c]);
  const P = pts.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])).slice(0, N), nd = gene.nodes, md = (v, m) => ((v % m) + m) % m;
  for (let i = 0; i < N; i++) { x[i] = P[i][0] + (jr.next() - 0.5) * 0.006; y[i] = P[i][1] + (jr.next() - 0.5) * 0.006; const r = P[i][2], c = P[i][3];
    k[i] = nd.rows ? (md(r, nd.rows) === 0 ? 1 : 0) : (md(r, nd.every) === 0 && md(c, nd.every) === 0 ? 1 : 0); }
  kind = Uint8Array.from(k); };
let prev = null; const moves = [];
const external = (x, y) => {
  if (t === 2000 || t === STRETCH_AT || t === STRETCH_AT + 1) snaps[t] = [Float64Array.from(x), Float64Array.from(y)];
  if (t === STRETCH_AT) { let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } mx /= N; my /= N; for (let i = 0; i < N; i++) { x[i] = mx + (x[i] - mx) * ST; y[i] = my + (y[i] - my) / ST; } }
  if (t % 10 === 0) frames.push([t, Array.from(x, (v, i) => [Math.round(v * 1e4), Math.round(y[i] * 1e4)])]);
  if (t % 100 === 0) { if (prev) { let m = 0; for (let i = 0; i < N; i++) m += Math.hypot(x[i] - prev[0][i], y[i] - prev[1][i]); moves.push(+(m / N).toFixed(4)); } prev = [Float64Array.from(x), Float64Array.from(y)]; }
  t++; };
const out = express(gene, { kind: 'disc', radius: 2.0 }, makeRandom(46200501 + SEED * 1000), { external, noSettle: true, init });
const END = [out.x, out.y];
const shape = ([X, Y], ids = [...Array(N).keys()]) => { let mx = 0, my = 0; for (const i of ids) { mx += X[i]; my += Y[i]; } mx /= ids.length; my /= ids.length; let sxx = 0, syy = 0, sxy = 0; for (const i of ids) { const a = X[i] - mx, b = Y[i] - my; sxx += a * a; syy += b * b; sxy += a * b; } sxx /= ids.length; syy /= ids.length; sxy /= ids.length;
  const tr = sxx + syy, det = sxx * syy - sxy * sxy, l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr - l1; return { wOverH: Math.sqrt(sxx / syy), elong: Math.sqrt(l1 / Math.max(l2, 1e-12)), size: Math.sqrt(tr) }; };
const nbrs = ([X, Y], cut) => { const nb = Array.from({ length: N }, () => new Set()); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(X[j] - X[i], Y[j] - Y[i]) < cut) { nb[i].add(j); nb[j].add(i); } return nb; };
const pieces = (P) => { const nb = nbrs(P, 0.06), seen = new Uint8Array(N); let n = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let c = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); c++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } if (c >= 10) n++; } return n; };
// neighbour turnover: share of pairs closer than 0.06 at A that are further than 0.075 at B (a margin so jiggle doesn't count)
const turnover = (A, B) => { let n = 0, lost = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(A[0][j] - A[0][i], A[1][j] - A[1][i]) < 0.06) { n++; if (Math.hypot(B[0][j] - B[0][i], B[1][j] - B[1][i]) > 0.075) lost++; } return lost / n; };
const packing = (P) => { const nb = nbrs(P, 0.06); return nb.reduce((s, v) => s + v.size, 0) / N; };
const nodeStats = ([X, Y]) => { const ids = [...Array(N).keys()].filter((i) => kind[i] === 1); if (ids.length < 2) return null; const nn = ids.map((i) => Math.min(...ids.filter((j) => j !== i).map((j) => Math.hypot(X[j] - X[i], Y[j] - Y[i])))); const m = nn.reduce((a, b) => a + b, 0) / nn.length, sd = Math.sqrt(nn.reduce((a, b) => a + (b - m) ** 2, 0) / nn.length);
  const nb = nbrs([X, Y], 0.06); let own = 0, c = 0; for (const i of ids) if (nb[i].size) { own += [...nb[i]].filter((j) => kind[j] === 1).length / nb[i].size; c++; } return { nodes: ids.length, nearest: +m.toFixed(3), nearestCV: +(sd / m).toFixed(2), nodeNeighbourShare: +(own / c).toFixed(2) }; };
const B = snaps[STRETCH_AT], A1 = snaps[STRETCH_AT + 1], s0 = shape(B), s1 = shape(A1), s2 = shape(END);
const r = (v) => +v.toFixed(3);
const res = { arm: ARM, seed: SEED, kind: Array.from(kind), settled: { pieces: pieces(B), wOverH: r(s0.wOverH), elong: r(s0.elong), size: r(s0.size), packing: r(packing(B)), nodes: nodeStats(B), turnover1000: r(turnover(snaps[2000], B)), move: moves.slice(24, 29) },
  stretch: { wOverHBefore: r(s0.wOverH), wOverHJustAfter: r(s1.wOverH), wOverHEnd: r(s2.wOverH), kept: r((s2.wOverH - s0.wOverH) / (s1.wOverH - s0.wOverH)), turnoverAfter: r(turnover(B, END)), piecesEnd: pieces(END) } };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED} · settled: pieces ${res.settled.pieces}, w/h ${res.settled.wOverH}, size ${res.settled.size}, packing ${res.settled.packing}, nodes ${JSON.stringify(res.settled.nodes)}, neighbours lost in 1000 steps ${res.settled.turnover1000}, movement ${res.settled.move.join(' ')} · stretch: w/h ${res.stretch.wOverHBefore} → ${res.stretch.wOverHJustAfter} → ${res.stretch.wOverHEnd} (kept ${res.stretch.kept}), neighbours lost ${res.stretch.turnoverAfter}, pieces ${res.stretch.piecesEnd}`);

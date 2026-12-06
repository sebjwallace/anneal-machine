// C464 · Charged forces: two classes with the genome's pair forces scaled by the pair's mean charge (engine stateScaled); charge as C463 (gain, drain through touching cells, fire, rest, kick).
// node sim.js <constant|charged|faster-a|steady> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/two-classes.json'))), C = gene.charge, N = gene.count, SETTLE = 300, RUN = 8000;
gene.steps = SETTLE + RUN;
const GAIN = ARM === 'faster-a' ? [0.02, 0.01] : C.gain, FIRES = ARM !== 'steady', CHARGED = ARM !== 'constant';
const jr = makeRandom(46410001 + SEED * 1000);
const v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), fireCount = new Uint32Array(N), selfCount = new Uint32Array(N);
let kind = null, nb = [], t = 0; const frames = [], track = []; let win = { fire: [0, 0], self: [0, 0] };
const init = (x, y, k) => { const s = 0.037; let pts = []; for (let r = -20; r <= 20; r++) for (let c = -20; c <= 20; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]); pts = pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, N);
  const order = jr.shuffle([...Array(N).keys()]); for (let i = 0; i < N; i++) { x[i] = pts[i][0] + (jr.next() - 0.5) * 0.004; y[i] = pts[i][1] + (jr.next() - 0.5) * 0.004; k[i] = 0; } for (let q = 0; q < N / 2; q++) k[order[q]] = 1; kind = Uint8Array.from(k); };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } };
const measures = (x, y) => { let own = 0, c = 0; for (let i = 0; i < N; i++) if (nb[i].length) { own += nb[i].filter((j) => kind[j] === kind[i]).length / nb[i].length; c++; }
  let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += x[i]; my += y[i]; } mx /= N; my /= N; const r = [0, 0], n = [0, 0], q = [0, 0]; let s2 = 0; for (let i = 0; i < N; i++) { const d = Math.hypot(x[i] - mx, y[i] - my); r[kind[i]] += d; n[kind[i]]++; q[kind[i]] += Math.min(1, v[i]); s2 += d * d; }
  const seen = new Uint8Array(N); let pieces = 0; for (let i = 0; i < N; i++) { if (seen[i]) continue; let cc = 0; const qq = [i]; seen[i] = 1; while (qq.length) { const a = qq.pop(); cc++; for (const b of nb[a]) if (!seen[b]) { seen[b] = 1; qq.push(b); } } if (cc >= 10) pieces++; }
  return { sorted: +(own / c).toFixed(2), aOutOverB: +((r[0] / n[0]) / (r[1] / n[1])).toFixed(2), size: +Math.sqrt(s2 / N).toFixed(3), pieces, meanChargeAB: [+(q[0] / n[0]).toFixed(2), +(q[1] / n[1]).toFixed(2)] }; };
const external = (x, y, fx, fy, u) => {
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k < 0 || !CHARGED) { for (let i = 0; i < N; i++) u[i] = 1; }
  else {
    const fire = [];
    for (let i = 0; i < N; i++) { kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += GAIN[kind[i]] - C.lossPerNeighbour * nb[i].length * v[i]; if (FIRES && v[i] >= C.threshold) fire.push(i); }
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; fireCount[i]++; win.fire[kind[i]]++; if (kicked[i] > 5) { selfCount[i]++; win.self[kind[i]]++; } }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { v[j] += C.kick; kicked[j] = 0; }
    for (let i = 0; i < N; i++) u[i] = Math.max(0, Math.min(1, v[i]));
  }
  if (k >= 0 && k % 500 === 499) { track.push({ step: k + 1, ...measures(x, y), firingsAB: win.fire, selfFiringsAB: win.self }); win = { fire: [0, 0], self: [0, 0] }; }
  if (k >= 0 && k % 10 === 0) frames.push([k, Array.from(x, (vx, i) => [Math.round(vx * 1e4), Math.round(y[i] * 1e4), Math.round(u[i] * 100)])]);
  t++;
};
express(gene, { kind: 'disc', radius: 3.0 }, makeRandom(46410501 + SEED * 1000), { external, noSettle: true, init });
const res = { arm: ARM, seed: SEED, kind: Array.from(kind), track };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED}`); for (const i of [0, 3, 7, 15]) { const T = track[i]; console.log(`   to step ${T.step}: sorted ${T.sorted} · A out/B ${T.aOutOverB} · size ${T.size} · pieces ${T.pieces} · mean charge A,B ${T.meanChargeAB} · firings A,B ${T.firingsAB} · on their own A,B ${T.selfFiringsAB}`); }

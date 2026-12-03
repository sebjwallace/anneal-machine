// C324 · Orientation: particles with sites (backlog B-73). See hypothesis.md (written before this ran).
// node run.js → out.txt, results.json; final states to POS_DIR (default /tmp/c324-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const PART3 = process.env.PART === '3'; // Part 3: Part 2 plus overdamped, capped turning and an energy reading
const PART2 = process.env.PART === '2' || PART3; // Part 2: forces and turning from one energy per pair; narrow sites (p 24, peak 1); adaptive coordination
const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, R = 0.1, TURN = PART2 ? 400 : 15;
const N = 400, K = 3, MAXSTEPS = 2000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100, BOND = 0.08;
const SITES = [1, 2, 3, 4], SEEDS = [1, 2, 3, 4];
const POS_DIR = process.env.POS_DIR || (PART3 ? '/tmp/c324-pos-p3' : PART2 ? '/tmp/c324-pos-p2' : '/tmp/c324-pos');
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);
const pullShape = (d) => (d < BETA || d >= 1 ? 0 : 1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA));
// Part 2: P(r) = integral from r to R of the pull's shape (units of distance), so U_pull = −A·R·P(r) gives the pull force A·R·shape along the line. Lookup table.
const TN = 20000, PT = new Float64Array(TN + 1); { let acc = 0; for (let k = TN; k >= 0; k--) { const u = k / TN; PT[k] = acc; acc += (pullShape(u) + pullShape(Math.max(0, u - 1 / TN))) / 2 * R / TN; } } // fine table, trapezoid (Part 3 fix)
// push energy (zero at the edge of the push zone, positive inside): dU/dr = R·(u/β − 1)
const QT = new Float64Array(2001); { let acc = 0; for (let k = Math.round(BETA * 2000); k >= 0; k--) { const u = k / 2000; QT[k] = acc; acc += -R * (u / BETA - 1) * R / 2000; } }
const Qof = (r) => { const k = Math.min(2000, Math.max(0, Math.round(r / R * 2000))); return QT[k]; };
const Pof = (r) => { const t = Math.min(TN, Math.max(0, r / R * TN)), k = Math.min(TN - 1, Math.floor(t)), f = t - k; return PT[k] * (1 - f) + PT[k + 1] * f; }; // interpolated

function lobeNorm(n, p) { // so the n lobes add to about 1 on average round the circle
  let s = 0; const M = 3600;
  for (let k = 0; k < M; k++) { const a = 2 * Math.PI * k / M; for (let q = 0; q < n; q++) s += ((1 + Math.cos(a - 2 * Math.PI * q / n)) / 2) ** p; }
  return M / s;
}

function runOne(n, seed) {
  const tr = makeRandom(32400001 + seed * 1000), r = makeRandom(32450001 + seed * 1000);
  // W[kind][site][other]: the same draw order for every n (first n sites used), so arms of a seed share their first sites' values
  const W = []; for (let a = 0; a < K; a++) { W.push([]); for (let s = 0; s < 4; s++) { W[a].push([]); for (let b = 0; b < K; b++) W[a][s].push(2 * tr.next() - 1); } }
  const p = PART2 ? 24 : 2 * n, c = n > 1 ? (PART2 ? 1 : lobeNorm(n, p)) : 1, step = 2 * Math.PI / n;
  const x = new Float64Array(N), y = new Float64Array(N), vx = new Float64Array(N), vy = new Float64Array(N), phi = new Float64Array(N), om = new Float64Array(N), kind = new Uint8Array(N);
  for (let i = 0; i < N; i++) { x[i] = r.next(); y[i] = r.next(); phi[i] = 2 * Math.PI * r.next(); kind[i] = i % K; }
  // sensitivity of particle i towards kind b in direction th, and its rate of change as i turns
  function sens(i, b, th) {
    if (n === 1) return [W[kind[i]][0][b], 0];
    let g = 0, dg = 0;
    for (let s = 0; s < n; s++) { const D = th - phi[i] - s * step, h = (1 + Math.cos(D)) / 2, w = W[kind[i]][s][b];
      g += w * c * h ** p; dg += w * c * p * h ** (p - 1) * Math.sin(D) / 2; }
    return [g, dg];
  }
  const G = Math.floor(1 / R), sp = [], tu = []; let peakV = 0, peakW = 0, steps = 0, settled = false;
  const fx = new Float64Array(N), fy = new Float64Array(N), tq = new Float64Array(N), energy = [];
  while (steps < MAXSTEPS) { // bounded
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(N);
    for (let i = 0; i < N; i++) { const cc = (Math.floor(y[i] * G) % G) * G + Math.floor(x[i] * G) % G; next[i] = head[cc]; head[cc] = i; }
    fx.fill(0); fy.fill(0); tq.fill(0); let Epot = 0;
    for (let i = 0; i < N; i++) {
      const cx = Math.floor(x[i] * G) % G, cy = Math.floor(y[i] * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j <= i) continue; // each pair once, applied equally and oppositely
        const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= R) continue;
        const thij = Math.atan2(dy, dx), thji = thij + Math.PI;
        const [gi, dgi] = sens(i, kind[j], thij), [gj, dgj] = sens(j, kind[i], thji);
        const A = (gi + gj) / 2, f = profile(d / R, A) * R, ux = dx / d, uy = dy / d;
        if (PART3) Epot += FORCE * (Qof(d) - A * R * Pof(d));
        fx[i] += ux * f; fy[i] += uy * f; fx[j] -= ux * f; fy[j] -= uy * f;
        if (PART2) { // sideways part: A depends on the direction θ (dg/dθ = −dg/dφ for both), F_i = R·P·dA/dθ·∂θ/∂x_i, with ∂θ/∂x_i = (dy, −dx)/d²; F_j = −F_i
          const RP = R * Pof(d), dAdth = -(dgi + dgj) / 2, k = RP * dAdth / (d * d);
          fx[i] += k * dy; fy[i] += -k * dx; fx[j] -= k * dy; fy[j] -= -k * dx;
          tq[i] += RP * dgi / 2; tq[j] += RP * dgj / 2; // turning: −∂U/∂φ = R·P·∂A/∂φ
        } else { const w = pullShape(d / R); tq[i] += w * dgi / 2; tq[j] += w * dgj / 2; }
      }
    }
    let sv = 0, sw = 0;
    if (PART3) energy.push(Epot);
    for (let i = 0; i < N; i++) {
      if (PART3) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; om[i] = Math.max(-0.05, Math.min(0.05, 10 * tq[i] * FORCE * DT));
        x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; phi[i] += om[i]; sv += Math.hypot(vx[i], vy[i]); sw += Math.abs(om[i]); continue; }
      vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; om[i] = om[i] * FRICTION + tq[i] * TURN * DT;
      x[i] = ((x[i] + vx[i] * DT) % 1 + 1) % 1; y[i] = ((y[i] + vy[i] * DT) % 1 + 1) % 1; phi[i] += om[i] * DT;
      sv += Math.hypot(vx[i], vy[i]); sw += Math.abs(om[i]);
    }
    sv /= N; sw /= N; sp.push(sv); tu.push(sw);
    if (steps >= PEAK_FROM) { peakV = Math.max(peakV, sv); peakW = Math.max(peakW, sw); }
    steps++;
    if (steps >= MINSTEPS) {
      const av = sp.slice(-AVG).reduce((a, b) => a + b, 0) / AVG, aw = tu.slice(-AVG).reduce((a, b) => a + b, 0) / AVG;
      if (av < SETTLE * peakV && (n === 1 || aw < SETTLE * peakW)) { settled = true; break; }
    }
  }
  // readings: neighbours within BOND, clusters
  let bond = BOND;
  if (PART2) { const nn = []; for (let i = 0; i < N; i++) { let m = 1; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]))); nn.push(m); }
    nn.sort((a, b) => a - b); bond = 1.5 * nn[Math.floor(N / 2)]; }
  const nb = Array.from({ length: N }, () => []);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i])) < bond) { nb[i].push(j); nb[j].push(i); }
  const par = Int32Array.from({ length: N }, (_, i) => i), find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
  for (let i = 0; i < N; i++) for (const j of nb[i]) par[find(i)] = find(j);
  const size = new Map(); for (let i = 0; i < N; i++) { const g = find(i); size.set(g, (size.get(g) || 0) + 1); }
  const inCl = []; for (let i = 0; i < N; i++) if (size.get(find(i)) >= 4) inCl.push(i);
  const big = [...size.values()].filter((v) => v >= 4);
  const coord = inCl.length ? inCl.reduce((s, i) => s + nb[i].length, 0) / inCl.length : 0;
  const two = inCl.length ? inCl.filter((i) => nb[i].length === 2).length / inCl.length : 0, three = inCl.length ? inCl.filter((i) => nb[i].length >= 3).length / inCl.length : 0;
  const lateV = sp.slice(-AVG).reduce((a, b) => a + b, 0) / AVG;
  const res = { n, seed, steps, settled, coord, chain: two, branched: three, clusters: big.length, largest: big.length ? Math.max(...big) : 0, inClusters: inCl.length / N,
    lateOverPeak: lateV / peakV, bond, energyCurve: PART3 ? energy.filter((_, k) => k % 50 === 0) : undefined,
    energyRises: PART3 ? (() => { let worst = 0; for (let k = 300; k < energy.length; k++) { const a = energy[k - 100], b = energy[k]; worst = Math.max(worst, (b - a) / Math.abs(a || 1)); } return worst; })() : undefined, W: W.map((ka) => ka.slice(0, n).map((row) => row.map((v) => +v.toFixed(2)))) };
  const f = new Float32Array(N * 4); for (let i = 0; i < N; i++) { f[4 * i] = x[i]; f[4 * i + 1] = y[i]; f[4 * i + 2] = phi[i]; f[4 * i + 3] = kind[i]; }
  fs.writeFileSync(path.join(POS_DIR, `n${n}-s${seed}.bin`), Buffer.from(f.buffer));
  say(`sites ${n}  seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} steps  speed late/peak ${(lateV / peakV).toFixed(3)}  coordination ${coord.toFixed(2)}  chain-like ${two.toFixed(2)}  3+ ${three.toFixed(2)}  clusters ${String(big.length).padStart(3)}  largest ${String(res.largest).padStart(3)}  in clusters ${res.inClusters.toFixed(2)}  bond ${bond.toFixed(3)}${PART3 ? `  energy start ${energy[0].toFixed(3)} end ${energy[energy.length - 1].toFixed(3)} worst 100-step rise ${(100 * res.energyRises).toFixed(2)}%` : ''}`);
  return res;
}

const t0 = Date.now(), results = [];
say(`C324 · ${N} particles, ${K} kinds, sites ${SITES} (1 = isotropic) · cap ${MAXSTEPS} steps`);
for (const n of SITES) for (const s of SEEDS) results.push(runOne(n, s));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, PART3 ? 'results-part3.json' : PART2 ? 'results-part2.json' : 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, PART3 ? 'out-part3.txt' : PART2 ? 'out-part2.txt' : 'out.txt'), out.join('\n') + '\n');

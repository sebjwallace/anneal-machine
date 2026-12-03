// C375 · Do modules carry their own size? (C374's run with the cell count as a parameter; C374 header: spacing by Gierer–Meinhardt on the moving tissue; core = activator above half its maximum; middle within 2 sp of a core cell). See hypothesis.md.
// node run.js <control|w1|w3> <seed> → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1;
const CAP = Number(process.env.CAP || 800), DIVS = Math.ceil(Math.log2(CAP / 50)), START = 50, EVERY = 400, GROW_END = (DIVS + 1) * EVERY, COMMIT = GROW_END + 1400, STEPS = COMMIT + 2000, // Part 2: spacing measured and inhibition started 400 steps after the last division (Part 1 measured in the step of the last division)
  S = 5, RS = 0.035, BODY_A = 0.7435580498538912, BODY_R = 0.15, BODY_N0 = 100;
const GM = { c: 0.01, mu: 0.01, nu: 0.02, rho: 0.0001, da: 0.015, dh: 0.3, rounds: 30, reach: 1.6 }, MID = 2;
const [arm, seedArg] = process.argv.slice(2), seed = Number(seedArg || 1), W = arm === 'control' ? 0 : Number(arm.slice(1));
const rng = makeRandom(37300001 + seed * 1000 + ['control', 'w1', 'w3'].indexOf(arm) * 100 + 74 + CAP);
const h = [];
// module program: [core, middle, rim] pair strengths; reach in spacings
const M = [[1, 0.5, -0.5], [0.5, 0.6, 0.3], [-0.5, 0.3, 0.6]], MREACH = [[2.5, 2.5, 3], [2.5, 2.5, 2.5], [3, 2.5, 2.5]];
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const wrap = (d) => d - Math.round(d);
let N = START; const x = [], y = [], vx = [], vy = [], u = [], role = [];
for (let i = 0; i < N; i++) { const a = 2 * Math.PI * rng.next(), r = 0.1 * Math.sqrt(rng.next()); x.push(0.5 + r * Math.cos(a)); y.push(0.5 + r * Math.sin(a)); vx.push(0); vy.push(0); u.push(0); role.push(-1); }
const dist = (i, j) => Math.hypot(wrap(x[j] - x[i]), wrap(y[j] - y[i]));
let sp = null, centresAtCommit = null, modulesAtCommit = null;
function countModules() { const core = [...Array(N).keys()].filter((i) => role[i] === 0), lab = new Map(); let nc = 0, big = 0; for (const i of core) { if (lab.has(i)) continue; const q = [i]; lab.set(i, nc); let size = 1; while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && dist(a, b) < 1.5 * sp) { lab.set(b, nc); q.push(b); size++; } } if (size >= 3) big++; nc++; } return big; }
for (let n = 0; n < STEPS; n++) { // bounded by STEPS
  if (n > 0 && n % EVERY === 0 && N < CAP) { const n0 = N; for (let i = 0; i < n0 && N < CAP; i++) { const a = 2 * Math.PI * rng.next(); x.push((x[i] + 0.5 * RS * Math.cos(a) + 1) % 1); y.push((y[i] + 0.5 * RS * Math.sin(a) + 1) % 1); vx.push(0); vy.push(0); u.push(0); role.push(-1); N++; } }
  if (n === GROW_END) { let s = 0; for (let i = 0; i < N; i++) { let m = Infinity; for (let j = 0; j < N; j++) if (j !== i) m = Math.min(m, dist(i, j)); s += m; } sp = s / N; for (let i = 0; i < N; i++) { u[i] = 2 * (1 + (rng.next() - 0.5) * 0.02); h[i] = 2; } }
  if (n >= GROW_END && n < COMMIT) { // activator (u) and inhibitor (h) on the current neighbours; spread as relaxation towards the neighbour mean
    const nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (dist(i, j) < GM.reach * sp) { nb[i].push(j); nb[j].push(i); }
    for (let k = 0; k < GM.rounds; k++) { const ma = u.map((v, i) => (nb[i].length ? nb[i].reduce((p, j) => p + u[j], 0) / nb[i].length : v)), mh = h.map((v, i) => (nb[i].length ? nb[i].reduce((p, j) => p + h[j], 0) / nb[i].length : v));
      for (let i = 0; i < N; i++) { const da = GM.c * u[i] * u[i] / h[i] - GM.mu * u[i] + GM.rho + GM.da * (ma[i] - u[i]), dh = GM.c * u[i] * u[i] - GM.nu * h[i] + GM.dh * (mh[i] - h[i]); u[i] = Math.max(0, u[i] + da); h[i] = Math.max(1e-6, h[i] + dh); } }
  }
  if (n === COMMIT) { // roles from the strongest centre signal
    const mx = Math.max(...u), cs = [...Array(N).keys()].filter((i) => u[i] > 0.5 * mx); centresAtCommit = cs.map((i) => [x[i], y[i]]);
    for (let i = 0; i < N; i++) { if (u[i] > 0.5 * mx) { role[i] = 0; continue; } let m = Infinity; for (const j of cs) m = Math.min(m, dist(i, j)); role[i] = m < MID * sp ? 1 : 2; }
    modulesAtCommit = countModules();
  }
  const fx = new Float64Array(N), fy = new Float64Array(N), share = BODY_N0 / N, mod = W > 0 && n >= COMMIT;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = wrap(x[j] - x[i]), dy = wrap(y[j] - y[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
    let fr = (d < RS ? -S * (1 - d / RS) : 0) + share * expF(d, BODY_R, BODY_A);
    if (mod) { const a = role[i], b = role[j]; fr += W * tri(d, sp, MREACH[a][b] * sp, M[a][b]); }
    const F = fr * SCALE; fx[i] += dx / d * F; fy[i] += dy / d * F; fx[j] -= dx / d * F; fy[j] -= dy / d * F;
  }
  for (let i = 0; i < N; i++) { vx[i] = vx[i] * FRICTION + fx[i] * FORCE * DT; vy[i] = vy[i] * FRICTION + fy[i] * FORCE * DT; x[i] = (((x[i] + vx[i] * DT) % 1) + 1) % 1; y[i] = (((y[i] + vy[i] * DT) % 1) + 1) % 1; }
}
// readings
const cDist = (p, q) => Math.hypot(wrap(p[0] - q[0]), wrap(p[1] - q[1]));
const T0 = 2 * Math.PI, gx = Math.atan2(x.reduce((t, v) => t + Math.sin(T0 * v), 0), x.reduce((t, v) => t + Math.cos(T0 * v), 0)) / T0, gy = Math.atan2(y.reduce((t, v) => t + Math.sin(T0 * v), 0), y.reduce((t, v) => t + Math.cos(T0 * v), 0)) / T0;
const rad = (p) => cDist(p, [gx, gy]), Rmax = Math.max(...x.map((_, i) => rad([x[i], y[i]]))), coreInner = +(centresAtCommit.filter((p) => rad(p) < 0.5 * Rmax).length / centresAtCommit.length).toFixed(3), allInner = +(x.filter((_, i) => rad([x[i], y[i]]) < 0.5 * Rmax).length / N).toFixed(3);
const core = [...Array(N).keys()].filter((i) => role[i] === 0), lab = new Map(); let nc = 0;
for (const i of core) { if (lab.has(i)) continue; const q = [i]; lab.set(i, nc); while (q.length) { const a = q.pop(); for (const b of core) if (!lab.has(b) && dist(a, b) < 1.5 * sp) { lab.set(b, nc); q.push(b); } } nc++; }
const cent = Array.from({ length: nc }, (_, k) => { const m = core.filter((i) => lab.get(i) === k), T = 2 * Math.PI; return [Math.atan2(m.reduce((t, i) => t + Math.sin(T * x[i]), 0), m.reduce((t, i) => t + Math.cos(T * x[i]), 0)) / T, Math.atan2(m.reduce((t, i) => t + Math.sin(T * y[i]), 0), m.reduce((t, i) => t + Math.cos(T * y[i]), 0)) / T, m.length]; });
const big = cent.map((c, k) => k).filter((k) => cent[k][2] >= 3); // modules: core clusters of at least 3 cells
const home = Array.from({ length: N }, (_, i) => { let b = -1, bd = Infinity; for (const k of big) { const d = cDist([x[i], y[i]], cent[k]); if (d < bd) { bd = d; b = k; } } return [b, bd]; });
const sizes = big.map((k) => home.filter((h) => h[0] === k).length), sm = sizes.reduce((a, b) => a + b, 0) / sizes.length, sizeCV = Math.sqrt(sizes.reduce((a, b) => a + (b - sm) ** 2, 0) / sizes.length) / sm;
let ordered = 0; for (const k of big) { const md = [0, 1, 2].map((r) => { const m = [...Array(N).keys()].filter((i) => home[i][0] === k && role[i] === r); return m.length ? m.reduce((t, i) => t + home[i][1], 0) / m.length : null; }); if (md.every((v) => v !== null) && md[0] < md[1] && md[1] < md[2]) ordered++; }
let sorting = 0; for (let i = 0; i < N; i++) { const c = []; for (let j = 0; j < N; j++) if (j !== i) c.push([dist(i, j), j]); c.sort((a, b) => a[0] - b[0]); sorting += c.slice(0, 6).filter((p) => role[p[1]] === role[i]).length / 6; } sorting /= N;
const roleCounts = [0, 1, 2].map((r) => role.filter((v) => v === r).length);
const coreCells = role.filter((v) => v === 0).length;
const res = { arm, seed, W, N, cap: CAP, cellsPerModule: +(N / big.length).toFixed(1), corePerModule: +(coreCells / Math.max(1, modulesAtCommit)).toFixed(1), territory: +sm.toFixed(1), sp: +sp.toFixed(4), coreAtCommit: centresAtCommit.length, modulesAtCommit, coreInner, allInner, modules: big.length, coreClusters: nc, sizeCV: +sizeCV.toFixed(3), layered: +(ordered / big.length).toFixed(3), sorting: +sorting.toFixed(3), roleCounts,
  cells: Array.from({ length: N }, (_, i) => [+x[i].toFixed(5), +y[i].toFixed(5), role[i]]), centresAtCommit };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `N${CAP}-${arm}-s${seed}.json`), JSON.stringify(res));
console.log(`N ${CAP} ${arm} s${seed} · cells/module ${res.cellsPerModule} · core/module ${res.corePerModule} · territory ${res.territory} · sp ${res.sp} · core cells ${res.coreAtCommit} (inner half ${coreInner}, all cells ${allInner}) · modules at commit ${modulesAtCommit} · at end ${res.modules} (core clusters ${nc}) · size CV ${res.sizeCV} · layered ${res.layered} · sorting ${res.sorting} · roles ${roleCounts.join('/')}`);

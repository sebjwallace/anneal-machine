// C330 · Assemblies (backlog B-76). See hypothesis.md (written before this ran).
// Rigid shapes (sticks, triangles, squares, pentagons) with a particle of some kind at each corner; particles of different assemblies interact by C319's mutual force.
// node run.js → out.txt, results.json; final states to POS_DIR (default /tmp/c330-pos).
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const BETA = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, R = 0.1, K = 3, SIDE = 0.05, TOUCH = 0.05;
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100;
const SHAPES = [2, 3, 4, 5], COUNT = { 2: 300, 3: 200, 4: 150, 5: 120 }, SEEDS = [1, 2, 3, 4];
const POS_DIR = process.env.POS_DIR || '/tmp/c330-pos';
fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const profile = (d, a) => (d < BETA ? d / BETA - 1 : d < 1 ? a * (1 - Math.abs(2 * d - 1 - BETA) / (1 - BETA)) : 0);

// corner offsets of a regular n-gon with side SIDE (a stick: two ends SIDE apart), centred on 0
function corners(n) {
  if (n === 2) return [[-SIDE / 2, 0], [SIDE / 2, 0]];
  const rad = SIDE / (2 * Math.sin(Math.PI / n)); return Array.from({ length: n }, (_, k) => [rad * Math.cos(2 * Math.PI * k / n), rad * Math.sin(2 * Math.PI * k / n)]);
}

function runOne(world, seed) {
  const tr = makeRandom(33000001 + seed * 1000), r = makeRandom(33050001 + seed * 1000);
  const M = []; for (let a = 0; a < K; a++) M.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = 2 * tr.next() - 1; M[a][b] = v; M[b][a] = v; }
  const species = {}; for (const n of SHAPES) species[n] = Array.from({ length: n }, () => tr.below(K)); // the same species per shape for every world of a seed
  const plan = world === 'mixed' ? SHAPES.map((n) => [n, Math.round(150 / n)]) : [[world, COUNT[world]]];
  const A = []; // assemblies
  for (const [n, cnt] of plan) for (let c = 0; c < cnt; c++) A.push({ n, off: corners(n), kinds: species[n], x: r.next(), y: r.next(), th: 2 * Math.PI * r.next(), vx: 0, vy: 0, w: 0 });
  // flat particle arrays
  const NP = A.reduce((s, a) => s + a.n, 0), px = new Float64Array(NP), py = new Float64Array(NP), pk = new Uint8Array(NP), owner = new Int32Array(NP);
  { let i = 0; A.forEach((a, ai) => { for (let k = 0; k < a.n; k++) { pk[i] = a.kinds[k]; owner[i] = ai; i++; } }); }
  const place = () => { let i = 0; for (const a of A) { const c = Math.cos(a.th), s = Math.sin(a.th); for (const [ox, oy] of a.off) { px[i] = ((a.x + c * ox - s * oy) % 1 + 1) % 1; py[i] = ((a.y + s * ox + c * oy) % 1 + 1) % 1; i++; } } };
  const inertia = A.map((a) => a.off.reduce((s, [ox, oy]) => s + ox * ox + oy * oy, 0));
  const G = Math.floor(1 / R), speeds = []; let peak = 0, steps = 0, settled = false;
  const fx = new Float64Array(NP), fy = new Float64Array(NP);
  while (steps < MAXSTEPS) { // bounded
    place(); fx.fill(0); fy.fill(0);
    const head = new Int32Array(G * G).fill(-1), next = new Int32Array(NP);
    for (let i = 0; i < NP; i++) { const c = (Math.floor(py[i] * G) % G) * G + Math.floor(px[i] * G) % G; next[i] = head[c]; head[c] = i; }
    for (let i = 0; i < NP; i++) {
      const cx = Math.floor(px[i] * G) % G, cy = Math.floor(py[i] * G) % G;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) for (let j = head[((cy + oy + G) % G) * G + (cx + ox + G) % G]; j !== -1; j = next[j]) {
        if (j <= i || owner[j] === owner[i]) continue;
        const dx = wrap(px[j] - px[i]), dy = wrap(py[j] - py[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= R) continue;
        const f = profile(d / R, M[pk[i]][pk[j]]) * R, ux = dx / d * f, uy = dy / d * f;
        fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy;
      }
    }
    let i = 0, sp = 0;
    A.forEach((a, ai) => {
      let Fx = 0, Fy = 0, T = 0; const c = Math.cos(a.th), s = Math.sin(a.th);
      for (const [ox, oy] of a.off) { const rx = c * ox - s * oy, ry = s * ox + c * oy; Fx += fx[i]; Fy += fy[i]; T += rx * fy[i] - ry * fx[i]; i++; }
      a.vx = a.vx * FRICTION + Fx / a.n * FORCE * DT; a.vy = a.vy * FRICTION + Fy / a.n * FORCE * DT; a.w = a.w * FRICTION + T / inertia[ai] * FORCE * DT;
      a.x = ((a.x + a.vx * DT) % 1 + 1) % 1; a.y = ((a.y + a.vy * DT) % 1 + 1) % 1; a.th += a.w * DT;
      sp += Math.hypot(a.vx, a.vy) + Math.abs(a.w) * Math.sqrt(inertia[ai] / a.n);
    });
    sp /= A.length; speeds.push(sp); if (steps >= PEAK_FROM) peak = Math.max(peak, sp); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((x, y) => x + y, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  place();
  // readings: touching assemblies, clusters, contacts, regularity of relative angle between touching assemblies of the same shape
  const touch = A.map(() => new Set());
  for (let i = 0; i < NP; i++) for (let j = i + 1; j < NP; j++) if (owner[i] !== owner[j] && Math.hypot(wrap(px[j] - px[i]), wrap(py[j] - py[i])) < TOUCH) { touch[owner[i]].add(owner[j]); touch[owner[j]].add(owner[i]); }
  const par = Int32Array.from({ length: A.length }, (_, k) => k), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  touch.forEach((t, a) => t.forEach((b) => { par[find(a)] = find(b); }));
  const size = new Map(); for (let a = 0; a < A.length; a++) { const g = find(a); size.set(g, (size.get(g) || 0) + 1); }
  const inBig = A.filter((_, a) => size.get(find(a)) >= 3).length / A.length;
  const contacts = touch.reduce((s, t) => s + t.size, 0) / A.length;
  let c1 = 0, c2 = 0, m = 0;
  touch.forEach((t, a) => t.forEach((b) => { if (A[a].n !== A[b].n) return; const d = A[b].th - A[a].th; c1 += Math.cos(d); c2 += Math.cos(2 * d); m++; }));
  const regularity = m ? Math.max(Math.abs(c1 / m), Math.abs(c2 / m)) : 0;
  const res = { world, seed, M: M.map((row) => row.map((v) => +v.toFixed(2))), species, steps, settled, assemblies: A.length, clusters: [...size.values()].filter((v) => v >= 3).length,
    largest: Math.max(...size.values()), inClusters: inBig, contacts, regularity };
  fs.writeFileSync(path.join(POS_DIR, `${world}-s${seed}.json`), JSON.stringify(A.map((a) => [a.n, +a.x.toFixed(4), +a.y.toFixed(4), +a.th.toFixed(4), a.kinds])));
  say(`${String(world).padEnd(6)} seed ${seed}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} steps · ${A.length} assemblies · clusters ${String(res.clusters).padStart(3)}, largest ${String(res.largest).padStart(3)}, in clusters ${inBig.toFixed(2)} · contacts ${contacts.toFixed(2)} · regularity ${regularity.toFixed(2)} · species ${JSON.stringify(species[world === 'mixed' ? 2 : world])}`);
  return res;
}

const t0 = Date.now(), results = [];
const worlds = process.env.WORLDS ? process.env.WORLDS.split(',').map((w) => (w === 'mixed' ? w : Number(w))) : [2, 3, 4, 5, 'mixed'];
say(`C330 · assemblies · side ${SIDE} · ${K} kinds · cap ${MAXSTEPS} steps`);
for (const w of worlds) for (const s of SEEDS) results.push(runOne(w, s));
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
const tag = process.env.WORLDS ? '-' + process.env.WORLDS.replace(/,/g, '') : '';
fs.writeFileSync(path.join(__dirname, `results${tag}.json`), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, `out${tag}.txt`), out.join('\n') + '\n');

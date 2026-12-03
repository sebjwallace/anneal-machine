// Gene catalogue · composition try (not an experiment). Freezes a body (level 1) and expresses a gene in each of its regions with C367's soft boundary:
// frozen parents pull a child to its own region (+1 over 0.01–0.04), push it from other regions (−0.5), personal space −5 inside 0.01; the body's outer edge (0.03 from any parent) is the only wall.
// node compose.js <name> <level1: cache path or gene path> <gene for kind 0> <kind 1> <kind 2> <kind 3> [lam 0.6] [count 100]
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('./engine.js'), { describe } = require('./metrics.js'), { makeRandom } = require('./lab/random.js');
const [name, l1src, ...rest] = process.argv.slice(2), genes = rest.slice(0, 4), LAM = rest[4] || '0.6', COUNT = Number(rest[5] || 100), SCALE = 0.1;
const load = (n) => JSON.parse(fs.readFileSync(fs.existsSync(n) ? n : path.join(__dirname, 'genes', n + '.json')));
let L1; const src = JSON.parse(fs.readFileSync(l1src));
if (Array.isArray(src)) L1 = src; else { const g = { ...src, count: 400, steps: 3000 }, w = express(g, { kind: 'box', side: 1 }, makeRandom(82000001)); L1 = Array.from({ length: w.N }, (_, i) => [w.x[i], w.y[i], w.kind[i]]); }
const wrap = (d) => d - Math.round(d), G = 25, cells = Array.from({ length: G * G }, () => []);
L1.forEach((p, j) => cells[(Math.floor(p[1] * G) % G) * G + (Math.floor(p[0] * G) % G)].push(j));
const near = (x, y, rad) => { const o = [], cx = Math.floor(((x % 1) + 1) % 1 * G) % G, cy = Math.floor(((y % 1) + 1) % 1 * G) % G, s = Math.ceil(rad * G); for (let a = -s; a <= s; a++) for (let b = -s; b <= s; b++) for (const j of cells[((cy + a + G * 4) % G) * G + (cx + b + G * 4) % G]) o.push(j); return o; };
const tri = (d, lo, hi, a) => { if (d <= lo || d >= hi) return 0; const u = (d - lo) / (hi - lo); return a * (1 - Math.abs(2 * u - 1)); };
const allowed = (x, y) => near(x, y, 0.03).some((j) => Math.hypot(wrap(L1[j][0] - x), wrap(L1[j][1] - y)) < 0.03);
const SP = L1.reduce((t, p) => t + Math.min(...near(p[0], p[1], 0.04).filter((q) => L1[q] !== p).map((q) => Math.hypot(wrap(L1[q][0] - p[0]), wrap(L1[q][1] - p[1])))), 0) / L1.length; console.log('parent spacing', SP.toFixed(4));
const out = { name, level1: L1, regions: [] }, t0 = Date.now();
genes.forEach((gn, ek) => {
  if (gn === '-') return; const g = load(gn), mem = L1.filter((p) => p[2] === ek), rng = makeRandom(83000001 + ek * 1000);
  const external = (x, y, fx, fy) => { for (let i = 0; i < x.length; i++) for (const j of near(x[i], y[i], 0.04)) { const dx = wrap(L1[j][0] - x[i]), dy = wrap(L1[j][1] - y[i]), d = Math.hypot(dx, dy); if (d === 0 || d >= 0.04) continue;
    const F = ((d < 0.01 ? -5 * (1 - d / 0.01) : 0) + tri(d, 0.01, 0.04, L1[j][2] === ek ? 1 : -0.5)) * SCALE; fx[i] += dx / d * F; fy[i] += dy / d * F; } };
  const init = (x, y) => { for (let i = 0; i < x.length; i++) { const p = mem[Math.floor(rng.next() * mem.length)]; x[i] = (p[0] + (rng.next() - 0.5) * 0.01 + 1) % 1; y[i] = (p[1] + (rng.next() - 0.5) * 0.01 + 1) % 1; } };
  // lam 'auto': relative scale. The gene keeps the same area per particle it had in its own unit box (1 / its count), so it is sized to its region: area = parents × spacing² × 0.866 (hex packing)
  let lam = Number(LAM); if (LAM === 'auto') { const A = mem.length * SP * SP * 0.866; lam = Math.sqrt((A / COUNT) / (1 / (g.count || g.counts.reduce((p, q) => p + q, 0)))); }
  const w = express({ ...g, steps: 3000 }, { kind: 'box', side: 1 }, rng, { lam, count: COUNT, init, external, allowed });
  const d = describe(w, g); out.lams = out.lams || []; out.lams.push(+lam.toFixed(3)); console.log(`region ${ek} · ${gn} · lam ${lam.toFixed(3)} · ${w.settled ? 'settled' : 'not settled'} at ${w.steps} · clusters ${d.clusters} · ownShare ${d.ownShare.toFixed(2)}`);
  out.regions.push({ region: ek, gene: gn, p: Array.from({ length: w.N }, (_, i) => [+w.x[i].toFixed(4), +w.y[i].toFixed(4), w.kind[i]]) });
});
fs.mkdirSync(path.join(__dirname, 'compositions'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'compositions', name + '.json'), JSON.stringify(out)); console.log(`${Math.round((Date.now() - t0) / 1000)} s`);

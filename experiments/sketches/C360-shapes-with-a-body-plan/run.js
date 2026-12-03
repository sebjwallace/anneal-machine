// C360 · Shapes with a body plan (backlogs B-76, B-88). C340's rigid assemblies with C357's relationships (four kinds on a ladder of reach, exponential, no cut-off). See hypothesis.md.
// ARM=onekind|mixed TABLE=2|4 node run.js → out-<arm>-t<table>.txt, results-…json; states to /tmp/c360-pos.
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const K = 4, BIAS = 0.3, DT = 0.02, FRICTION = Math.pow(0.5, DT / 0.04), FORCE = 10, SCALE = 0.1, S = 5, RS = 0.035, REACH = [0.3, 0.15, 0.075, 0.04], SIDE = 0.05, KCORE = 10, TOUCH = 0.05;
const LAMBDA = Number(process.env.LAMBDA ?? 1), ARM = process.env.ARM || 'onekind', TABLE = Number(process.env.TABLE ?? 4), STARTS = [1, 2];
const MAXSTEPS = 3000, MINSTEPS = 300, AVG = 50, SETTLE = 0.02, PEAK_FROM = 100;
const PLAN = [[2, 60], [3, 40], [4, 30], [5, 24]];
const POS_DIR = '/tmp/c360-pos', TAG = (LAMBDA === 1 ? '' : `l${LAMBDA}-`) + ARM; fs.mkdirSync(POS_DIR, { recursive: true });
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const wrap = (d) => d - Math.round(d);
const R2 = REACH.map((a) => REACH.map((b) => Math.sqrt(a * b)));
const expF = (d, R, a) => { if (d <= RS) return 0; const c = (R - RS) / 2 / (R * Math.exp(-RS / R)); return a * c * Math.exp(-d / R); };
const circ = (n) => (n === 2 ? SIDE / 2 : SIDE / (2 * Math.sin(Math.PI / n)));
const corners = (n) => n === 2 ? [[-SIDE / 2, 0], [SIDE / 2, 0]] : Array.from({ length: n }, (_, k) => { const rad = circ(n); return [rad * Math.cos(2 * Math.PI * k / n), rad * Math.sin(2 * Math.PI * k / n)]; });

function runOne(start) {
  const tr = makeRandom(34100001 + TABLE * 1000), r = makeRandom(36000001 + start * 1000), sr = makeRandom(36050001 + TABLE * 1000);
  const M = []; for (let a = 0; a < K; a++) M.push(new Array(K).fill(0));
  for (let a = 0; a < K; a++) for (let b = a; b < K; b++) { const v = Math.max(-1, Math.min(1, 2 * tr.next() - 1 + BIAS)); M[a][b] = v; M[b][a] = v; }
  const species = {}; PLAN.forEach(([n], t) => { species[n] = ARM === 'onekind' ? new Array(n).fill(t) : Array.from({ length: n }, () => sr.below(K)); });
  const A = []; for (const [n, cnt] of PLAN) for (let c = 0; c < cnt; c++) A.push({ n, off: corners(n), kinds: species[n], x: r.next(), y: r.next(), th: 2 * Math.PI * r.next(), vx: 0, vy: 0, w: 0 });
  const NP = A.reduce((s, a) => s + a.n, 0), px = new Float64Array(NP), py = new Float64Array(NP), pk = new Uint8Array(NP), owner = new Int32Array(NP);
  { let i = 0; A.forEach((a, ai) => { for (let k = 0; k < a.n; k++) { pk[i] = a.kinds[k]; owner[i] = ai; i++; } }); }
  const place = () => { let i = 0; for (const a of A) { const c = Math.cos(a.th), s = Math.sin(a.th); for (const [ox, oy] of a.off) { px[i] = ((a.x + c * ox - s * oy) % 1 + 1) % 1; py[i] = ((a.y + s * ox + c * oy) % 1 + 1) % 1; i++; } } };
  const inertia = A.map((a) => a.off.reduce((s, [ox, oy]) => s + ox * ox + oy * oy, 0));
  const fx = new Float64Array(NP), fy = new Float64Array(NP), speeds = []; let peak = 0, steps = 0, settled = false;
  while (steps < MAXSTEPS) { // bounded
    place(); fx.fill(0); fy.fill(0);
    for (let i = 0; i < NP; i++) for (let j = i + 1; j < NP; j++) {
      if (owner[i] === owner[j]) continue;
      const dx = wrap(px[j] - px[i]), dy = wrap(py[j] - py[i]), d = Math.hypot(dx, dy); if (d === 0) continue;
      const f = ((d < RS ? -S * (1 - d / RS) : 0) + LAMBDA * expF(d, R2[pk[i]][pk[j]], M[pk[i]][pk[j]])) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[i] += ux; fy[i] += uy; fx[j] -= ux; fy[j] -= uy; // Part 2: smooth terms scaled by λ
    }
    const cfx = new Float64Array(A.length), cfy = new Float64Array(A.length);
    for (let ai = 0; ai < A.length; ai++) { // C340's cores
      const a = A[ai], rc = circ(a.n);
      for (let j = 0; j < NP; j++) { if (owner[j] === ai) continue; const dx = wrap(px[j] - a.x), dy = wrap(py[j] - a.y); if (Math.abs(dx) >= rc || Math.abs(dy) >= rc) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= rc) continue;
        const f = KCORE * (1 - d / rc) * SCALE, ux = dx / d * f, uy = dy / d * f; fx[j] += ux; fy[j] += uy; cfx[ai] -= ux; cfy[ai] -= uy; }
      for (let bi = ai + 1; bi < A.length; bi++) { const b = A[bi], rr = rc + circ(b.n), dx = wrap(b.x - a.x), dy = wrap(b.y - a.y); if (Math.abs(dx) >= rr || Math.abs(dy) >= rr) continue; const d = Math.hypot(dx, dy); if (d === 0 || d >= rr) continue;
        const f = KCORE * (1 - d / rr) * SCALE, ux = dx / d * f, uy = dy / d * f; cfx[bi] += ux; cfy[bi] += uy; cfx[ai] -= ux; cfy[ai] -= uy; }
    }
    let i = 0, sp = 0;
    A.forEach((a, ai) => {
      let Fx = cfx[ai], Fy = cfy[ai], T = 0; const c = Math.cos(a.th), s = Math.sin(a.th);
      for (const [ox, oy] of a.off) { const rx = c * ox - s * oy, ry = s * ox + c * oy; Fx += fx[i]; Fy += fy[i]; T += rx * fy[i] - ry * fx[i]; i++; }
      a.vx = a.vx * FRICTION + Fx / a.n * FORCE * DT; a.vy = a.vy * FRICTION + Fy / a.n * FORCE * DT; a.w = a.w * FRICTION + T / inertia[ai] * FORCE * DT;
      a.x = ((a.x + a.vx * DT) % 1 + 1) % 1; a.y = ((a.y + a.vy * DT) % 1 + 1) % 1; a.th += a.w * DT;
      sp += Math.hypot(a.vx, a.vy) + Math.abs(a.w) * Math.sqrt(inertia[ai] / a.n);
    });
    sp /= A.length; speeds.push(sp); if (steps >= PEAK_FROM) peak = Math.max(peak, sp); steps++;
    if (steps >= MINSTEPS) { const av = speeds.slice(-AVG).reduce((p, q) => p + q, 0) / AVG; if (av < SETTLE * peak) { settled = true; break; } }
  }
  place();
  // readings
  const par = Int32Array.from({ length: A.length }, (_, k) => k), find = (q) => { while (par[q] !== q) { par[q] = par[par[q]]; q = par[q]; } return q; };
  for (let i = 0; i < NP; i++) for (let j = i + 1; j < NP; j++) if (owner[i] !== owner[j] && Math.hypot(wrap(px[j] - px[i]), wrap(py[j] - py[i])) < TOUCH) par[find(owner[i])] = find(owner[j]);
  const g = new Map(); A.forEach((_, ai) => { const q = find(ai); if (!g.has(q)) g.set(q, []); g.get(q).push(ai); });
  const main = [...g.values()].sort((p, q) => q.length - p.length)[0], inMain = new Set(main);
  const T2 = 2 * Math.PI, cx = Math.atan2(main.reduce((t, ai) => t + Math.sin(T2 * A[ai].x), 0), main.reduce((t, ai) => t + Math.cos(T2 * A[ai].x), 0)) / T2, cy = Math.atan2(main.reduce((t, ai) => t + Math.sin(T2 * A[ai].y), 0), main.reduce((t, ai) => t + Math.cos(T2 * A[ai].y), 0)) / T2;
  const kr = [...Array(K).keys()].map((k) => { let s2 = 0, n2 = 0; for (let i = 0; i < NP; i++) if (pk[i] === k && inMain.has(owner[i])) { s2 += Math.hypot(wrap(px[i] - cx), wrap(py[i] - cy)); n2++; } return n2 ? s2 / n2 : null; });
  const sr2 = PLAN.map(([n]) => { const m = main.filter((ai) => A[ai].n === n); return m.length ? m.reduce((t, ai) => t + Math.hypot(wrap(A[ai].x - cx), wrap(A[ai].y - cy)), 0) / m.length : null; });
  let ov = 0; A.forEach((a, ai) => { const rr = 0.8 * circ(a.n); for (let j = 0; j < NP; j++) if (owner[j] !== ai && Math.hypot(wrap(px[j] - a.x), wrap(py[j] - a.y)) < rr) { ov++; break; } });
  const res = { start, M: M.map((row) => row.map((q) => +q.toFixed(2))), species, steps, settled, mainShare: main.length / A.length, kindRadii: kr, shapeRadii: sr2, overlap: ov / A.length };
  fs.writeFileSync(path.join(POS_DIR, `${TAG}-t${TABLE}-s${start}.json`), JSON.stringify(A.map((a) => [a.n, +a.x.toFixed(4), +a.y.toFixed(4), +a.th.toFixed(4), a.kinds])));
  say(`${TAG.padEnd(12)} table ${TABLE} start ${start}: ${settled ? 'settled' : 'CAP    '} ${String(steps).padStart(4)} · main body ${(100 * res.mainShare).toFixed(0)} % · overlap ${res.overlap.toFixed(2)} · kind radii ${kr.map((q) => q === null ? '—' : q.toFixed(3)).join(' ')} · shape radii (stick tri sq pent) ${sr2.map((q) => q === null ? '—' : q.toFixed(3)).join(' ')}`);
  return res;
}
const rank = (v) => { const idx = v.map((q, k) => [q ?? 9, k]).sort((a, b) => a[0] - b[0]); const rr = new Array(v.length); idx.forEach(([, k], p) => { rr[k] = p; }); return rr; };
const spear = (a, b) => { const ra = rank(a), rb = rank(b), n = a.length; let d2 = 0; for (let k = 0; k < n; k++) d2 += (ra[k] - rb[k]) ** 2; return 1 - 6 * d2 / (n * (n * n - 1)); };
const t0 = Date.now();
say(`C360 · ${TAG} · λ ${LAMBDA} · table ${TABLE} · ${PLAN.map(([n, c]) => `${c}×${n}`).join(', ')}`);
const rs = STARTS.map(runOne);
say(`  repeatability: kinds ${spear(rs[0].kindRadii, rs[1].kindRadii).toFixed(2)} · shapes ${spear(rs[0].shapeRadii, rs[1].shapeRadii).toFixed(2)} · species ${JSON.stringify(rs[0].species)}`);
say(`time ${((Date.now() - t0) / 1000).toFixed(0)} s`);
fs.writeFileSync(path.join(__dirname, `results-${TAG}-t${TABLE}.json`), JSON.stringify(rs, null, 1));
fs.writeFileSync(path.join(__dirname, `out-${TAG}-t${TABLE}.txt`), out.join('\n') + '\n');

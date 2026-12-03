// C310 · A pacemaker (backlog B-65). See hypothesis.md (written before this ran).
// Part A: C309's clocks and front, with a pacemaking column at the right edge. Part B: clocks only in the cascade's middle band (a trunk).
'use strict';
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { makeRandom } = require('./lab/random.js');
const { makeSheet, normal } = require('./lab/chem.js');

const S = makeSheet(64, 64), N = S.N;
const SEEDS = [1, 2, 3, 4, 5], PERIOD = 200, OMEGA = 2 * Math.PI / PERIOD, SPEED = 0.05, FNOISE = 0.05, LIMIT = 40000; // C309
const START = 3000, LEAD = 1.1; // C310, chosen beforehand
const DECAY = 1 / 256, NOISE = 0.2, GSTEP = 0.2, GSTEPS = 20000; // C306/C307 gradients
const out = [], say = (l = '') => { console.log(l); out.push(l); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const sd = (x) => { const m = mean(x); return Math.sqrt(mean(x.map((v) => (v - m) ** 2))); };
const pairs = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) pairs.push([i, j]);

function runClocks(seed, { k, noise, pace, member = () => true }) {
  const r = makeRandom(6620001 + seed * 1000), theta = new Float64Array(N), freq = new Float64Array(N), frozen = new Uint8Array(N), isPace = new Uint8Array(N), on = Uint8Array.from({ length: N }, (_, c) => (member(c) ? 1 : 0));
  for (let c = 0; c < N; c++) { freq[c] = OMEGA * (1 + noise * normal(r)); theta[c] = 2 * Math.PI * r.next(); if (pace && on[c] && S.xy(c)[0] === 63) { isPace[c] = 1; freq[c] = OMEGA * LEAD; } if (!on[c]) frozen[c] = 1; }
  const NB = Array.from({ length: N }, (_, c) => { const [x, y] = S.xy(c), l = []; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < 64 && Y < 64 && on[S.at(X, Y)]) l.push(S.at(X, Y)); } return l; });
  let t = 0, xf = -1, atStart = null;
  while (t < LIMIT && frozen.some((f) => !f)) { // bounded
    t++;
    const old = Float64Array.from(theta);
    for (let c = 0; c < N; c++) { if (frozen[c]) continue; let p = 0; if (k && !isPace[c]) for (const j of NB[c]) p += Math.sin(old[j] - old[c]); theta[c] = old[c] + freq[c] + (isPace[c] ? 0 : k * p); }
    if (t === START) atStart = Uint8Array.from(theta, (v, c) => (Math.cos(v) >= 0 ? 0 : 1));
    if (t > START) { xf += SPEED; for (let c = 0; c < N; c++) if (!frozen[c] && S.xy(c)[0] <= xf) frozen[c] = 1; }
  }
  return { ident: Uint8Array.from(theta, (v) => (Math.cos(v) >= 0 ? 0 : 1)), atStart, on };
}
function readings(id, rows = [...Array(64).keys()]) {
  const perRow = [], widths = [];
  for (const y of rows) { let n = 1, w = 1; for (let x = 1; x < 64; x++) { if (id[S.at(x, y)] !== id[S.at(x - 1, y)]) { n++; widths.push(w); w = 1; } else w++; } perRow.push(n); }
  const straightCols = (xa, xb) => { const v = []; for (let x = xa; x <= xb; x++) { let a = 0; for (const y of rows) a += id[S.at(x, y)]; v.push(Math.max(a, rows.length - a) / rows.length); } return mean(v); };
  return { stripes: mean(perRow), width: mean(widths), widthCV: sd(widths) / mean(widths), straight: straightCols(0, 63), thirds: [straightCols(0, 20), straightCols(21, 42), straightCols(43, 63)] };
}
function png(name, maps, scale = 4, gap = 6) {
  const w = maps.length * 64 * scale + (maps.length - 1) * gap, h = 64 * scale, buf = Buffer.alloc(w * h * 3, 255);
  maps.forEach((m, k) => { for (let y = 0; y < h; y++) for (let x = 0; x < 64 * scale; x++) { const col = m[S.at(Math.floor(x / scale), Math.floor(y / scale))], o = (y * w + k * (64 * scale + gap) + x) * 3; buf[o] = col[0]; buf[o + 1] = col[1]; buf[o + 2] = col[2]; } });
  const ppm = path.join(__dirname, `${name}.ppm`); fs.writeFileSync(ppm, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), buf])); execSync(`convert ${ppm} ${path.join(__dirname, `${name}.png`)}`); fs.unlinkSync(ppm);
}
const COL = [[0x25, 0x7d, 0xe0], [0xf4, 0xf4, 0xf4]];
const idMap = (id) => Array.from(id, (v) => COL[v]);

const started = Date.now();
say(`C310 · a pacemaker · C309's clocks (period ${PERIOD}, ±${100 * FNOISE}%), random start · pacemaker: the right-edge column at ${LEAD}× the mean frequency, exact, not pulled · warm-up ${START} steps, then a front left to right at ${SPEED} cells a step · 5 seeds`);
say('');
say('Part A');
const ARMS = { 'coupled, no pacemaker': { k: 0.02, noise: FNOISE, pace: false }, 'pacemaker, K 0.02': { k: 0.02, noise: FNOISE, pace: true }, 'pacemaker, K 0.05': { k: 0.05, noise: FNOISE, pace: true }, 'pacemaker, K 0.02, exact clocks': { k: 0.02, noise: 0, pace: true } };
const results = { A: {} }, picsA = [], picsStart = [];
for (const [name, arm] of Object.entries(ARMS)) {
  const runs = SEEDS.map((s) => runClocks(s, arm)), rd = runs.map((r) => readings(r.ident)), rs = runs.map((r) => readings(r.atStart));
  const agree = mean(pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += runs[i].ident[c] === runs[j].ident[c]; return n / N; }));
  say(`  ${name.padEnd(32)}: stripes per row ${mean(rd.map((x) => x.stripes)).toFixed(1)} · width ${mean(rd.map((x) => x.width)).toFixed(1)} (CV ${mean(rd.map((x) => x.widthCV)).toFixed(2)}) · straightness ${mean(rd.map((x) => x.straight)).toFixed(2)} (thirds, left → pacemaker: ${[0, 1, 2].map((i) => mean(rd.map((x) => x.thirds[i])).toFixed(2)).join(', ')}) · agreement between seeds ${(100 * agree).toFixed(1)}% · phase map straightness when the front starts ${mean(rs.map((x) => x.straight)).toFixed(2)} (thirds ${[0, 1, 2].map((i) => mean(rs.map((x) => x.thirds[i])).toFixed(2)).join(', ')})`);
  results.A[name] = { straight: mean(rd.map((x) => x.straight)), thirds: [0, 1, 2].map((i) => mean(rd.map((x) => x.thirds[i]))), agree, stripes: mean(rd.map((x) => x.stripes)), width: mean(rd.map((x) => x.width)), atStart: mean(rs.map((x) => x.straight)) };
  picsA.push(idMap(runs[0].ident)); picsStart.push(idMap(runs[0].atStart));
}
png('part-a', picsA); png('part-a-phase-at-start', picsStart);

// Part B: the trunk
const kB = results.A['pacemaker, K 0.02'].straight < 0.8 && results.A['pacemaker, K 0.05'].straight >= 0.8 ? 0.05 : 0.02; // the rule set beforehand
function field(src, decay) { const m = new Float64Array(N), lap = new Float64Array(N); for (let s = 0; s < GSTEPS; s++) { S.laplacian(m, lap); for (let c = 0; c < N; c++) m[c] = src[c] ? 1 : m[c] + GSTEP * (lap[c] - decay[c] * m[c]); } return m; } // fixed steps
const srcOf = (p) => Uint8Array.from({ length: N }, (_, c) => (p(...S.xy(c)) ? 1 : 0)), flat = new Float64Array(N).fill(DECAY);
const Ac = field(srcOf((x) => x === 0), flat), Bc = field(srcOf((x, y) => y === 0), flat), thrA = [Ac[S.at(21, 32)], Ac[S.at(43, 32)]], thrB = [Bc[S.at(32, 21)], Bc[S.at(32, 43)]];
const band = (v, t) => (v > t[0] ? 0 : v > t[1] ? 1 : 2);
const PAL = [[0x25, 0x7d, 0xe0], [0xf4, 0x72, 0x30], [0x00, 0xb8, 0x94], [0xf2, 0xa6, 0x00], [0xee, 0x7f, 0xac], [0x00, 0x8a, 0x17], [0x8a, 0x5c, 0xd6], [0x99, 0x99, 0x99], [0x3c, 0x3c, 0x3c]];
const tint = (col, k) => col.map((x) => Math.round(255 - (255 - x) * k));
say('');
say(`Part B · clocks only in the trunk (band 1 of B), pacemaker at the trunk's right edge, K ${kB} (by the rule set beforehand), clocks ±${100 * FNOISE}%`);
const bodies = SEEDS.map((seed) => {
  const r = makeRandom(6510001 + seed * 1000), dA = new Float64Array(N), dB = new Float64Array(N);
  for (let c = 0; c < N; c++) { dA[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); dB[c] = DECAY * Math.max(0.2, 1 + NOISE * normal(r)); } // C307's draws
  const A = field(srcOf((x) => x === 0), dA), B = field(srcOf((x, y) => y === 0), dB), id9 = Int32Array.from({ length: N }, (_, c) => band(A[c], thrA) * 3 + band(B[c], thrB));
  const trunk = (c) => band(B[c], thrB) === 1, clk = runClocks(seed, { k: kB, noise: FNOISE, pace: true, member: trunk });
  return { id9, trunk: Uint8Array.from({ length: N }, (_, c) => (trunk(c) ? 1 : 0)), seg: clk.ident, ident: Int32Array.from({ length: N }, (_, c) => (trunk(c) ? 10 + id9[c] * 2 + clk.ident[c] : id9[c])) };
});
const agreeB = mean(pairs.map(([i, j]) => { let n = 0; for (let c = 0; c < N; c++) n += bodies[i].ident[c] === bodies[j].ident[c]; return n / N; }));
const trunkRows = [...Array(64).keys()].filter((y) => SEEDS.every((_, i) => bodies[i].trunk[S.at(32, y)]));
const rdB = bodies.map((b) => readings(b.seg, trunkRows));
const agreeTrunk = mean(pairs.map(([i, j]) => { let n = 0, m = 0; for (let c = 0; c < N; c++) if (bodies[i].trunk[c] && bodies[j].trunk[c]) { m++; n += bodies[i].seg[c] === bodies[j].seg[c]; } return n / m; }));
say(`  identities (regions, and stripe halves in the trunk) agree between seeds ${(100 * agreeB).toFixed(1)}% · in the trunk, stripe halves agree ${(100 * agreeTrunk).toFixed(1)}% · trunk stripes per row ${mean(rdB.map((x) => x.stripes)).toFixed(1)}, width ${mean(rdB.map((x) => x.width)).toFixed(1)}, straightness ${mean(rdB.map((x) => x.straight)).toFixed(2)} (thirds ${[0, 1, 2].map((i) => mean(rdB.map((x) => x.thirds[i])).toFixed(2)).join(', ')})`);
results.B = { k: kB, agree: agreeB, agreeTrunk, trunk: { stripes: mean(rdB.map((x) => x.stripes)), straight: mean(rdB.map((x) => x.straight)) } };
const bodyMap = (b) => Array.from(b.id9, (k, c) => (b.trunk[c] ? (b.seg[c] ? tint(PAL[k], 0.35) : tint(PAL[k], 1)) : tint(PAL[k], 0.6)));
png('body-plan', bodies.map(bodyMap));
say('');
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));

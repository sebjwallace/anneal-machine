// C273 · Kinds and sorting. See hypothesis.md.
// node run.js   (then node make-viewer.js)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');

const SIDE = 64, N = SIDE * SIDE, RATE = 0.1, K = 0.35, NUDGE = 0.01, STEPS = 400, SETTLE_WINDOW = 50;
const REACHES = [1, 2, 3], STEEPNESS = [2, 4, 8], SHEETS = 3, START = { reach: 2, h: 8 };
const SWEEPS = 2000, CHECKS = [0, 100, 500, 2000], TEMP = 0.3, LINKS = 8, LINK_REACH = 4, FRAME_EVERY = 20;
const ARMS = [
  { name: 'none', AA: 1, BB: 1, AB: 1 },
  { name: 'weak', AA: 1, BB: 1, AB: 0.8 },
  { name: 'medium', AA: 1, BB: 1, AB: 0.5 },
  { name: 'strong', AA: 1, BB: 1, AB: 0 },
  { name: 'A stickier', AA: 1.5, BB: 1, AB: 1.1 },
  { name: 'B stickier', AA: 1, BB: 1.5, AB: 1.1 },
];
const VIEW_ARMS = ['medium', 'A stickier', 'B stickier'];
const out = [], results = { stage1: [], moving: [], connections: [] }, viewer = { side: SIDE, stage1: [], moving: [], every: FRAME_EVERY };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
const cellAt = (x, y) => ((y + SIDE) % SIDE) * SIDE + ((x + SIDE) % SIDE);
const disc = (r) => Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), l = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if ((dx || dy) && dx * dx + dy * dy <= r * r) l.push(cellAt(x + dx, y + dy)); return Int32Array.from(l); });
const ring8 = Array.from({ length: N }, (_, c) => { const x = c % SIDE, y = Math.floor(c / SIDE), l = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) l.push(cellAt(x + dx, y + dy)); return Int32Array.from(l); });
const discs = Object.fromEntries([1, 2, 3, LINK_REACH].map((r) => [r, disc(r)]));

// spacing: strongest repeat in a 0/1 map (radially averaged power), and its prominence (as C270, C271)
function spacing(map) {
  const m = mean(Array.from(map)), re = new Float64Array(N), im = new Float64Array(N);
  for (let c = 0; c < N; c++) re[c] = map[c] - m;
  const cos = Array.from({ length: SIDE }, (_, k) => Math.cos(2 * Math.PI * k / SIDE)), sin = Array.from({ length: SIDE }, (_, k) => Math.sin(2 * Math.PI * k / SIDE));
  const dft = (step) => { for (let line = 0; line < SIDE; line++) { const base = step === 1 ? line * SIDE : line, rr = new Float64Array(SIDE), ii = new Float64Array(SIDE); for (let k = 0; k < SIDE; k++) { let sr = 0, si = 0; for (let n = 0; n < SIDE; n++) { const idx = base + n * step, a = (k * n) % SIDE; sr += re[idx] * cos[a] + im[idx] * sin[a]; si += im[idx] * cos[a] - re[idx] * sin[a]; } rr[k] = sr; ii[k] = si; } for (let k = 0; k < SIDE; k++) { re[base + k * step] = rr[k]; im[base + k * step] = ii[k]; } } };
  dft(1); dft(SIDE);
  const ring = new Float64Array(33), cnt = new Float64Array(33);
  for (let ky = 0; ky < SIDE; ky++) for (let kx = 0; kx < SIDE; kx++) { const fx = kx > 32 ? kx - 64 : kx, fy = ky > 32 ? ky - 64 : ky, k = Math.round(Math.hypot(fx, fy)); if (k >= 1 && k <= 32) { ring[k] += re[ky * SIDE + kx] ** 2 + im[ky * SIDE + kx] ** 2; cnt[k]++; } }
  let best = 1; const avg = []; for (let k = 1; k <= 32; k++) { avg[k] = ring[k] / cnt[k]; if (avg[k] > avg[best]) best = k; }
  const all = mean(avg.slice(1)); return { wavelength: SIDE / best, prominence: all ? avg[best] / all : 0 };
}
function clusters(kinds, kind) { // groups of cells of this kind touching (8 ways)
  const seen = new Uint8Array(N), sizes = [];
  for (let c = 0; c < N; c++) { if (kinds[c] !== kind || seen[c]) continue; let s = 0; const st = [c]; seen[c] = 1; while (st.length) { const a = st.pop(); s++; for (const b of ring8[a]) if (kinds[b] === kind && !seen[b]) { seen[b] = 1; st.push(b); } } sizes.push(s); }
  return sizes;
}
const touching = (kinds, kind) => { let n = 0, t = 0; for (let c = 0; c < N; c++) if (kinds[c] === kind) { n++; if (ring8[c].some((b) => kinds[b] !== kind)) t++; } return n ? t / n : 0; };
const packBits = (kinds) => { const b = Buffer.alloc(N / 8); for (let c = 0; c < N; c++) if (kinds[c]) b[c >> 3] |= 1 << (c & 7); return b.toString('base64'); };

// ── Stage 1 ──
function differentiate(reach, h, random) {
  const nb = discs[reach], d = new Float64Array(N);
  for (let c = 0; c < N; c++) d[c] = 0.5 + NUDGE * (2 * random.next() - 1);
  const order = Int32Array.from({ length: N }, (_, i) => i);
  let before = null;
  for (let s = 0; s < STEPS; s++) { // fixed number of steps
    if (s === STEPS - SETTLE_WINDOW) before = Uint8Array.from(d, (v) => (v > 0.5 ? 1 : 0));
    random.shuffle(order);
    for (const c of order) { let n = 0; for (const x of nb[c]) n += d[x]; n /= nb[c].length; d[c] += RATE * (1 / (1 + (n / K) ** h) - d[c]); }
  }
  const kinds = Uint8Array.from(d, (v) => (v > 0.5 ? 1 : 0)); // 1 = A
  let changed = 0; for (let c = 0; c < N; c++) if (kinds[c] !== before[c]) changed++;
  return { kinds, changed, levels: d };
}
say(`C273 · kinds and sorting · 64 × 64 wrapping sheet, no activity`);
say(`Stage 1 · becoming different kinds: signal 0.5 ± ${NUDGE}; each step (random order) a cell's signal moves ${RATE} of the way to 1/(1+(n/${K})^h), n = mean signal of neighbours within reach L; ${STEPS} steps; A = signal above 0.5; ${SHEETS} sheets`);
say(`  per row: share A · A cells with no A neighbour · spacing (prominence) · cells changing kind in the last ${SETTLE_WINDOW} steps · signal spread (lowest–highest)`);
const started = Date.now();
const startSheets = [];
for (const reach of REACHES) for (const h of STEEPNESS) {
  const rows = [];
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const { kinds, changed, levels } = differentiate(reach, h, makeRandom(4100000 + sheet * 100 + reach * 10 + h));
    const nA = kinds.reduce((a, b) => a + b, 0);
    let isolated = 0; for (let c = 0; c < N; c++) if (kinds[c] && !discs[1][c].some((x) => kinds[x])) isolated++;
    const sp = nA ? spacing(kinds) : { wavelength: 0, prominence: 0 };
    rows.push({ shareA: nA / N, isolated: nA ? isolated / nA : 0, ...sp, changed, low: Math.min(...levels), high: Math.max(...levels) });
    if (reach === START.reach && h === START.h) startSheets.push(kinds);
    if (h === 8 && sheet === 0) viewer.stage1.push({ reach, map: packBits(kinds) });
  }
  results.stage1.push({ reach, h, rows });
  say(`  reach ${reach}, steepness ${h} | A ${rows.map((r) => pct(r.shareA)).join(' ')} · isolated ${rows.map((r) => pct(r.isolated)).join(' ')} · spacing ${rows.map((r) => `${r.wavelength.toFixed(1)} (${r.prominence.toFixed(1)})`).join(', ')} · changing ${rows.map((r) => r.changed).join(', ')} · signal ${rows.map((r) => `${r.low.toFixed(2)}–${r.high.toFixed(2)}`).join(', ')}`);
}

// ── Stage 2a · cells move ──
const w = (arm, a, b) => (a && b ? arm.AA : !a && !b ? arm.BB : arm.AB);
say();
say(`Stage 2a · cells move: from Stage 1's sheets at reach ${START.reach}, steepness ${START.h}; neighbouring cells swap, kept if total stickiness rises, else with probability e^(change/${TEMP}); ${SWEEPS} sweeps`);
say(`  per row, at sweeps ${CHECKS.join(', ')}: A clusters (largest as a share of A) · A touching B · B touching A`);
for (const arm of ARMS) {
  const acc = CHECKS.map(() => ({ clusters: 0, largest: 0, aEdge: 0, bEdge: 0 }));
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const kinds = Uint8Array.from(startSheets[sheet]), random = makeRandom(4200000 + sheet * 10 + ARMS.indexOf(arm));
    const record = sheet === 0 && VIEW_ARMS.includes(arm.name), frames = [];
    const read = (k) => { const cl = clusters(kinds, 1), nA = cl.reduce((a, b) => a + b, 0); acc[k].clusters += cl.length / SHEETS; acc[k].largest += (nA ? Math.max(...cl) / nA : 0) / SHEETS; acc[k].aEdge += touching(kinds, 1) / SHEETS; acc[k].bEdge += touching(kinds, 0) / SHEETS; };
    read(0); if (record) frames.push(packBits(kinds));
    const local = (c, skip) => { let s = 0; for (const x of ring8[c]) if (x !== skip) s += w(arm, kinds[c], kinds[x]); return s; };
    for (let s = 1; s <= SWEEPS; s++) {
      for (let a = 0; a < N; a++) {
        const c = random.below(N), d = ring8[c][random.below(8)];
        if (kinds[c] === kinds[d]) continue;
        const before = local(c, d) + local(d, c);
        [kinds[c], kinds[d]] = [kinds[d], kinds[c]];
        const change = local(c, d) + local(d, c) - before;
        if (!(change >= 0 || random.next() < Math.exp(change / TEMP))) [kinds[c], kinds[d]] = [kinds[d], kinds[c]];
      }
      const k = CHECKS.indexOf(s); if (k > 0) read(k);
      if (record && s % FRAME_EVERY === 0) frames.push(packBits(kinds));
    }
    if (record) viewer.moving.push({ arm: arm.name, frames });
  }
  results.moving.push({ arm: arm.name, checks: CHECKS.map((at, k) => ({ at, ...acc[k] })) });
  say(`  ${arm.name.padEnd(10)} | ${CHECKS.map((at, k) => `${String(at).padStart(4)}: ${acc[k].clusters.toFixed(0).padStart(4)} (${pct(acc[k].largest)}) · ${pct(acc[k].aEdge)} · ${pct(acc[k].bEdge)}`).join('  |  ')}`);
}

// ── Stage 2b · cells stay, connections sort ──
say();
say(`Stage 2b · cells stay, connections sort: from the same sheets; each cell ${LINKS} connections to random cells within ${LINK_REACH}; a random connection is offered a random new partner within ${LINK_REACH}, kept by the same rule on that connection's stickiness; ${SWEEPS} sweeps`);
say(`  per row, at sweeps ${CHECKS.join(', ')}: same-kind connections (chance) · largest A network joined by A–A connections (share of A) · largest B network (share of B)`);
for (const arm of ARMS) {
  const acc = CHECKS.map(() => ({ same: 0, chance: 0, aNet: 0, bNet: 0 }));
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const kinds = startSheets[sheet], random = makeRandom(4300000 + sheet * 10 + ARMS.indexOf(arm)), nb = discs[LINK_REACH];
    const links = Array.from({ length: N }, (_, c) => random.choose([...nb[c]], LINKS));
    const pA = kinds.reduce((a, b) => a + b, 0) / N;
    const read = (k) => {
      let same = 0; for (let c = 0; c < N; c++) for (const x of links[c]) if (kinds[x] === kinds[c]) same++;
      const net = (kind) => { const parent = Int32Array.from({ length: N }, (_, i) => i), find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i]))); for (let c = 0; c < N; c++) if (kinds[c] === kind) for (const x of links[c]) if (kinds[x] === kind) parent[find(x)] = find(c); const size = new Map(); let n = 0; for (let c = 0; c < N; c++) if (kinds[c] === kind) { n++; const r = find(c); size.set(r, (size.get(r) || 0) + 1); } return n ? Math.max(...size.values()) / n : 0; };
      acc[k].same += same / (N * LINKS) / SHEETS; acc[k].chance += (pA * pA + (1 - pA) * (1 - pA)) / SHEETS; acc[k].aNet += net(1) / SHEETS; acc[k].bNet += net(0) / SHEETS;
    };
    read(0);
    for (let s = 1; s <= SWEEPS; s++) {
      for (let a = 0; a < N; a++) {
        const c = random.below(N), slot = random.below(LINKS), old = links[c][slot], cand = nb[c][random.below(nb[c].length)];
        if (links[c].includes(cand)) continue;
        const change = w(arm, kinds[c], kinds[cand]) - w(arm, kinds[c], kinds[old]);
        if (change >= 0 || random.next() < Math.exp(change / TEMP)) links[c][slot] = cand;
      }
      const k = CHECKS.indexOf(s); if (k > 0) read(k);
    }
  }
  results.connections.push({ arm: arm.name, checks: CHECKS.map((at, k) => ({ at, ...acc[k] })) });
  say(`  ${arm.name.padEnd(10)} | ${CHECKS.map((at, k) => `${String(at).padStart(4)}: ${pct(acc[k].same)} (${pct(acc[k].chance)}) · ${pct(acc[k].aNet)} · ${pct(acc[k].bNet)}`).join('  |  ')}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, 'viewer-data.json'), JSON.stringify(viewer));

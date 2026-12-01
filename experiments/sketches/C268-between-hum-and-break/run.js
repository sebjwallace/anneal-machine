// C268 · Between hum and break. See hypothesis.md.
// node run.js   (then node make-viewer.js to build viewer.html)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const R = 8, T = 0.5, TEMP = 0.25, RATE = 0.25, RECOVERY = 0.95, SWEEPS = 1200, SKIP = 200, MAX_LAG = 400;
const INHIBIT_R = 4, PATCH = 8, SHEETS = 6, ACTIVE = 40;
const BETAS = [0, 0.1, 0.2, 0.35, 0.5, 0.75, 1], VIEW = [0, 0.35, 1], VIEW_FRAMES = 300;
const out = [], results = [], viewer = { side: SIDE, frames: VIEW_FRAMES, runs: [] };
const say = (line = '') => { console.log(line); out.push(line); };
const mean = (x) => (x.length ? x.reduce((a, b) => a + b, 0) / x.length : 0);
const median = (x) => { const s = [...x].sort((a, b) => a - b); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : 0; };
const quant = (x, q) => { const s = [...x].sort((a, b) => a - b); return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0; };
const pct = (x) => `${Math.round(100 * x)}%`.padStart(4);

const neighbours = [];
for (let c = 0; c < SIDE * SIDE; c++) {
  const x = c % SIDE, y = Math.floor(c / SIDE), list = [];
  for (let dy = -INHIBIT_R; dy <= INHIBIT_R; dy++) for (let dx = -INHIBIT_R; dx <= INHIBIT_R; dx++) if ((dx || dy) && dx * dx + dy * dy <= INHIBIT_R * INHIBIT_R) list.push(((y + dy + SIDE) % SIDE) * SIDE + ((x + dx + SIDE) % SIDE));
  neighbours.push(Int32Array.from(list));
}
const centreOf = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const centreDist = (p, q) => Math.hypot(Math.min(Math.abs(p[0] - q[0]) % 64, 64 - Math.abs(p[0] - q[0]) % 64), Math.min(Math.abs(p[1] - q[1]) % 64, 64 - Math.abs(p[1] - q[1]) % 64));
function period(x) {
  const m = mean(x), d = x.map((v) => v - m), v0 = d.reduce((a, b) => a + b * b, 0);
  if (v0 === 0) return 0;
  const ac = [1]; for (let lag = 1; lag <= MAX_LAG; lag++) { let s = 0; for (let i = 0; i + lag < d.length; i++) s += d[i] * d[i + lag]; ac.push(s / v0); }
  let lag = 1; while (lag < MAX_LAG && ac[lag] > 0) lag++;
  let best = 0, at = 0; for (; lag <= MAX_LAG; lag++) if (lag >= 4 && ac[lag] > best && ac[lag] >= ac[lag - 1] && (lag === MAX_LAG || ac[lag] >= ac[lag + 1])) { best = ac[lag]; at = lag; }
  return at;
}
function corr0(a, b) { const ma = mean(a), mb = mean(b); let s = 0, sa = 0, sb = 0; for (let i = 0; i < a.length; i++) { s += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; } return sa && sb ? s / Math.sqrt(sa * sb) : 0; }

say(`C268 · between hum and break · C267 Part 2's sheet (100 memories of 48, patch 8, gates r ${R}, t ${T}, temperature ${TEMP}, tiring ${RATE}, recovery ${RECOVERY}); ${ACTIVE} memories half cued; rivalry: inhibition between non-partners within ${INHIBIT_R} at strength β; ${SHEETS} sheets; ${SWEEPS} sweeps, the first ${SKIP} not read`);
say(`per β: periods (median, middle half) · on · regions: largest, groups of 3+, alone (per sheet) · in step: sharing & close (<8) · sharing 8–16 · not sharing 8–16 · far 24+ · taking turns (close pairs at −0.3 or below) · group rhythms (lowest–highest median period among groups of 3+)`);
const started = Date.now();
for (const beta of BETAS) {
  const periods = [], ons = [], largest = [], big = [], alone = [], groupRhythms = [], pairs = [];
  for (let sheet = 0; sheet < SHEETS; sheet++) {
    const build = makeRandom(3400000 + sheet);
    const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
    const sub = buildSheet(memories, R), pick = makeRandom(3410000 + sheet);
    const chosen = pick.choose([...Array(100).keys()], ACTIVE);
    const halves = chosen.map((i) => { const m = memories[i], anchor = m[pick.below(48)]; const s = [...m].sort((p, q) => distance(p, anchor) - distance(q, anchor)); return { cue: s.slice(0, 24), free: s.slice(24) }; });
    const centres = chosen.map((i) => centreOf(memories[i])), sets = chosen.map((i) => new Set(memories[i]));
    const random = makeRandom(3420000 + sheet);
    const record = sheet === 0 && VIEW.includes(beta), frames = [];
    sub.clear(); sub.hold(halves.flatMap((h) => h.cue));
    const traces = halves.map(() => []);
    for (let s = 0; s < SWEEPS; s++) {
      sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: { rate: RATE, recovery: RECOVERY }, inhibition: beta ? { neighbours, beta } : null });
      if (s >= SKIP) halves.forEach((h, k) => traces[k].push(mean(h.free.map((c) => sub.on[c]))));
      if (record && s >= SKIP && s < SKIP + VIEW_FRAMES) { const bytes = Buffer.alloc(SIDE * SIDE / 8); for (let c = 0; c < SIDE * SIDE; c++) if (sub.on[c]) bytes[c >> 3] |= 1 << (c & 7); frames.push(bytes.toString('base64')); }
    }
    const p = traces.map(period); periods.push(...p); ons.push(...traces.map(mean));
    const parent = chosen.map((_, k) => k); const find = (k) => (parent[k] === k ? k : (parent[k] = find(parent[k])));
    for (let a = 0; a < ACTIVE; a++) for (let b = a + 1; b < ACTIVE; b++) {
      const zero = corr0(traces[a], traces[b]);
      pairs.push({ d: centreDist(centres[a], centres[b]), shares: memories[chosen[b]].some((c) => sets[a].has(c)), zero });
      if (zero >= 0.5) parent[find(a)] = find(b);
    }
    const groups = new Map(); chosen.forEach((_, k) => { const g = find(k); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(k); });
    const list = [...groups.values()].sort((a, b) => b.length - a.length);
    largest.push(list[0].length); big.push(list.filter((g) => g.length >= 3).length); alone.push(list.filter((g) => g.length === 1).length);
    groupRhythms.push(list.filter((g) => g.length >= 3).map((g) => median(g.map((k) => p[k]))));
    if (record) {
      // colour: each active memory's cells by its region (groups of 2+ get a colour index, alone −1); held cells marked apart
      const regionOf = new Map(); list.forEach((g, i) => g.forEach((k) => regionOf.set(k, g.length >= 2 ? i : -1)));
      const colour = new Array(SIDE * SIDE).fill(-2), held = new Array(SIDE * SIDE).fill(0);
      chosen.forEach((i, k) => memories[i].forEach((c) => { if (colour[c] === -2 || colour[c] === -1) colour[c] = regionOf.get(k); }));
      halves.forEach((h) => h.cue.forEach((c) => { held[c] = 1; }));
      viewer.runs.push({ beta, colour, held, frames, regions: list.filter((g) => g.length >= 2).map((g) => ({ size: g.length, rhythm: median(g.map((k) => p[k])) })), alone: list.filter((g) => g.length === 1).length });
    }
  }
  const pick = (f) => pairs.filter(f).map((q) => q.zero);
  const row = {
    beta, period: median(periods), low: quant(periods, 0.25), high: quant(periods, 0.75), on: mean(ons), largest, big, alone,
    sharingClose: mean(pick((q) => q.shares && q.d < 8)), sharingMid: mean(pick((q) => q.shares && q.d >= 8 && q.d < 16)), notSharingMid: mean(pick((q) => !q.shares && q.d >= 8 && q.d < 16)), far: mean(pick((q) => q.d >= 24)),
    turns: mean(pairs.filter((q) => q.d < 16).map((q) => (q.zero <= -0.3 ? 1 : 0))), groupRhythms,
  };
  results.push(row);
  const gr = groupRhythms.flat();
  say();
  say(`β ${beta}: periods ${row.period} (${row.low}–${row.high}) · on ${pct(row.on)} · largest ${largest.join(', ')} · groups of 3+ ${big.join(', ')} · alone ${alone.join(', ')}`);
  say(`       in step: sharing close ${row.sharingClose.toFixed(2)} · sharing 8–16 ${row.sharingMid.toFixed(2)} · not sharing 8–16 ${row.notSharingMid.toFixed(2)} · far ${row.far.toFixed(2)} · taking turns ${pct(row.turns)} · group rhythms ${gr.length ? `${Math.min(...gr)}–${Math.max(...gr)} (${groupRhythms.map((g) => g.join('/') || '–').join(' | ')})` : 'none'}`);
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, 'out.txt'), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
fs.writeFileSync(path.join(__dirname, 'viewer-data.json'), JSON.stringify(viewer));

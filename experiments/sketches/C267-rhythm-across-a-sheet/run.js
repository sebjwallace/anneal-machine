// C267 · Rhythm across a sheet. See hypothesis.md.
// PART=1 node run.js  (where the unlinked pull comes from)
// PART=2 node run.js  (many memories active at once)
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const { SIDE, distance, makeMemory, buildSheet } = require('./sheet.js');

const PART = process.env.PART === '2' ? 2 : 1;
const R = 8, T = 0.5, TEMP = 0.25, RATE = 0.25, RECOVERY = 0.95, SWEEPS = 1200, SKIP = 200, MAX_LAG = 400;
const INHIBIT_R = 4, BETA = 1, PATCH = 8;
const out = [], results = [];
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
const cellAt = (x, y) => ((Math.round(y) % SIDE + SIDE) % SIDE) * SIDE + ((Math.round(x) % SIDE + SIDE) % SIDE);
const pointDist = (cell, p) => { const x = cell % SIDE, y = Math.floor(cell / SIDE); const dx = Math.min(Math.abs(x - p[0]) % 64, 64 - Math.abs(x - p[0]) % 64), dy = Math.min(Math.abs(y - p[1]) % 64, 64 - Math.abs(y - p[1]) % 64); return Math.hypot(dx, dy); };
const centreOf = (m) => { const [x0, y0] = [m[0] % SIDE, Math.floor(m[0] / SIDE)]; const d = m.map((c) => { let dx = c % SIDE - x0, dy = Math.floor(c / SIDE) - y0; if (dx > 32) dx -= 64; if (dx < -32) dx += 64; if (dy > 32) dy -= 64; if (dy < -32) dy += 64; return [dx, dy]; }); return [x0 + mean(d.map((p) => p[0])), y0 + mean(d.map((p) => p[1]))]; };
const centreDist = (p, q) => Math.hypot(Math.min(Math.abs(p[0] - q[0]) % 64, 64 - Math.abs(p[0] - q[0]) % 64), Math.min(Math.abs(p[1] - q[1]) % 64, 64 - Math.abs(p[1] - q[1]) % 64));
function placeMemory(centre, size, random, exclude = new Set()) {
  const candidates = [];
  for (let dy = -PATCH; dy <= PATCH; dy++) for (let dx = -PATCH; dx <= PATCH; dx++) if (dx * dx + dy * dy <= PATCH * PATCH) { const c = cellAt(centre[0] + dx, centre[1] + dy); if (!exclude.has(c)) candidates.push(c); }
  return random.choose(candidates, size);
}
function period(x) {
  const m = mean(x), d = x.map((v) => v - m), v0 = d.reduce((a, b) => a + b * b, 0);
  if (v0 === 0) return 0;
  const ac = [1]; for (let lag = 1; lag <= MAX_LAG; lag++) { let s = 0; for (let i = 0; i + lag < d.length; i++) s += d[i] * d[i + lag]; ac.push(s / v0); }
  let lag = 1; while (lag < MAX_LAG && ac[lag] > 0) lag++;
  let best = 0, at = 0; for (; lag <= MAX_LAG; lag++) if (lag >= 4 && ac[lag] > best && ac[lag] >= ac[lag - 1] && (lag === MAX_LAG || ac[lag] >= ac[lag + 1])) { best = ac[lag]; at = lag; }
  return at;
}
function corrAt(a, b, lag) {
  const n = a.length - Math.abs(lag), as = lag >= 0 ? a.slice(0, n) : a.slice(-lag), bs = lag >= 0 ? b.slice(lag) : b.slice(0, n);
  const ma = mean(as), mb = mean(bs); let s = 0, sa = 0, sb = 0;
  for (let i = 0; i < n; i++) { s += (as[i] - ma) * (bs[i] - mb); sa += (as[i] - ma) ** 2; sb += (bs[i] - mb) ** 2; }
  return sa && sb ? s / Math.sqrt(sa * sb) : 0;
}
function bestMatch(a, b, pa, pb) {
  const span = Math.min(100, Math.max(4, Math.round(((pa || 60) + (pb || 60)) / 4)));
  let best = -2, lag = 0; for (let l = -span; l <= span; l++) { const c = corrAt(a, b, l); if (c > best) { best = c; lag = l; } }
  return { best, lag };
}
function run(sub, cues, frees, rivalry, random) {
  sub.clear(); sub.hold(cues.flat());
  const traces = frees.map(() => []);
  for (let s = 0; s < SWEEPS; s++) {
    sub.sweep(random, { t: T, beta: 0, temperature: TEMP, tiring: { rate: RATE, recovery: RECOVERY }, inhibition: rivalry ? { neighbours, beta: BETA } : null });
    if (s >= SKIP) frees.forEach((f, k) => traces[k].push(mean(f.map((c) => sub.on[c]))));
  }
  return traces;
}
const within = (p, q) => p > 0 && q > 0 && Math.abs(p - q) <= 0.1 * (p + q) / 2;
const started = Date.now();

if (PART === 1) {
  const TRIALS = 12;
  const KINDS = [{ name: 'alike (48, 48)', a: 48, b: 48 }, { name: 'different (48, 96)', a: 48, b: 96 }];
  const BACKGROUNDS = ['full', 'without bridges', 'only bridges', 'none'];
  say(`C267 · Part 1 · where the unlinked pull comes from · C266's near pairs (centres 10 apart, no shared cells, rivalry off), each half cued (the far half), alone and together; background: full (100 memories of 48), without bridges (those sharing cells with both A and B removed), only bridges, none; ${TRIALS} trials; ${SWEEPS} sweeps, the first ${SKIP} not read`);
  say(`per row: background memories kept (bridges) · A's period alone → together · B's · pulled within 10% (alone → together) · in step · best match (lag) · A on alone → together · B on`);
  for (const kind of KINDS) {
    say();
    say(`  ${kind.name}`);
    for (const background of BACKGROUNDS) {
      const t = [];
      for (let trial = 0; trial < TRIALS; trial++) {
        const build = makeRandom(3200000 + trial);
        const all = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
        const pr = makeRandom(3210000 + trial + 100 * KINDS.indexOf(kind));
        const ca = [pr.below(SIDE), pr.below(SIDE)], angle = 2 * Math.PI * pr.next(), cb = [ca[0] + 10 * Math.cos(angle), ca[1] + 10 * Math.sin(angle)];
        const A = placeMemory(ca, kind.a, pr), B = placeMemory(cb, kind.b, pr, new Set(A));
        const inA = new Set(A), inB = new Set(B);
        const bridge = all.map((m) => m.some((c) => inA.has(c)) && m.some((c) => inB.has(c)));
        const kept = all.filter((_, i) => (background === 'full') || (background === 'without bridges' && !bridge[i]) || (background === 'only bridges' && bridge[i]));
        const sub = buildSheet([...kept, A, B], R);
        const halves = [[A, cb], [B, ca]].map(([m, other]) => { const s = [...m].sort((p, q) => pointDist(q, other) - pointDist(p, other)), n = Math.round(m.length / 2); return { cue: s.slice(0, n), free: s.slice(n) }; });
        const random = () => makeRandom(3220000 + trial);
        const [xa] = run(sub, [halves[0].cue], [halves[0].free], false, random());
        const [xb] = run(sub, [halves[1].cue], [halves[1].free], false, random());
        const [ya, yb] = run(sub, [halves[0].cue, halves[1].cue], [halves[0].free, halves[1].free], false, random());
        const pa = period(xa), pb = period(xb), qa = period(ya), qb = period(yb), bm = bestMatch(ya, yb, qa, qb);
        t.push({ kept: kept.length, bridges: bridge.filter(Boolean).length, pa, pb, qa, qb, alone: within(pa, pb), together: within(qa, qb), zero: corrAt(ya, yb, 0), best: bm.best, lag: bm.lag, onA: mean(xa), onA2: mean(ya), onB: mean(xb), onB2: mean(yb) });
      }
      const row = { kind: kind.name, background, kept: mean(t.map((r) => r.kept)), bridges: mean(t.map((r) => r.bridges)), pa: median(t.map((r) => r.pa)), qa: median(t.map((r) => r.qa)), pb: median(t.map((r) => r.pb)), qb: median(t.map((r) => r.qb)), alone: t.filter((r) => r.alone).length, together: t.filter((r) => r.together).length, zero: mean(t.map((r) => r.zero)), best: mean(t.map((r) => r.best)), lag: median(t.map((r) => Math.abs(r.lag))), onA: mean(t.map((r) => r.onA)), onA2: mean(t.map((r) => r.onA2)), onB: mean(t.map((r) => r.onB)), onB2: mean(t.map((r) => r.onB2)), trials: t };
      results.push(row);
      say(`    ${background.padEnd(15)} | ${row.kept.toFixed(0).padStart(3)} (${row.bridges.toFixed(1)}) | A ${String(row.pa).padStart(5)} → ${String(row.qa).padStart(5)} | B ${String(row.pb).padStart(5)} → ${String(row.qb).padStart(5)} | pulled ${row.alone} → ${row.together} of ${TRIALS} | in step ${row.zero.toFixed(2).padStart(5)} | best ${row.best.toFixed(2)} (lag ${row.lag}) | A on ${pct(row.onA)} → ${pct(row.onA2)} · B on ${pct(row.onB)} → ${pct(row.onB2)}`);
    }
  }
} else {
  const SHEETS = 4, ACTIVE = 40, BINS = [[0, 8], [8, 16], [16, 24], [24, 99]];
  say(`C267 · Part 2 · many memories active at once · 100 memories of 48 (patch 8); ${ACTIVE} chosen at random, each half cued (from a random corner), run together and each alone; rivalry off and on; ${SHEETS} sheets; ${SWEEPS} sweeps, the first ${SKIP} not read`);
  for (const rivalry of [false, true]) {
    const pairs = [], groupsAll = [], alonePeriods = [], togetherPeriods = [], onAlone = [], onTogether = [];
    for (let sheet = 0; sheet < SHEETS; sheet++) {
      const build = makeRandom(3300000 + sheet);
      const memories = Array.from({ length: 100 }, () => makeMemory('local', 48, build, PATCH));
      const sub = buildSheet(memories, R), pick = makeRandom(3310000 + sheet);
      const chosen = pick.choose([...Array(100).keys()], ACTIVE);
      const halves = chosen.map((i) => { const m = memories[i], anchor = m[pick.below(48)]; const s = [...m].sort((p, q) => distance(p, anchor) - distance(q, anchor)); return { cue: s.slice(0, 24), free: s.slice(24) }; });
      const centres = chosen.map((i) => centreOf(memories[i])), sets = chosen.map((i) => new Set(memories[i]));
      const alone = halves.map((h, k) => run(sub, [h.cue], [h.free], rivalry, makeRandom(3320000 + sheet * 100 + k))[0]);
      const together = run(sub, halves.map((h) => h.cue), halves.map((h) => h.free), rivalry, makeRandom(3330000 + sheet));
      const pA = alone.map(period), pT = together.map(period);
      alonePeriods.push(...pA); togetherPeriods.push(...pT); onAlone.push(...alone.map(mean)); onTogether.push(...together.map(mean));
      const parent = chosen.map((_, k) => k); const find = (k) => (parent[k] === k ? k : (parent[k] = find(parent[k])));
      for (let a = 0; a < ACTIVE; a++) for (let b = a + 1; b < ACTIVE; b++) {
        const zero = corrAt(together[a], together[b], 0), bm = bestMatch(together[a], together[b], pT[a], pT[b]);
        const shares = memories[chosen[b]].some((c) => sets[a].has(c));
        pairs.push({ d: centreDist(centres[a], centres[b]), shares, zero, best: bm.best, lag: Math.abs(bm.lag), pulled: within(pT[a], pT[b]), pulledAlone: within(pA[a], pA[b]) });
        if (zero >= 0.5) parent[find(a)] = find(b);
      }
      const sizes = new Map(); chosen.forEach((_, k) => sizes.set(find(k), (sizes.get(find(k)) || 0) + 1));
      groupsAll.push([...sizes.values()].sort((a, b) => b - a));
    }
    const row = { rivalry, alone: { median: median(alonePeriods), low: quant(alonePeriods, 0.25), high: quant(alonePeriods, 0.75) }, together: { median: median(togetherPeriods), low: quant(togetherPeriods, 0.25), high: quant(togetherPeriods, 0.75) }, onAlone: mean(onAlone), onTogether: mean(onTogether), groups: groupsAll, bins: [] };
    say();
    say(`── rivalry ${rivalry ? 'on' : 'off'} ──`);
    say(`  periods of the ${ACTIVE}: alone ${row.alone.median} (middle half ${row.alone.low}–${row.alone.high}) → together ${row.together.median} (middle half ${row.together.low}–${row.together.high}); on ${pct(row.onAlone)} alone → ${pct(row.onTogether)} together`);
    say(`  regions (joined at in step 0.5+), group sizes per sheet: ${groupsAll.map((g) => g.filter((s) => s > 1).join(', ') || 'none').join(' | ')} (singles: ${groupsAll.map((g) => g.filter((s) => s === 1).length).join(', ')})`);
    say(`  pairs by distance between centres | sharing cells: n · in step · best · pulled (alone → together) | not sharing: n · in step · best · pulled (alone → together)`);
    for (const [lo, hi] of BINS) {
      const inBin = pairs.filter((p) => p.d >= lo && p.d < hi), s = inBin.filter((p) => p.shares), n = inBin.filter((p) => !p.shares);
      const fmt = (g) => g.length ? `${String(g.length).padStart(4)} · ${mean(g.map((p) => p.zero)).toFixed(2).padStart(5)} · ${mean(g.map((p) => p.best)).toFixed(2)} · ${pct(mean(g.map((p) => (p.pulledAlone ? 1 : 0))))} → ${pct(mean(g.map((p) => (p.pulled ? 1 : 0))))}` : '   0';
      row.bins.push({ from: lo, to: hi, sharing: s.length, sharingZero: mean(s.map((p) => p.zero)), notSharing: n.length, notSharingZero: mean(n.map((p) => p.zero)), notSharingBest: mean(n.map((p) => p.best)) });
      say(`    ${String(lo).padStart(2)}–${hi === 99 ? '  ' : String(hi).padStart(2)}${hi === 99 ? '+' : ' '} | ${fmt(s).padEnd(38)} | ${fmt(n)}`);
    }
    const matched = pairs.filter((p) => p.best >= 0.5 && p.lag > 0);
    const corr = (a, b) => { const ma = mean(a), mb = mean(b); let s = 0, sa = 0, sb = 0; a.forEach((v, i) => { s += (v - ma) * (b[i] - mb); sa += (v - ma) ** 2; sb += (b[i] - mb) ** 2; }); return sa && sb ? s / Math.sqrt(sa * sb) : 0; };
    row.travelling = { n: matched.length, corr: corr(matched.map((p) => p.d), matched.map((p) => p.lag)) };
    say(`  travelling: of ${matched.length} pairs matching best (0.5+) at some lag, correlation of lag with distance ${row.travelling.corr.toFixed(2)}`);
    results.push(row);
  }
}
say();
say(`(${Math.round((Date.now() - started) / 1000)} s)`);
fs.writeFileSync(path.join(__dirname, `out-part${PART}.txt`), out.join('\n') + '\n');
fs.writeFileSync(path.join(__dirname, `results-part${PART}.json`), JSON.stringify(results, null, 1));

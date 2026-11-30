// C226 · Waking. Standalone. See hypothesis.md.
// C222's substrate (six places, A symbols each; M stored items, each an assembly with its own cell). One item held (or
// given for one sweep): who is woken, and how far does waking spread?
// node run.js
'use strict';
const P = 6, CALL = 2, THETA = 1.5, THETA_A = 2.5, BETA = 5, T = 0.1, HELD = 40, SPREAD = 150, TRIALS = 100;
let seed = 29; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function makeNet(A, M) {
  const items = []; const keys = new Set(); while (items.length < M) { const it = Array.from({ length: P }, () => Math.floor(rnd() * A)), k = it.join(); if (!keys.has(k)) { keys.add(k); items.push(it); } }
  const members = items.map((it) => it.map((s, p) => p * A + s)), of = Array.from({ length: P * A }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  const shared = (x, y) => items[x].reduce((n, s, p) => n + (s === items[y][p]), 0);
  return { A, M, items, members, of, n: P * A, shared };
}
function run(net, id, sweeps, hold, track) {
  const { n, A, members, of, M } = net, l = new Uint8Array(n), a = new Uint8Array(M), held = new Set(members[id]); for (const i of held) l[i] = 1;
  const onFor = new Uint16Array(M), units = [...Array(n + M).keys()];
  for (let s = 0; s < sweeps; s++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < n) { if (held.has(u) && (hold || s === 0)) continue; let v = 0; for (const j of of[u]) if (a[j]) v += CALL; const p0 = Math.floor(u / A); for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== u && l[j]) v -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(v - THETA) / T)) ? 1 : 0; }
      else { const j = u - n; let v = 0; for (const i of members[j]) v += l[i]; a[j] = rnd() < 1 / (1 + Math.exp(-(v - THETA_A) / T)) ? 1 : 0; }
    }
    if (track) for (let j = 0; j < M; j++) if (a[j]) onFor[j]++;
  }
  const whole = members.map((m, j) => a[j] && m.every((i) => l[i]));
  // an assembly counts as woken if its cell was on for at least 10 sweeps in all (added after the first run, which counted every flicker; disclosed)
  const ever = new Set([...onFor.keys()].filter((j) => onFor[j] >= 10));
  return { a, ever, whole };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`;
say(`C226 · waking · six places; A symbols each; M stored items; ${TRIALS} trials per setting`);
for (const A of [6, 12, 24]) for (const M of [20, 80, 320]) {
  const net = makeNet(A, M);
  let count = 0; for (let x = 0; x < M; x++) for (let y = 0; y < M; y++) if (x !== y && net.shared(x, y) >= 3) count++; const wakingCount = count / M;
  // 1 · who is woken by a whole item held on
  const byShared = Array.from({ length: P }, () => [0, 0]);
  // 2 · how far waking spreads after a one-sweep cue
  let spread = 0, chain = 0; const ends = new Map();
  for (let t = 0; t < TRIALS; t++) {
    const id = Math.floor(rnd() * M);
    const R1 = run(net, id, HELD, true, false); for (let j = 0; j < M; j++) if (j !== id) { const k = net.shared(id, j); byShared[k][1]++; if (R1.a[j]) byShared[k][0]++; }
    const R2 = run(net, id, SPREAD, false, true); spread += R2.ever.size / TRIALS; chain += [...R2.ever].filter((j) => j !== id && net.shared(id, j) < 3).length / TRIALS;
    const onIds = [...R2.a.keys()].filter((j) => R2.a[j]); let end;
    if (R2.whole[id] && onIds.length === 1) end = 'the first item'; else if (R2.whole[id]) end = 'the first item, with others on'; else if (onIds.length === 0) end = 'nothing'; else if (onIds.some((j) => R2.whole[j])) end = 'another item'; else end = 'a mixture';
    ends.set(end, (ends.get(end) || 0) + 1);
  }
  say(`\nA ${A}, M ${M} · waking count ${wakingCount.toFixed(2)} (other items sharing 3+ places with an item, on average)`);
  say(`  1 · woken while the item is held, by places shared: ${byShared.map(([w, n], k) => (n ? `${k}: ${pct(w / n)} (of ${n})` : `${k}: –`)).join(' · ')}`);
  say(`  2 · let go: different assemblies on for 10+ sweeps ${spread.toFixed(1)} (${pct(spread / M)} of memory), of which woken by a chain ${chain.toFixed(1)} · at the end: ${[...ends].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${pct(v / TRIALS)}`).join(', ')}`);
}

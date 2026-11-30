// C222 · Sparsity. Standalone. See hypothesis.md.
// Six places, A cells per place (one per symbol), cells at one place exclude each other. M stored items, each an
// assembly with its own cell (on with 3 of its 6 members, 2.5; calls each member, 2). Sweep A (sparsity) by M (load);
// under each, run completion, spurious recall, strain on a misfit, and forming (C219's gated rule).
// node run.js
'use strict';
const P = 6, CALL = 2, THETA = 1.5, THETA_A = 2.5, BETA = 5, T = 0.1, SWEEPS = 60, SHOW = 40, TRIALS = 50, SETS = 4; // after the first run: 4 random sets of items × 50 trials (disclosed)
const AS = [3, 6, 12, 24], MS = [5, 20, 80];
let seed = 5; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const randItem = (A) => Array.from({ length: P }, () => Math.floor(rnd() * A));

function makeNet(A, items) { // items: arrays of six symbols; returns members per assembly and the index of cells to assemblies
  const cell = (p, s) => p * A + s, members = items.map((it) => it.map((s, p) => cell(p, s)));
  const of = Array.from({ length: P * A }, () => []); members.forEach((m, id) => m.forEach((i) => of[i].push(id)));
  return { A, cell, members, of, n: P * A };
}
function settle(net, held, sweeps) { // held: Map cell → 1
  const { n, members, of, A } = net, l = new Uint8Array(n), a = new Uint8Array(members.length);
  for (const i of held.keys()) l[i] = 1;
  const units = [...Array(n + members.length).keys()];
  for (let s = 0; s < sweeps; s++) {
    for (let k = units.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [units[k], units[r]] = [units[r], units[k]]; }
    for (const u of units) {
      if (u < n) { if (held.has(u)) continue; let net_ = 0; for (const id of of[u]) if (a[id]) net_ += CALL; const p0 = Math.floor(u / A); for (let k = 0; k < A; k++) { const j = p0 * A + k; if (j !== u && l[j]) net_ -= BETA; } l[u] = rnd() < 1 / (1 + Math.exp(-(net_ - THETA) / T)) ? 1 : 0; }
      else { const id = u - n; let s_ = 0; for (const i of members[id]) s_ += l[i]; a[id] = rnd() < 1 / (1 + Math.exp(-(s_ - THETA_A) / T)) ? 1 : 0; }
    }
  }
  return { l, a };
}
const whole = (net, st) => net.members.map((m, id) => st.a[id] && m.every((i) => st.l[i]));
// added after the first run (disclosed): places with two or more symbols on (blurred), and a clean recall (the item whole and nothing else on)
const blurred = (net, st) => { let b = 0; for (let p = 0; p < P; p++) { let c = 0; for (let k = 0; k < net.A; k++) c += st.l[p * net.A + k]; if (c > 1) b++; } return b; };
const clean = (net, st, id) => whole(net, st)[id] && net.members[id].every((i) => st.l[i]) && blurred(net, st) === 0;
function strainAt(net, st, held) { // per place: free cells called (at least the threshold) and refused by a cell on at their place
  const out = new Float64Array(P);
  for (let i = 0; i < net.n; i++) { if (held.has(i) || st.l[i]) continue; let on = 0; for (const id of net.of[i]) if (st.a[id]) on += CALL; if (on < THETA) continue; const p0 = Math.floor(i / net.A); let off = 0; for (let k = 0; k < net.A; k++) { const j = p0 * net.A + k; if (j !== i && st.l[j]) off += BETA; } out[p0] += Math.min(on, off); }
  return out;
}

function measures(A, M) {
  const items = []; const keys = new Set(); while (items.length < M) { const it = randItem(A), k = it.join(','); if (!keys.has(k)) { keys.add(k); items.push(it); } }
  const net = makeNet(A, items), r = { comp: [0, 0, 0, 0], spur: [0, 0], misRec: 0, misShare: 0, misTotal: 0, blurC: 0, blurM: 0 };
  for (let t = 0; t < TRIALS; t++) {
    // 1 completion: three of a stored item's symbols held
    const id = Math.floor(rnd() * M), places = [...Array(P).keys()].sort(() => rnd() - 0.5).slice(0, 3), held = new Map(places.map((p) => [net.cell(p, items[id][p]), 1]));
    const st1 = settle(net, held, SWEEPS), w = whole(net, st1); r.blurC += blurred(net, st1); r.comp[clean(net, st1, id) ? 0 : w[id] ? 3 : w.some(Boolean) ? 1 : 2]++;
    // 2 spurious: three random symbols that no stored item has all of
    let cue; do { const pl = [...Array(P).keys()].sort(() => rnd() - 0.5).slice(0, 3); cue = pl.map((p) => [p, Math.floor(rnd() * A)]); } while (items.some((it) => cue.every(([p, s]) => it[p] === s)));
    const w2 = whole(net, settle(net, new Map(cue.map(([p, s]) => [net.cell(p, s), 1])), SWEEPS)); r.spur[w2.some(Boolean) ? 0 : 1]++;
    // 3 misfit: a stored item with one place changed, all six held
    const id3 = Math.floor(rnd() * M), cp = Math.floor(rnd() * P), mis = [...items[id3]]; mis[cp] = (mis[cp] + 1 + Math.floor(rnd() * (A - 1))) % A;
    const held3 = new Map(mis.map((s, p) => [net.cell(p, s), 1])), st3 = settle(net, held3, SWEEPS), sp = strainAt(net, st3, held3), tot = sp.reduce((x, y) => x + y, 0);
    if (st3.a[id3]) r.misRec++; r.blurM += blurred(net, st3); if (tot > 0) { r.misShare += sp[cp] / tot; r.misTotal++; }
  }
  // 4 forming: each item shown once from a pool of spare cells (C219's gated rule)
  const spare = M + 20, bond = Array.from({ length: spare }, () => new Set());
  for (const it of items) {
    const fake = { A, n: P * A, cell: net.cell, members: bond.map((b) => [...b]), of: Array.from({ length: P * A }, () => []) }; fake.members.forEach((m, k) => m.forEach((i) => fake.of[i].push(k)));
    const held = new Map(it.map((s, p) => [net.cell(p, s), 1])), st = settle(fake, held, SHOW), onL = [...held.keys()];
    const on = []; for (let k = 0; k < spare; k++) if (st.a[k] && bond[k].size) on.push(k);
    const strained = (k) => [...bond[k]].some((i) => !st.l[i] && [...Array(A).keys()].some((s) => { const j = Math.floor(i / A) * A + s; return j !== i && st.l[j]; }));
    const binders = on.filter((k) => !strained(k)); for (const k of binders) for (const i of onL) bond[k].add(i);
    if (!binders.length) { const free = [...Array(spare).keys()].find((k) => !bond[k].size); if (free !== undefined) for (const i of onL) bond[free].add(i); }
  }
  const formed = bond.filter((b) => b.size), merged = formed.filter((b) => new Set([...b].map((i) => Math.floor(i / A))).size < b.size).length;
  // how much items overlap by chance: average shared places between two stored items
  let sh = 0, pairs = 0; for (let x = 0; x < M; x++) for (let y = x + 1; y < M; y++) { pairs++; for (let p = 0; p < P; p++) if (items[x][p] === items[y][p]) sh++; }
  return { r, formed: formed.length, merged, overlap: sh / pairs };
}

const say = console.log, pct = (x) => `${Math.round(100 * x)}%`.padStart(4);
say(`C222 · sparsity · six places; A symbols per place (sparsity 1 in A); M stored items; ${SETS} random sets of items × ${TRIALS} trials per measure; ${SWEEPS} sweeps per trial`);
say(`\n  A   M  | shared places | completion: clean · whole but blurred · other · none · blurred places | false recall | misfit: recognised · strain at the changed place · blurred places | forming: assemblies per item · merged`);
for (const A of AS) for (const M of MS) {
  const agg = []; for (let k = 0; k < SETS; k++) agg.push(measures(A, M));
  const r = { comp: [0, 1, 2, 3].map((i) => agg.reduce((x, g) => x + g.r.comp[i], 0)), spur: [0, 1].map((i) => agg.reduce((x, g) => x + g.r.spur[i], 0)), misRec: agg.reduce((x, g) => x + g.r.misRec, 0), misShare: agg.reduce((x, g) => x + g.r.misShare, 0), misTotal: agg.reduce((x, g) => x + g.r.misTotal, 0), blurC: agg.reduce((x, g) => x + g.r.blurC, 0), blurM: agg.reduce((x, g) => x + g.r.blurM, 0) };
  const formed = agg.reduce((x, g) => x + g.formed, 0) / SETS, merged = agg.reduce((x, g) => x + g.merged, 0) / SETS, overlap = agg.reduce((x, g) => x + g.overlap, 0) / SETS, N = TRIALS * SETS;
  say(`  ${String(A).padStart(2)}  ${String(M).padStart(2)}  |     ${overlap.toFixed(2)}      | ${pct(r.comp[0] / N)} · ${pct(r.comp[3] / N)} · ${pct(r.comp[1] / N)} · ${pct(r.comp[2] / N)} · ${(r.blurC / N).toFixed(1)}  | ${pct(r.spur[0] / N)}  | ${pct(r.misRec / N)} · ${r.misTotal ? pct(r.misShare / r.misTotal) : '  – '} (of ${r.misTotal} with strain) · ${(r.blurM / N).toFixed(1)} | ${(formed / M).toFixed(2)} · ${merged.toFixed(1)}`);
}

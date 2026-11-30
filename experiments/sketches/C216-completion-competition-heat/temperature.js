// Added after the first results (disclosed): does a held misfit's strain turn into restlessness as the temperature rises,
// and does the stuck "c | o | g" state (misfit let go) get out? β = 2. Also: which cells carry the strain in a held misfit.
'use strict';
const src = require('fs').readFileSync(require('path').join(__dirname, 'run.js'), 'utf8');
const lib = src.slice(0, src.indexOf('const CASES')).replace("const THETA = 0.5, T = 0.1,", "const THETA = 0.5; let T = 0.1; const");
const out = new Function('require', '__dirname', lib + '; return { build, run, setT: (t) => { T = t; }, N, nameOf, cellId, LETTERS };')(require, __dirname);
let seed = 5; const rnd = () => { /* mulberry32 (2026-11-30: replaced a generator that fell into a cycle of about 11 million draws, because seed × 1103515245 exceeded what JavaScript numbers hold exactly) */ seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const w = out.build(2), say = console.log;
say('temperature | completion "ca." held: energy, restless | misfit "cog" held: energy, restless, pulled | misfit let go: share still stuck in "c | o | g", or in a whole assembly');
for (const t of [0.05, 0.1, 0.2, 0.3, 0.5, 0.8]) {
  out.setT(t); const a = [0, 0], b = [0, 0, 0]; let stuck = 0, whole = 0; const R = 200;
  for (let r = 0; r < R; r++) { const m1 = out.run(w, 'ca.', true, rnd); a[0] += m1.energy / R; a[1] += m1.restless / R; const m2 = out.run(w, 'cog', true, rnd); b[0] += m2.energy / R; b[1] += m2.restless / R; b[2] += m2.pulled / R; const m3 = out.run(w, 'cog', false, rnd); if (m3.final === 'c | o | g') stuck++; if (['c | a | t', 'c | o | t', 'd | o | g'].includes(m3.final)) whole++; }
  say(`   ${String(t).padEnd(4)}     | ${a[0].toFixed(2)}, ${a[1].toFixed(2)}                                | ${b[0].toFixed(2)}, ${b[1].toFixed(2)}, ${b[2].toFixed(2)}                     | ${Math.round(100 * stuck / R)}% stuck, ${Math.round(100 * whole / R)}% whole`);
}
// where the strain sits in a held misfit: each free cell's push on and push off, at the end of one run
out.setT(0.1); const tr = []; seed = 9; out.run(w, 'cog', true, rnd, tr); const s = tr[tr.length - 1];
const parts = []; for (let i = 0; i < out.N; i++) { if ([out.cellId(0, 'c'), out.cellId(1, 'o'), out.cellId(2, 'g')].includes(i)) continue; let on = 0, off = 0; for (let j = 0; j < out.N; j++) if (s[j]) { if (w[i][j] > 0) on += w[i][j]; else off -= w[i][j]; } if (Math.min(on, off) > 0) parts.push(`"${out.nameOf(i)}" pushed on ${on}, off ${off}`); }
say(`\nheld misfit "cog", β 2: cells pulled both ways: ${parts.join(' · ')}`);

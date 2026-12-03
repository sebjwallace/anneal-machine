// C282 · the band (C281's definition, unchanged), per temperature, along p. Run: node band.js
'use strict';
const fs = require('fs'), path = require('path');
const out = [], say = (l = '') => { console.log(l); out.push(l); };
function judge(row) {
  const control = row.control.reduce((a, b) => a + b, 0) / row.control.length;
  const matters = row.mean >= 2 * control && control < 1024;
  const occupied = row.bins.map((b, k) => (b.count > 0 ? k : -1)).filter((k) => k >= 0);
  const span = occupied.length ? occupied[occupied.length - 1] - occupied[0] + 1 : 0;
  const broad = occupied.length >= 6 && span === occupied.length;
  return { matters, broad, inBand: matters && broad, control, occupied: occupied.length, gaps: span - occupied.length };
}
say('C282 · the band: the poke matters (mean ≥ 2 × control, control < 1,024) and a broad spread (6+ bins, no gap)');
for (const temp of ['0.2', '0.5']) {
  const file = path.join(__dirname, `results-${temp}.json`);
  if (!fs.existsSync(file)) { say(`temperature ${temp}: no results`); continue; }
  const rows = JSON.parse(fs.readFileSync(file, 'utf8')).map((r) => ({ p: r.p, mean: r.mean, ...judge(r) }));
  const inBand = rows.filter((r) => r.inBand).map((r) => r.p);
  say(); say(`temperature ${temp}: band width ${inBand.length} step(s) of p${inBand.length ? ` at ${inBand.join(', ')}` : ''}`);
  for (const r of rows) say(`  p ${String(r.p).padEnd(4)} ${r.inBand ? '*' : ' '} ${r.mean.toFixed(0).padStart(5)} / ${r.control.toFixed(0).padStart(4)} · ${r.occupied} bins (${r.gaps} gaps)${r.matters ? '' : ' · poke does not matter'}${r.broad ? '' : ' · not broad'}`);
}
fs.writeFileSync(path.join(__dirname, 'out-band.txt'), out.join('\n') + '\n');

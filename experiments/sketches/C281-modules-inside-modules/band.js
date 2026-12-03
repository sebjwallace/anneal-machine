// C281 · the band, as defined in hypothesis.md before any run, read from results-N/O/F.json (Part 1) or, with PART=2 or 3, results-partN-N/O/F.json. Run: node band.js ; PART=2 node band.js ; PART=3 node band.js
'use strict';
const fs = require('fs'), path = require('path');

const QUARTER = 1024, out = [], PART = process.env.PART ? `part${process.env.PART}-` : '';
const say = (line = '') => { console.log(line); out.push(line); };

// a step is in the band when the poke matters (poke mean ≥ 2 × control mean, control mean under a quarter of the sheet)
// and the sizes are broad (6+ occupied doubling bins, no empty bin between the smallest and largest occupied)
function judge(row) {
  const control = row.control.reduce((a, b) => a + b, 0) / row.control.length;
  const matters = row.mean >= 2 * control && control < QUARTER;
  const occupied = row.bins.map((b, k) => (b.count > 0 ? k : -1)).filter((k) => k >= 0);
  const span = occupied.length ? occupied[occupied.length - 1] - occupied[0] + 1 : 0;
  const broad = occupied.length >= 6 && span === occupied.length;
  return { matters, broad, inBand: matters && broad, control, occupied: occupied.length, gaps: span - occupied.length };
}

const rows = {};
say(`C281 · ${PART ? `Part ${process.env.PART} · ` : ''}the band (defined beforehand): the poke matters (poke mean ≥ 2 × control, control < 1,024) and a broad spread (6+ bins, no gap)`);
say('per arm and temperature: in band (*) · poke mean / control mean · occupied bins (gaps)');
for (const arm of ['N', 'O', 'F']) {
  const file = path.join(__dirname, `results-${PART}${arm}.json`);
  if (!fs.existsSync(file)) { say(`arm ${arm}: no results yet`); continue; }
  rows[arm] = JSON.parse(fs.readFileSync(file, 'utf8')).map((row) => ({ temp: row.temp, ...judge(row), mean: row.mean }));
  const inBand = rows[arm].filter((r) => r.inBand).map((r) => r.temp);
  say();
  say(`arm ${arm}: band width ${inBand.length} step(s)${inBand.length ? ` at ${inBand.join(', ')}` : ''}`);
  for (const r of rows[arm]) say(`  ${r.temp.toFixed(1)} ${r.inBand ? '*' : ' '} ${r.mean.toFixed(0).padStart(5)} / ${r.control.toFixed(0).padStart(5)} · ${r.occupied} bins (${r.gaps} gaps)${r.matters ? '' : ' · poke does not matter'}${r.broad ? '' : ' · not broad'}`);
}
fs.writeFileSync(path.join(__dirname, `out-${PART}band.txt`), out.join('\n') + '\n');

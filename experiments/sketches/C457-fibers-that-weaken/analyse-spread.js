// C457 · How spread out fiber strengths are at the end: share of fibers near full (> 90%), in between (10% to 90%) and near none (< 10%), from the last frame. node analyse-spread.js
const fs = require('fs');
for (const f of fs.readdirSync('out').filter((n) => n.startsWith('frames-') && n.includes('-s1') && !n.includes('never')).sort()) {
  const fr = JSON.parse(fs.readFileSync('out/' + f)), s = fr[fr.length - 1][3], n = s.length, hi = s.filter((v) => v > 90).length, lo = s.filter((v) => v < 10).length;
  console.log(f.replace('frames-', '').replace('.json', ''), `full ${(hi / n * 100).toFixed(0)}% · between ${((n - hi - lo) / n * 100).toFixed(0)}% · none ${(lo / n * 100).toFixed(0)}%`); }

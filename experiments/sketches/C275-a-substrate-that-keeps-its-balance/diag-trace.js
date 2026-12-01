// C275 · a look added after the runs (disclosed in findings.md): cells on every 10 sweeps through the recorded runs
// (viewer-data-off.json, viewer-data-0.1.json: rivalry 0.1 and 0.35, target 0.1, speed 0.01, sheet 0), to see what
// happens at weak rivalry with self-balancing on. Reads saved recordings only; changes no result. node diag-trace.js
'use strict';
const fs = require('fs'), path = require('path');
const lines = [];
for (const f of ['viewer-data-off.json', 'viewer-data-0.1.json']) {
  const v = JSON.parse(fs.readFileSync(path.join(__dirname, f), 'utf8'));
  for (const r of v.runs) {
    const counts = r.frames.map((b) => { const buf = Buffer.from(b, 'base64'); let n = 0; for (const x of buf) for (let k = 0; k < 8; k++) n += (x >> k) & 1; return n; });
    lines.push(`rivalry ${r.beta}, self-balancing ${r.balancing ? 'on' : 'off'} | cells on every 100 sweeps: ${counts.filter((_, i) => (i + 1) % 10 === 0).join(', ')}`);
  }
}
console.log(lines.join('\n')); fs.writeFileSync(path.join(__dirname, 'out-diag-trace.txt'), lines.join('\n') + '\n');

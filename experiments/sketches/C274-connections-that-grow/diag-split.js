// C274 · a look added after the run (disclosed in findings.md): the full spread of connections received, from the saved
// maps (viewer-data.json, sheet 0 of the five viewer settings), to see whether cells split into two groups or spread
// smoothly. Reads saved data only; changes no result. node diag-split.js
'use strict';
const fs = require('fs'), path = require('path');
const { maps } = JSON.parse(fs.readFileSync(path.join(__dirname, 'viewer-data.json'), 'utf8'));
const bins = [[0, 0], [1, 1], [2, 3], [4, 7], [8, 15], [16, 31], [32, 63], [64, 127], [128, 255], [256, 4096]];
const lines = maps.map((m) => `α ${m.alpha} · reach ${m.reach} · cap ${m.cap ?? 'none'} | ${bins.map(([lo, hi]) => `${lo === hi ? lo : lo + '–' + (hi === 4096 ? '' : hi)}: ${m.indeg.filter((d) => d >= lo && d <= hi).length}`).join(' · ')}`);
console.log(lines.join('\n')); fs.writeFileSync(path.join(__dirname, 'out-diag-split.txt'), lines.join('\n') + '\n');

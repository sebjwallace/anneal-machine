// C193 · check: C191's toy world through C191's level.js and this one; everything they hold must be identical.
'use strict';
const { world } = require('../C191-energy-at-every-level/world.js');
const old = require('../C191-energy-at-every-level/level.js').level, fast = require('./level.js').level;
const text = world().map((s) => s.words.join('')).join('');
const dump = (r) => JSON.stringify({ pieces: [...r.pieces.values()].map((p) => [p.seq.join(''), p.origin, p.order, p.processed]), cats: r.categories.map((c) => [c.cue, [...c.members.keys()]]), active: [...r.active].sort(), reading: r.reading.map((x) => x.at + ':' + x.seq.join('')), curve: r.curve, cues: r.cues });
let ok = true;
for (const [start, opt] of [['fish', { reach: 8, minRun: 2, maxFill: 8, maxCues: 40 }], ['coral', { reach: 8, minRun: 2, maxFill: 8, maxCues: 40 }], ['fish', { reach: 4, minRun: 2, maxFill: 4, maxCues: 15 }]]) {
  const a = dump(old([...text], [...start], opt)), b = dump(fast([...text], [...start], opt));
  console.log(`start [${start}] reach ${opt.reach}: ${a === b ? 'identical' : 'DIFFERENT'} (${a.length} characters of state)`);
  if (a !== b) ok = false;
}
process.exit(ok ? 0 : 1);

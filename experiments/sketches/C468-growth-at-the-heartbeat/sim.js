// C468 · Growth at the heartbeat: one class, C463's charge (gain, drain through touching cells, fire, rest, kick 0.3). Pacemakers are made by the shape (the cells
// with the fewest neighbours fire on their own first). Each time a cell fires on its own, one cell divides; the arm decides which:
//   pacemaker: the cell that fired on its own
//   wave-end:  the last cell the previous wave reached (the far side from the heartbeat); if that wave reached no cell with room, a random cell with room
//   random:    a random cell with room (control: same timing, no place)
// A dividing cell needs room (fewer than gene.growth.room touching cells); its daughter is placed birthDistance away, pointing away from its neighbours
// (with a random turn up to ±jitter radians). Unborn cells are parked out of reach (the engine has a fixed number of cells; see disclosures).
// node sim.js <pacemaker|wave-end|random> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1);
if (!['pacemaker', 'wave-end', 'random'].includes(ARM)) throw new Error('arm: pacemaker | wave-end | random');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/one-class.json'))), C = gene.charge, GR = gene.growth;
const N = GR.cap, SETTLE = 300, RUN = Number(process.env.RUN || 60000), KICK = 0.3; gene.count = N; gene.steps = SETTLE + RUN;
const rng = makeRandom(46800001 + SEED * 1000);
const WORLD_R = 8, PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08; // spots 0.08 apart: beyond any force's reach (0.07)
const allowed = (x, y) => y < PARK_Y - 0.05; // the engine holds anything outside this still: parked cells never move; a living cell must never get here (checked)
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), born = new Int32Array(N).fill(-1), births = new Uint16Array(N);
let nb = [], t = 0, lastWave = [], fallbacks = 0, strayed = 0, ownFirings = 0; const frames = [], track = [], birthLog = [];
const init = (x, y, k) => { const s = 0.037, pts = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]);
  pts.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
  for (let i = 0; i < N; i++) { k[i] = 0; if (i < GR.start) { x[i] = pts[i][0] + (rng.next() - 0.5) * 0.004; y[i] = pts[i][1] + (rng.next() - 0.5) * 0.004; alive[i] = 1; born[i] = 0; } else { x[i] = parkX(i); y[i] = parkY(i); } } };
const rebuild = (x, y) => { nb = Array.from({ length: N }, () => []); for (let i = 0; i < N; i++) { if (!alive[i]) continue; for (let j = i + 1; j < N; j++) if (alive[j] && Math.hypot(x[j] - x[i], y[j] - y[i]) < C.touch) { nb[i].push(j); nb[j].push(i); } } };
const living = () => { const L = []; for (let i = 0; i < N; i++) if (alive[i]) L.push(i); return L; };
const divide = (i, x, y, k) => { // daughter of i, placed away from i's neighbours
  let j = -1; for (let q = 0; q < N; q++) if (!alive[q]) { j = q; break; } if (j < 0) return false;
  let ax = 0, ay = 0; for (const q of nb[i]) { ax += x[q] - x[i]; ay += y[q] - y[i]; }
  let a = nb[i].length && Math.hypot(ax, ay) > 1e-9 ? Math.atan2(-ay, -ax) : 2 * Math.PI * rng.next(); a += (2 * rng.next() - 1) * GR.jitter;
  x[j] = x[i] + GR.birthDistance * Math.cos(a); y[j] = y[i] + GR.birthDistance * Math.sin(a); alive[j] = 1; born[j] = k; v[j] = 0; rest[j] = C.rest; kicked[j] = 0; births[i]++;
  nb[j] = [i]; nb[i].push(j); birthLog.push([k, i, j]); return true; };
const hasRoom = (i) => nb[i].length < GR.room;
const measures = (x, y) => { const L = living(), n = L.length; let mx = 0, my = 0; for (const i of L) { mx += x[i]; my += y[i]; } mx /= n; my /= n;
  let sxx = 0, syy = 0, sxy = 0, s2 = 0, rmax = 0; for (const i of L) { const dx = x[i] - mx, dy = y[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; s2 += dx * dx + dy * dy; rmax = Math.max(rmax, Math.hypot(dx, dy)); }
  const tr = (sxx + syy) / n, det = (sxx * syy - sxy * sxy) / (n * n), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
  const deg = [0, 0, 0, 0, 0, 0, 0, 0]; for (const i of L) deg[Math.min(7, nb[i].length)]++;
  return { cells: n, size: +Math.sqrt(s2 / n).toFixed(3), reachOverSize: +(rmax / Math.sqrt(s2 / n)).toFixed(2), elongation: +Math.sqrt(l1 / Math.max(l2, 1e-12)).toFixed(2), thin: +((deg[0] + deg[1] + deg[2] + deg[3]) / n).toFixed(2), tips: deg[1], degrees: deg }; };
const external = (x, y, fx, fy) => {
  for (let i = 0; i < N; i++) if (!alive[i]) { fx[i] = 0; fy[i] = 0; }
  if (t % 5 === 0) rebuild(x, y);
  const k = t - SETTLE;
  if (k >= 0) {
    const fire = [];
    for (let i = 0; i < N; i++) { if (!alive[i]) continue; kicked[i] = Math.min(999, kicked[i] + 1); if (rest[i] > 0) { rest[i]--; v[i] = 0; continue; } v[i] += C.gain - C.lossPerNeighbour * nb[i].length * v[i]; if (v[i] >= C.threshold) fire.push(i); }
    const own = [];
    for (const i of fire) { v[i] = 0; rest[i] = C.rest; if (kicked[i] > 5) own.push(i); else lastWave.push(i); }
    for (const i of fire) for (const j of nb[i]) if (rest[j] === 0) { v[j] += KICK; kicked[j] = 0; }
    for (const i of own) { // one division per firing on its own
      ownFirings++; const L = living(); if (L.length >= N) break;
      let d = -1;
      if (ARM === 'pacemaker') d = hasRoom(i) ? i : -1;
      else if (ARM === 'wave-end') { for (let q = lastWave.length - 1; q >= 0; q--) if (alive[lastWave[q]] && hasRoom(lastWave[q])) { d = lastWave[q]; break; } if (d < 0) { const R = L.filter(hasRoom); if (R.length) { d = R[Math.floor(rng.next() * R.length)]; fallbacks++; } } }
      else { const R = L.filter(hasRoom); if (R.length) d = R[Math.floor(rng.next() * R.length)]; }
      if (d >= 0) divide(d, x, y, k);
      lastWave = [];
    }
    if (k % 500 === 499) { for (let i = 0; i < N; i++) if (alive[i] && y[i] > PARK_Y - 0.5) strayed++; track.push({ step: k + 1, ownFirings, births: birthLog.length, ...measures(x, y) }); }
    if (k % 100 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), Math.round(Math.min(1, v[i]) * 100), kicked[i] > 5 && rest[i] === C.rest ? 1 : 0, born[i]])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: WORLD_R }, makeRandom(46800501 + SEED * 1000), { external, noSettle: true, init, allowed });
const res = { arm: ARM, seed: SEED, fallbacks, strayed, track, births: Array.from(births), birthLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED} · births ${birthLog.length} · own firings ${ownFirings} · wave-end fallbacks ${fallbacks} · strayed ${strayed}`);
for (const T of track.filter((_, q) => q % 10 === 9 || q === track.length - 1)) console.log(`   to step ${T.step}: cells ${T.cells}, size ${T.size}, reach/size ${T.reachOverSize}, elongation ${T.elongation}, thin share ${T.thin}, tips ${T.tips}, degrees ${T.degrees.join(' ')}`);

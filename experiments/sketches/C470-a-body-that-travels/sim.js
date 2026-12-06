// C470 · A body that travels: C468's growth at the heartbeat with C469's removal: one class, C463's charge; each time a cell fires on its own, one cell is born
// and one is removed (taken out of the body, parked), so the size stays about constant. The arm sets where (birth / removal):
//   front-back:    the cell that fired on its own divides / the last cell the previous wave reached is removed (if none: a random cell, counted)
//   front-random:  the heartbeat divides / a random cell is removed
//   random-back:   a random cell with room divides / the wave's last cell is removed
//   random-random: both random
// Birth as C468 (room: fewer than growth.room touching; daughter birthDistance away, pointing away from the parent's neighbours, ±jitter).
// node sim.js <arm> <seed>
'use strict';
const fs = require('fs'), path = require('path');
const { express } = require('../../../gene-catalogue/engine.js');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2], SEED = Number(process.argv[3] || 1), ARMS = ['front-back', 'front-random', 'random-back', 'random-random'];
if (!ARMS.includes(ARM)) throw new Error('arm: ' + ARMS.join(' | ')); const [BIRTH_AT, REMOVE_AT] = ARM.split('-');
const gene = JSON.parse(fs.readFileSync(path.join(__dirname, 'genes/one-class.json'))), C = gene.charge, GR = gene.growth;
const N = GR.capacity, SETTLE = 300, RUN = Number(process.env.RUN || 60000), KICK = 0.3; gene.count = N; gene.steps = SETTLE + RUN;
const rng = makeRandom(47000001 + SEED * 1000);
const WORLD_R = 8, PARK_Y = 5.0, parkX = (i) => -1.8 + (i % 46) * 0.08, parkY = (i) => PARK_Y + Math.floor(i / 46) * 0.08; // spots 0.08 apart: beyond any force's reach (0.07)
const allowed = (x, y) => y < PARK_Y - 0.05; // the engine holds anything outside this still: parked cells never move; a living cell must never get here (checked)
const alive = new Uint8Array(N), v = new Float64Array(N), rest = new Uint16Array(N), kicked = new Uint16Array(N).fill(999), born = new Int32Array(N).fill(-1), births = new Uint16Array(N);
let nb = [], t = 0, lastWave = [], fallbacks = 0, strayed = 0, ownFirings = 0, noRoom = 0; const frames = [], track = [], birthLog = [], removeLog = [], path_ = [];
const init = (x, y, k) => { const s = 0.037, pts = []; for (let r = -9; r <= 9; r++) for (let c = -9; c <= 9; c++) pts.push([(c + (r & 1) * 0.5) * s, r * s * 0.866]);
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
const remove = (i, x, y, k) => { alive[i] = 0; for (const q of nb[i]) nb[q] = nb[q].filter((z) => z !== i); nb[i] = []; x[i] = parkX(i); y[i] = parkY(i); v[i] = 0; rest[i] = 0; kicked[i] = 999; removeLog.push([k, i]); };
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
    for (const i of own) { // one birth and one removal per firing on its own
      ownFirings++; const L = living(), R = L.filter(hasRoom);
      let b = -1; if (BIRTH_AT === 'front') b = alive[i] && hasRoom(i) ? i : -1; else if (R.length) b = R[Math.floor(rng.next() * R.length)];
      let r = -1; if (REMOVE_AT === 'back') { for (let q = lastWave.length - 1; q >= 0; q--) if (alive[lastWave[q]] && lastWave[q] !== b) { r = lastWave[q]; break; } if (r < 0) fallbacks++; }
      if (r < 0) { const C2 = L.filter((q) => q !== b); r = C2[Math.floor(rng.next() * C2.length)]; }
      if (b >= 0) divide(b, x, y, k); else noRoom++;
      remove(r, x, y, k);
      lastWave = [];
    }
    if (k % 100 === 0) { const L = living(); let mx = 0, my = 0; for (const q of L) { mx += x[q]; my += y[q]; } path_.push([k, +(mx / L.length).toFixed(4), +(my / L.length).toFixed(4)]); }
    if (k % 500 === 499) { for (let i = 0; i < N; i++) if (alive[i] && y[i] > PARK_Y - 0.5) strayed++; track.push({ step: k + 1, ownFirings, births: birthLog.length, removals: removeLog.length, ...measures(x, y) }); }
    if (k % 100 === 0) frames.push([k, living().map((i) => [Math.round(x[i] * 1e4), Math.round(y[i] * 1e4), Math.round(Math.min(1, v[i]) * 100), kicked[i] > 5 && rest[i] === C.rest ? 1 : 0, born[i]])]);
  }
  t++;
};
express(gene, { kind: 'disc', radius: WORLD_R }, makeRandom(47000501 + SEED * 1000), { external, noSettle: true, init, allowed });
const P = path_, travel = Math.hypot(P[P.length - 1][1] - P[0][1], P[P.length - 1][2] - P[0][2]); let plen = 0; for (let q = 10; q < P.length; q += 10) plen += Math.hypot(P[q][1] - P[q - 10][1], P[q][2] - P[q - 10][2]); // path length sampled every 1,000 steps
const res = { arm: ARM, seed: SEED, fallbacks, noRoom, strayed, travel: +travel.toFixed(3), pathLength: +plen.toFixed(3), track, path: P, birthLog, removeLog };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${ARM}-s${SEED}.json`), JSON.stringify(res)); fs.writeFileSync(path.join(__dirname, 'out', `frames-${ARM}-s${SEED}.json`), JSON.stringify(frames));
console.log(`${ARM} s${SEED} · travel ${travel.toFixed(3)} · path ${plen.toFixed(3)} · straightness ${(travel / plen).toFixed(2)} · births ${birthLog.length} (no room ${noRoom}) · removals ${removeLog.length} (back fallbacks ${fallbacks}) · strayed ${strayed}`);
for (const T of track.filter((_, q) => q % 10 === 9 || q === track.length - 1)) console.log(`   to step ${T.step}: cells ${T.cells}, centre ${path_[Math.min(path_.length - 1, T.step / 100)].slice(1).join(' ')}, size ${T.size}, reach/size ${T.reachOverSize}, elongation ${T.elongation}, thin share ${T.thin}, tips ${T.tips}, degrees ${T.degrees.join(' ')}`);

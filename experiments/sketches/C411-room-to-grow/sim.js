// C411 · Room to grow: C410 with birth only for cells with fewer than 5 touching neighbours (a waiting cell keeps its count); readings: births at the outline, outline ratio.
// node sim.js <room-own|room-cycle|room-random> <seed> [--frames]. From C410:
// C410 · Birth by pulses: C409's pulse paradigm (self movement table) on a tissue that grows from 60 to 600 cells; a cell divides after 6 waves of its trigger type.
// See hypothesis.md. node sim.js <own|cycle|random> <seed> [--frames] → out/<arm>-s<seed>.json
'use strict';
const fs = require('fs'), path = require('path');
const { makeRandom } = require('./lab/random.js');
const ARM = process.argv[2].replace('room-', ''), TAG = process.argv[2], seed = Number(process.argv[3]), FRAMES = process.argv.includes('--frames');
const rng = makeRandom(41000001 + seed * 1000 + ['own', 'cycle', 'random'].indexOf(ARM) * 10), init = makeRandom(41000001 + seed * 1000);
const N0 = 60, CAP = 600, AFTER = 2000, MAX = 25000, ROOM = 5, TYPES = 3, SETTLE = 200, DT = 0.1, REP = 1, ATT = 0.05, REACH = 2, TOUCH = 1.4, REST = 8, P_START = 2.5e-4, CRAWL = 0.5, CRAWL_FOR = 10, BIRTH_AT = 6;
const MOVE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], TRIGGER = ARM === 'cycle' ? [1, 2, 0] : [0, 1, 2], P_RANDOM_BIRTH = Number(process.env.P_BIRTH || 8.1e-4); // random arm: ln(10) / 2,843 steps, own s1's growth time from 60 to 600
// starting disc
const X = [], Y = [], T = [], st = [[], [], []], cnt = [], cx = [], cy = [], cl = [];
const add = (px, py, ty) => { X.push(px); Y.push(py); T.push(ty); for (let k = 0; k < TYPES; k++) st[k].push(0); cnt.push(0); cx.push(0); cy.push(0); cl.push(0); };
const lat = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) lat.push([c + (r % 2) * 0.5, r * Math.sqrt(3) / 2]); lat.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
const types0 = [...Array(N0).keys()].map((i) => i % TYPES); for (let k = N0 - 1; k > 0; k--) { const j = Math.floor(init.next() * (k + 1)); [types0[k], types0[j]] = [types0[j], types0[k]]; }
for (let i = 0; i < N0; i++) add(lat[i][0] + 0.05 * (init.next() - 0.5), lat[i][1] + 0.05 * (init.next() - 0.5), types0[i]);
const pairs = (R) => { const N = X.length, g = new Map(), key = (a, b) => (a + 1000) * 4001 + b + 1000, out = []; for (let i = 0; i < N; i++) { const k = key(Math.floor(X[i] / R), Math.floor(Y[i] / R)); if (!g.has(k)) g.set(k, []); g.get(k).push(i); }
  for (let i = 0; i < N; i++) { const gx = Math.floor(X[i] / R), gy = Math.floor(Y[i] / R); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const c = g.get(key(gx + a, gy + b)); if (!c) continue; for (const j of c) if (j > i) { const d = Math.hypot(X[j] - X[i], Y[j] - Y[i]); if (d < R) out.push([i, j, d]); } } } return out; };
const sorting = () => { const N = X.length, sc = new Float64Array(N), ct = new Float64Array(N); for (const [i, j] of pairs(TOUCH)) { ct[i]++; ct[j]++; if (T[i] === T[j]) { sc[i]++; sc[j]++; } } let s = 0, n = 0; for (let i = 0; i < N; i++) if (ct[i]) { s += sc[i] / ct[i]; n++; } return +((s / n - 1 / TYPES) / (1 - 1 / TYPES)).toFixed(3); };
const groups = (same) => { const N = X.length, adj = Array.from({ length: N }, () => []); for (const [i, j] of pairs(TOUCH)) if (!same || T[i] === T[j]) { adj[i].push(j); adj[j].push(i); } const seen = new Uint8Array(N), out = [];
  for (let i = 0; i < N; i++) { if (seen[i]) continue; let n = 0; const q = [i]; seen[i] = 1; while (q.length) { const a = q.pop(); n++; for (const b of adj[a]) if (!seen[b]) { seen[b] = 1; q.push(b); } } out.push([T[i], n]); } return out; };
const shares = () => [0, 1, 2].map((k) => +(T.filter((v) => v === k).length / T.length).toFixed(3));
const track = [], frames = []; let capAt = -1, t = 0, birthsAll = 0, birthsOutline = 0;
for (t = 0; t < MAX; t++) { // bounded by MAX
  const N = X.length, P = pairs(REACH), fx = new Float64Array(N), fy = new Float64Array(N), touch = Array.from({ length: N }, () => []);
  for (const [i, j, d] of P) { if (d === 0) continue; const f = d < 1 ? -REP * (1 - d) : ATT * (1 - Math.abs(2 * (d - 1) / (REACH - 1) - 1)); fx[i] += f * (X[j] - X[i]) / d; fy[i] += f * (Y[j] - Y[i]) / d; fx[j] -= f * (X[j] - X[i]) / d; fy[j] -= f * (Y[j] - Y[i]) / d; if (d < TOUCH) { touch[i].push(j); touch[j].push(i); } }
  const live = t >= SETTLE, born = [];
  if (live) for (let k = 0; k < TYPES; k++) { const s = st[k], next = new Array(N).fill(0);
    for (let i = 0; i < N; i++) { if (s[i] === 1) { next[i] = 2; continue; } if (s[i] > 1) { next[i] = s[i] < REST + 1 ? s[i] + 1 : 0; continue; } for (const j of touch[i]) if (s[j] === 1) { next[i] = 1; break; } }
    for (let i = 0; i < N; i++) if (T[i] === k && next[i] === 0 && rng.next() < P_START) next[i] = 1;
    for (let i = 0; i < N; i++) { if (next[i] !== 1) continue;
      if (ARM !== 'random' && TRIGGER[T[i]] === k && ++cnt[i] >= BIRTH_AT && touch[i].length < ROOM) { cnt[i] = 0; born.push(i); }
      if (!MOVE[T[i]][k]) continue; let vx = 0, vy = 0; for (const j of touch[i]) if (s[j] === 1) { const dx = X[j] - X[i], dy = Y[j] - Y[i], d = Math.hypot(dx, dy); if (d > 0) { vx += dx / d; vy += dy / d; } }
      const m = Math.hypot(vx, vy); if (m === 0) continue; cx[i] = vx / m; cy[i] = vy / m; cl[i] = CRAWL_FOR; }
    for (let i = 0; i < N; i++) s[i] = next[i]; }
  if (live && ARM === 'random') for (let i = 0; i < N; i++) if (rng.next() < P_RANDOM_BIRTH && touch[i].length < ROOM) born.push(i);
  // outline: neighbours within 2.5 leave an empty arc of at least 120°
  const onOutline = (i) => { const a = []; for (let j = 0; j < X.length; j++) if (j !== i) { const dx = X[j] - X[i], dy = Y[j] - Y[i]; if (dx * dx + dy * dy < 6.25) a.push(Math.atan2(dy, dx)); } if (a.length < 2) return true; a.sort((p, q) => p - q); let g = a[0] + 2 * Math.PI - a[a.length - 1]; for (let q = 1; q < a.length; q++) g = Math.max(g, a[q] - a[q - 1]); return g >= 2 * Math.PI / 3; };
  for (const i of born) { if (X.length >= CAP) break; birthsAll++; if (onOutline(i)) birthsOutline++; }
  for (let i = 0; i < N; i++) { if (cl[i] > 0) { fx[i] += CRAWL * cx[i]; fy[i] += CRAWL * cy[i]; cl[i]--; } X[i] += DT * fx[i]; Y[i] += DT * fy[i]; }
  for (const i of born) { if (X.length >= CAP) break; const a = 2 * Math.PI * rng.next(); add(X[i] + 0.5 * Math.cos(a), Y[i] + 0.5 * Math.sin(a), T[i]); }
  if (capAt < 0 && X.length >= CAP) capAt = t;
  if (t % 250 === 0) track.push([t, X.length, ...shares()]);
  if (FRAMES && t % 10 === 0) frames.push([t, X.map((v, i) => [+v.toFixed(2), +Y[i].toFixed(2), T[i]])]);
  if (capAt >= 0 && t >= capAt + AFTER) break;
}
const outlineCount = (() => { let n = 0; for (let i = 0; i < X.length; i++) { const a = []; for (let j = 0; j < X.length; j++) if (j !== i) { const dx = X[j] - X[i], dy = Y[j] - Y[i]; if (dx * dx + dy * dy < 6.25) a.push(Math.atan2(dy, dx)); } a.sort((p, q) => p - q); let g = a.length < 2 ? 7 : a[0] + 2 * Math.PI - a[a.length - 1]; for (let q = 1; q < a.length; q++) g = Math.max(g, a[q] - a[q - 1]); if (g >= 2 * Math.PI / 3) n++; } return n; })();
const outlineRatio = +(outlineCount / (2 * Math.PI * Math.sqrt(X.length * 0.866 / Math.PI))).toFixed(2);
const pieces = groups(false), clumps = groups(true).filter(([, n]) => n >= 3);
const res = { arm: TAG, seed, birthsOutlineShare: +(birthsOutline / Math.max(1, birthsAll)).toFixed(3), outlineRatio, steps: t, capAt, cells: X.length, shares: shares(), sorting: sorting(), pieces: pieces.length, bigPiece: Math.max(...pieces.map((p) => p[1])), clumps: [0, 1, 2].map((k) => clumps.filter(([ty]) => ty === k).length), track,
  type: T.slice(), pos: X.map((v, i) => [+v.toFixed(2), +Y[i].toFixed(2)]) };
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', `${TAG}-s${seed}.json`), JSON.stringify(res));
if (FRAMES) fs.writeFileSync(path.join(__dirname, 'out', `frames-${TAG}-s${seed}.json`), JSON.stringify(frames));
console.log(`${TAG} s${seed} · births at outline ${res.birthsOutlineShare} · outline ratio ${outlineRatio} · cells ${res.cells} (cap at step ${capAt}, ran ${t}) · shares A/B/C ${res.shares.join('/')} · sorting ${res.sorting} · pieces ${res.pieces} (largest ${res.bigPiece}) · clumps ${res.clumps.join('/')}`);

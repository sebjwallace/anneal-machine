# C395 · fibres coloured by ring (P magenta, Q green, bridge yellow); titles by net. From C394.
# Video of a pulse run drawn back onto the tissue: cells dark by role colour; a cell lights up white-hot when it fires and fades through its refractory steps;
# pulses travelling in fibres drawn as bright magenta dots moving along the fibre's routed path. 3 frames per step, 1080 x 1080, 30 fps, piped to ffmpeg.
# Wiring drawn too (the owner's request): every local link faint in its kind's colour, fibre paths faint magenta; links light up as activity crosses them
# (a firing cell's local links glow for a step; a fibre's path glows behind its moving pulse).
# python3 video.py <run name, e.g. s1-fibres-t1> [steps] [--stills]
import json, math, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; STEPS = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else 150; stills = '--stills' in sys.argv
r = json.load(open(sys.argv[3] if len(sys.argv) > 3 and sys.argv[3].endswith('.json') else f'out/{name}.json')); C = json.load(open(f"connectome-{r['net']}/s{r['seed']}.json")); S, FPS_STEP = 1080, 3; w = lambda d: d - round(d)
cells = C['cells']; T = 2 * math.pi
cx = math.atan2(sum(math.sin(T*c['x']) for c in cells), sum(math.cos(T*c['x']) for c in cells))/T; cy = math.atan2(sum(math.sin(T*c['y']) for c in cells), sum(math.cos(T*c['y']) for c in cells))/T
ext = max(max(abs(w(c['x']-cx)), abs(w(c['y']-cy))) for c in cells) + 0.02; f = lambda x, y: ((w(x-cx)+ext)/(2*ext)*S, (w(y-cy)+ext)/(2*ext)*S + 30)
BASE = {'centre': (120, 40, 35), 'wall': (110, 90, 30), 'ring': (30, 70, 120), 'other': (40, 60, 45)}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 24); F2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
fires = {}; [fires.setdefault(t, []).extend(fl) for t, fl in enumerate(r['firedAt'])]
lastFire = {}; fibres = [e for e in C['edges'] if e['kind'] == 'fibre'] if r['wiring'] != 'local' else []
byStart = {}; [byStart.setdefault(e['a'], []).append(e) for e in fibres]
def trail_point(tr, frac):
  segs = [math.hypot(w(tr[k+1][0]-tr[k][0]), w(tr[k+1][1]-tr[k][1])) for k in range(len(tr)-1)]; tot = sum(segs) or 1; target = frac * tot; acc = 0
  for k, s in enumerate(segs):
    if acc + s >= target: u = (target - acc) / (s or 1); return tr[k][0] + w(tr[k+1][0]-tr[k][0]) * u, tr[k][1] + w(tr[k+1][1]-tr[k][1]) * u
    acc += s
  return tr[-1]
inflight = []
net = r['net']; kk = net.split('-k')[1] if '-k' in net else None
title = {'P': 'ring P alone (3 units)', 'Q': 'ring Q alone (4 units)'}.get(net) or ('rings P + Q, no bridge' if kk == '0' else ('Q drives P' if net.startswith('QP') else 'P drives Q') + f' · bridge {kk} of 20')
PU, QU = {29, 24, 27}, {25, 30, 26, 28}
def fcol(e):  # ring P magenta, ring Q green, bridge yellow
  if e['fromUnit'] in PU and e['toUnit'] in PU: return (255, 60, 220)
  if e['fromUnit'] in QU and e['toUnit'] in QU: return (60, 230, 140)
  return (255, 215, 50)
KINDCOL = {'centre-centre': (240, 70, 60), 'centre-wall': (255, 150, 40), 'wall-wall': (240, 220, 70), 'ring-ring': (70, 200, 255), 'cross': (230, 230, 230), 'other': (130, 130, 145)}
def lkind(a, b):
  ca, cb = cells[a], cells[b]
  if ca['unit'] >= 0 and cb['unit'] >= 0 and ca['unit'] != cb['unit']: return 'cross'
  if ca['unit'] < 0 or cb['unit'] < 0: return 'other'
  k = '-'.join(sorted([ca['role'], cb['role']])); return k if k in KINDCOL else 'other'
localE = [(e['a'], e['b'], lkind(e['a'], e['b'])) for e in C['edges'] if e['kind'] == 'local']
nbLocal = {}; [nbLocal.setdefault(a, []).append((b, k)) or nbLocal.setdefault(b, []).append((a, k)) for a, b, k in localE]
mix = lambda col, k: tuple(int(6 + (v - 6) * k) for v in col)
def pts_of(tr): return [f(x, y) for x, y in tr]
base = Image.new('RGB', (S, S + 30), (6, 6, 9)); bd = ImageDraw.Draw(base)
for a, b, k in localE:
  A, B = f(cells[a]['x'], cells[a]['y']), f(cells[b]['x'], cells[b]['y'])
  if abs(A[0]-B[0]) < S/2 and abs(A[1]-B[1]) < S/2: bd.line([A, B], fill=mix(KINDCOL[k], 0.12), width=1)
for e in fibres:
  P = pts_of(e['trail'])
  for A, B in zip(P, P[1:]):
    if abs(A[0]-B[0]) < S/3 and abs(A[1]-B[1]) < S/3: bd.line([A, B], fill=mix(fcol(e), 0.3), width=1)
def frame(tf):
  t = int(tf); im = base.copy(); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0022  # smaller cells so the links between them show
  for i in fires.get(t, []):  # links lit as activity leaves a firing cell
    A = f(cells[i]['x'], cells[i]['y'])
    for j, k in nbLocal.get(i, []):
      B = f(cells[j]['x'], cells[j]['y'])
      if abs(A[0]-B[0]) < S/2 and abs(A[1]-B[1]) < S/2: d.line([A, B], fill=mix(KINDCOL[k], 0.8), width=1)
  for (e, t0) in inflight:  # fibre path glowing behind its pulse
    fr = (tf - t0) / e['delay']
    if 0 <= fr <= 1:
      P = pts_of(e['trail']); n = max(2, int(fr * len(P)))
      for A, B in zip(P[:n], P[1:n]):
        if abs(A[0]-B[0]) < S/3 and abs(A[1]-B[1]) < S/3: d.line([A, B], fill=fcol(e), width=2)
  for i, c in enumerate(cells):
    X, Y = f(c['x'], c['y']); age = tf - lastFire[i] if i in lastFire else 99
    if age < 1: col = (255, 255, 230)
    elif age < 9: k = 1 - (age - 1) / 8; b = BASE[c['role']]; col = tuple(int(bv + (255 - bv) * 0.55 * k) for bv in b)
    else: col = BASE[c['role']]
    d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=col)
  for (e, t0) in inflight:
    fr = (tf - t0) / e['delay']
    if 0 <= fr <= 1: x, y = trail_point(e['trail'], fr); X, Y = f(x, y); d.ellipse([X-6, Y-6, X+6, Y+6], fill=(255, 70, 230))
  d.text((20, 8), f"C395 coupling sweep · tissue {r['seed']} · {title}", fill=(235, 235, 235), font=F)
  laps_done = sum(1 for e in r['events'] if e[1] == r['startUnit'] and e[0] <= t) - 1
  d.text((20, S - 6), f"step {t} · cells firing {len(fires.get(t, []))} ", fill=(190, 190, 200), font=F2)
  return im
def advance(t):
  for i in fires.get(t, []):
    lastFire[i] = t
    for e in byStart.get(i, []): inflight.append((e, t))
  inflight[:] = [(e, t0) for (e, t0) in inflight if t - t0 <= e['delay']]
if stills:
  for k in range(STEPS):
    advance(k)
    if k in (3, 12, 40, STEPS - 1): frame(k + 0.34).save(f'still-{name}-{k}.png'); print('still', k)
  sys.exit()
tmp = f'video-{name}.part.mp4'
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+30}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for k in range(STEPS):
  advance(k)
  for q in range(FPS_STEP): p.stdin.write(frame(k + q / FPS_STEP).tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, f'video-{name}.mp4'); print('ok', name)

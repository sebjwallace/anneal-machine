# C387 pictures: local wiring colour-coded as C385/C386 (dimmed); the real routed fibres in magenta; each fibre's start (white) and its end cell (yellow if on a wall, red if on a centre).
import json, math
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
COL = {'centre-centre': (240, 70, 60), 'centre-wall': (255, 150, 40), 'wall-wall': (240, 220, 70), 'ring-ring': (70, 200, 255), 'cross-unit': (255, 255, 255), 'outside units': (90, 90, 100)}
def kind(r, a, b):
  u, ro = r['unit'], r['role']
  if u[a] >= 0 and u[b] >= 0 and u[a] != u[b]: return 'cross-unit'
  if u[a] < 0 or u[b] < 0: return 'outside units'
  return '-'.join(sorted([ro[a], ro[b]]))
def panel(r, S, zoom=1.0, centre=None):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  if centre: cx, cy = centre
  ext = (max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02) / zoom; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (8, 8, 12)); d = ImageDraw.Draw(im)
  for a, b in r['E'][:r['localCount']]:
    A, B = f(c[a]), f(c[b]); col = tuple(int(v * 0.55) for v in COL[kind(r, a, b)])
    if abs(A[0]-B[0]) < S/2 and abs(A[1]-B[1]) < S/2: d.line([A, B], fill=col, width=1)
  for fb in r['fibresOut']:
    pts = [f(q) for q in fb['trail']]
    for A, B in zip(pts, pts[1:]):
      if abs(A[0]-B[0]) < S/3 and abs(A[1]-B[1]) < S/3: d.line([A, B], fill=(255, 60, 220), width=1)
    A, B = f(c[fb['a']]), f(c[fb['b']]); d.line([pts[-1], B], fill=(255, 60, 220), width=1)
  for fb in r['fibresOut']:
    A, B = f(c[fb['a']]), f(c[fb['b']]); d.ellipse([A[0]-4, A[1]-4, A[0]+4, A[1]+4], fill=(255, 255, 255))
    d.ellipse([B[0]-5, B[1]-5, B[0]+5, B[1]+5], fill=(250, 230, 60) if r['role'][fb['b']] == 'wall' else (240, 60, 50), outline=(0, 0, 0))
  return im
r = json.load(open('out/s1-wall.json')); rc = json.load(open('out/s1-centre.json'))
S = 900; im = Image.new('RGB', (2*S + 10, S + 80), (6, 6, 9)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C387 local meets global · tissue 1 · local wiring (dimmed: red centre-centre, orange centre-wall, yellow wall-wall, cyan rings) · routed fibres magenta · start white · end on a wall yellow, on a centre red', fill=(230, 230, 230), font=F)
im.paste(panel(r, S), (0, 60)); d.text((10, 38), f"fibres end on the wall (input layer) · unit to unit {r['medHops']} hops (local wiring alone {r['medHopsLocal']})", fill=(210, 210, 210), font=F)
b = r['fibresOut'][0]['b']; tgt = r['cells'][b]
im.paste(panel(r, S, 4.0, (tgt[0], tgt[1])), (S + 10, 60)); d.text((S + 20, 38), 'zoom on one target unit: fibres land on its wall; orange local links carry on to its centre', fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')

# C386 pictures (C385's colours, plus long-range bundle edges in magenta): cells small and dim; every connection drawn, coloured by kind:
# centre-centre red, centre-wall orange, wall-wall yellow, ring-ring cyan (inside one ring unit), cross-unit white, involving cells outside units grey.
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
COL = {'centre-centre': (240, 70, 60), 'centre-wall': (255, 150, 40), 'wall-wall': (240, 220, 70), 'ring-ring': (70, 200, 255), 'cross-unit': (255, 255, 255), 'outside units': (90, 90, 100), 'long-range': (255, 60, 220)}
def kind(r, a, b, idx=None):
  u, ro = r['unit'], r['role']
  if idx is not None and idx >= r['localEdges']: return 'long-range'
  if u[a] >= 0 and u[b] >= 0 and u[a] != u[b]: return 'cross-unit'
  if u[a] < 0 or u[b] < 0: return 'outside units'
  return '-'.join(sorted([ro[a], ro[b]]))
def panel(r, S, zoom=1.0):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = (max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02) / zoom; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (8, 8, 12)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0018
  for p in c: X, Y = f(p); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=(45, 45, 55))
  order = ['outside units', 'ring-ring', 'wall-wall', 'centre-centre', 'centre-wall', 'cross-unit', 'long-range']
  E = sorted([(k, e) for k, e in enumerate(r['E'])], key=lambda ke: order.index(kind(r, *ke[1], ke[0])))
  for k, (a, b) in E:
    A, B = f(c[a]), f(c[b]); kd = kind(r, a, b, k)
    if abs(A[0]-B[0]) < S/2 and abs(A[1]-B[1]) < S/2: d.line([A, B], fill=COL[kd], width=3 if kd == 'long-range' else 2 if kd == 'cross-unit' else 1)
  return im
S = 620; im = Image.new('RGB', (3*S + 20, 2*(S + 30) + 70), (6, 6, 9)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C386 columns and a small world · columns: touch, unlike-first, unlike-first plus long-range bundles (magenta) · top row zoomed on the inner layer', fill=(230, 230, 230), font=F)
x = 10
for k, v in COL.items(): d.rectangle([x, 36, x + 22, 50], fill=v); d.text((x + 28, 34), k, fill=(220, 220, 220), font=F); x += 40 + int(d.textlength(k, font=F))
for row, zoom in enumerate((2.2, 1.0)):
  for col, (ru, g) in enumerate([('touch', 'local'), ('unlike', 'local'), ('unlike', 'bundles')]):
    r = json.load(open(f'out/s1-{ru}-{g}.json')); x0, y0 = col*(S + 10), 70 + row*(S + 30); im.paste(panel(r, S, zoom), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"tissue 1 · {ru} · {g} · centre-wall {r['centreWall']} · clustering {r['clustering']} · path {r['pathLength']} hops", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')

# C385 pictures: cells small and dim; every connection drawn, coloured by kind:
# centre-centre red, centre-wall orange, wall-wall yellow, ring-ring cyan (inside one ring unit), cross-unit white, involving cells outside units grey.
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
COL = {'centre-centre': (240, 70, 60), 'centre-wall': (255, 150, 40), 'wall-wall': (240, 220, 70), 'ring-ring': (70, 200, 255), 'cross-unit': (255, 255, 255), 'outside units': (90, 90, 100)}
def kind(r, a, b):
  u, ro = r['unit'], r['role']
  if u[a] >= 0 and u[b] >= 0 and u[a] != u[b]: return 'cross-unit'
  if u[a] < 0 or u[b] < 0: return 'outside units'
  return '-'.join(sorted([ro[a], ro[b]]))
def panel(r, S, zoom=1.0):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = (max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02) / zoom; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (8, 8, 12)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0018
  for p in c: X, Y = f(p); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=(45, 45, 55))
  order = ['outside units', 'ring-ring', 'wall-wall', 'centre-centre', 'centre-wall', 'cross-unit']
  E = sorted(r['E'], key=lambda e: order.index(kind(r, *e)))
  for a, b in E:
    A, B = f(c[a]), f(c[b])
    if abs(A[0]-B[0]) < S/3 and abs(A[1]-B[1]) < S/3: d.line([A, B], fill=COL[kind(r, a, b)], width=2 if kind(r, a, b) == 'cross-unit' else 1)
  return im
S = 620; im = Image.new('RGB', (3*S + 20, 2*(S + 30) + 70), (6, 6, 9)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C385 wiring inside units · each cell links to its 6 nearest allowed cells within reach · columns: touch only (1.5 sp), role table (1.5 sp), role table (3 sp)', fill=(230, 230, 230), font=F)
x = 10
for k, v in COL.items(): d.rectangle([x, 36, x + 22, 50], fill=v); d.text((x + 28, 34), k, fill=(220, 220, 220), font=F); x += 40 + int(d.textlength(k, font=F))
for row, s_ in enumerate((1, 2)):
  for col, (ru, rk) in enumerate([('touch', 1.5), ('table', 1.5), ('table', 3)]):
    r = json.load(open(f'out/s{s_}-{ru}-r{rk}.json')); x0, y0 = col*(S + 10), 70 + row*(S + 30); im.paste(panel(r, S), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"tissue {s_} · {ru} · reach {rk} sp · inside units {round(100*r['insideShare'])}% · clustering {r['clustering']}", fill=(210, 210, 210), font=F)
im.save('sheet.png')
r = json.load(open('out/s1-table-r3.json')); big = Image.new('RGB', (1100, 1140), (6, 6, 9)); dd = ImageDraw.Draw(big); big.paste(panel(r, 1100, 1.6), (0, 40))
dd.text((10, 10), 'C385 tissue 1 · role table · reach 3 sp · zoomed on the middle', fill=(230, 230, 230), font=F); big.save('zoom-s1-table-r3.png'); print('ok')

# C382 pictures: composite tissue dimmed; scouts thin grey; the chosen trace thick white; connections orange; white dots where connections land on a layer unit.
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
BASE = {0: (235, 70, 60), 1: (60, 150, 240), 2: (250, 200, 60), 3: (90, 210, 110)}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
reach = sys.argv[1] if len(sys.argv) > 1 else 'long'
def panel(r, S):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (10, 10, 14)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0035
  for i, p in enumerate(c): X, Y = f(p); k = 0.4 if r['owner'][i] >= 0 else 0.18; d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=tuple(int(v*k) for v in BASE[p[2]]))
  def line(tr, col, wd):
    pts = [f(q) for q in tr]
    for a, b in zip(pts, pts[1:]):
      if abs(a[0]-b[0]) < S/3 and abs(a[1]-b[1]) < S/3: d.line([a, b], fill=col, width=wd)
    return pts
  for t in r['scouts']: line(t['trail'], (95, 95, 105), 1)
  for trs in r['traces'].values():
    for tr in trs: line(tr, (240, 240, 240), 6)
  for t in r['conns']:
    pts = line(t['trail'], (255, 150, 40), 1)
    if t['target'] >= 0 and r['unitInfo'][t['target']]['kind'] == 'layer': X, Y = pts[-1]; d.ellipse([X-4, Y-4, X+4, Y+4], fill=(255, 255, 255))
  for u in r['unitInfo']:
    if u['kind'] == 'layer': X, Y = f(u['c']); d.ellipse([X-9, Y-9, X+9, Y+9], outline=(255, 190, 120), width=2)
  return im
S = 600; im = Image.new('RGB', (3*S + 20, 2*(S + 30) + 40), (8, 8, 10)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C384 prototypes with matching contact · grey: scouts · white: prototype routes · orange: 20 connections per unit, connecting only to a matching unit · columns: no scouts, one prototype, three prototypes', fill=(230, 230, 230), font=F)
for row, s_ in enumerate((1, 2)):
  for col, a in enumerate(['control', 'scouts', 'scouts3']):
    r = json.load(open(f'out/s{s_}-{a}.json')); x0, y0 = col*(S + 10), 40 + row*(S + 30); im.paste(panel(r, S), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"tissue {s_} · {a} · connected {round(100*r['connected'])}% · steps per success (connections) {r['connStepsPerSuccess']}", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')

# C381 pictures: the composite tissue dimmed in its region colours (ground cells darker), unit outlines by kind; local threads (core) thin blue, long-range threads (layer) thick orange,
# arrival dots white for long-range threads landing on a layer unit. sheet.png: tissues 1 and 2, baseline and highways.
import json, math
from PIL import Image, ImageDraw, ImageFont
BASE = {0: (235, 70, 60), 1: (60, 150, 240), 2: (250, 200, 60), 3: (90, 210, 110)}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
def panel(r, S):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (10, 10, 14)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0035
  for i, p in enumerate(c):
    X, Y = f(p); k = 0.45 if r['owner'][i] >= 0 else 0.2; d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=tuple(int(v*k) for v in BASE[p[2]]))
  def draw(t, col, wd):
    pts = [f(q) for q in t['trail']]
    for a, b in zip(pts, pts[1:]):
      if abs(a[0]-b[0]) < S/3 and abs(a[1]-b[1]) < S/3: d.line([a, b], fill=col, width=wd)
    return pts
  for t in r['tipsOut']:
    if t['kind'] == 'core': draw(t, (110, 190, 255), 1)
  for t in r['tipsOut']:
    if t['kind'] == 'layer':
      pts = draw(t, (255, 150, 40), 3)
      if t['target'] >= 0: X, Y = pts[-1]; d.ellipse([X-5, Y-5, X+5, Y+5], fill=(255, 255, 255) if r['unitInfo'][t['target']]['kind'] == 'layer' else (120, 120, 120))
  for u in r['unitInfo']:
    X, Y = f(u['c']); rr = 6 if u['kind'] == 'core' else 9; d.ellipse([X-rr, Y-rr, X+rr, Y+rr], outline=(150, 200, 255) if u['kind'] == 'core' else (255, 190, 120), width=2)
  return im
S = 760; im = Image.new('RGB', (2*S + 10, 2*(S + 30) + 40), (8, 8, 10)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C381 wiring the composite tissue · thin blue: local threads between core compartments · thick orange: long-range threads from inner-layer units to the opposite unit · white dot: landed on a layer unit', fill=(230, 230, 230), font=F)
for row, s_ in enumerate((1, 2)):
  for col, a in enumerate(['baseline', 'highways']):
    r = json.load(open(f'out/s{s_}-{a}.json')); x0, y0 = col*(S + 10), 40 + row*(S + 30); im.paste(panel(r, S), (x0, y0 + 24)); L = r['long']
    d.text((x0, y0 + 2), f"tissue {s_} · {a} · long-range: on a layer unit {round(100*L['onLayer'])}%, angle error {L['medAngleErr']}°, outer edge {round(100*L['edge'])}%", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')

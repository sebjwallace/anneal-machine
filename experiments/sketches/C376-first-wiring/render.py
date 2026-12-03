# C376 pictures: tissue dimmed (core, middle, rim), threads bright, one colour per source unit; a dot where each thread arrives. sheet.png: 2 tissues x 2 reaches.
import json, math, colorsys
from PIL import Image, ImageDraw, ImageFont
RC = [(120, 50, 45), (110, 95, 40), (35, 60, 95)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); w = lambda d: d - round(d)
def panel(r, S):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (10, 10, 14)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.003
  for p in c: X, Y = f(p); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=RC[p[2]])
  U = r['units']
  for t in r['tipsOut']:
    h = (t['from'] * 0.618) % 1; col = tuple(int(255*v) for v in colorsys.hsv_to_rgb(h, 0.55, 1.0))
    pts = [f(p) for p in t['trail']]
    for a, b in zip(pts, pts[1:]):
      if abs(a[0]-b[0]) < S/3 and abs(a[1]-b[1]) < S/3: d.line([a, b], fill=col, width=2)
    if t['target'] >= 0: X, Y = pts[-1]; d.ellipse([X-4, Y-4, X+4, Y+4], fill=col)
  for k, uc in enumerate(r['unitCentres']): X, Y = f(uc); d.ellipse([X-6, Y-6, X+6, Y+6], outline=(255, 255, 255), width=2)
  return im
S = 720; im = Image.new('RGB', (2*S + 10, 2*(S + 30) + 40), (8, 8, 10)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C376 first wiring · 3 tips per unit climb the other units\' signal · white rings: units · a dot where a thread arrives', fill=(230, 230, 230), font=F)
for k, (s, L) in enumerate([(1, 3), (1, 8), (2, 3), (2, 8)]):
  r = json.load(open(f'out/s{s}-L{L}.json')); x0, y0 = (k % 2)*(S + 10), 40 + (k // 2)*(S + 30); im.paste(panel(r, S), (x0, y0 + 24))
  rh = r['rankHist']; n = sum(rh)
  d.text((x0, y0 + 2), f"tissue {s} · reach {L} sp · nearest-3 targets {round(100*(rh[0]+rh[1]+rh[2])/n)}% · crossings {r['crossings']}/{r['nearPairs']}", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')

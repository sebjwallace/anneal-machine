# C377 pictures: tissue dimmed; units as rings coloured by type (A orange, B cyan, C violet); each thread in its source unit's type colour;
# arrivals at the sought type marked with a filled dot, at a wrong type with a white cross. sheet-<scheme>.png: 2 tissues x 2 reaches.
import json, math
from PIL import Image, ImageDraw, ImageFont
RC = [(70, 35, 32), (70, 62, 30), (25, 40, 62)]; TC = [(255, 160, 40), (60, 220, 240), (190, 120, 255)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); w = lambda d: d - round(d)
def panel(r, S):
  c = r['cells']; T = 2*math.pi; K = 3 if r['scheme'] == 'cycle' else 2
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (10, 10, 14)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.003
  for p in c: X, Y = f(p); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=RC[p[2]])
  ty = r['type']
  for t in r['tipsOut']:
    col = TC[ty[t['from']]]; pts = [f(p) for p in t['trail']]
    for a, b in zip(pts, pts[1:]):
      if abs(a[0]-b[0]) < S/3 and abs(a[1]-b[1]) < S/3: d.line([a, b], fill=col, width=2)
    if t['target'] >= 0:
      X, Y = pts[-1]
      if ty[t['target']] == (ty[t['from']] + 1) % K: d.ellipse([X-4, Y-4, X+4, Y+4], fill=col)
      else: d.line([X-6, Y-6, X+6, Y+6], fill=(255, 255, 255), width=3); d.line([X-6, Y+6, X+6, Y-6], fill=(255, 255, 255), width=3)
  for k, uc in enumerate(r['unitCentres']): X, Y = f(uc); d.ellipse([X-8, Y-8, X+8, Y+8], outline=TC[ty[k]], width=4)
  return im
for scheme, title in [('pairs', 'pairs: orange seeks cyan, cyan seeks orange'), ('cycle', 'cycle: orange seeks cyan, cyan seeks violet, violet seeks orange')]:
  S = 720; im = Image.new('RGB', (2*S + 10, 2*(S + 30) + 40), (8, 8, 10)); d = ImageDraw.Draw(im)
  d.text((10, 10), f'C377 picking partners · {title} · dot: reached the sought type · white cross: reached a wrong type', fill=(230, 230, 230), font=F)
  for k, (s, L) in enumerate([(1, 4), (1, 8), (2, 4), (2, 8)]):
    r = json.load(open(f'out/s{s}-L{L}-{scheme}.json')); x0, y0 = (k % 2)*(S + 10), 40 + (k // 2)*(S + 30); im.paste(panel(r, S), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"tissue {s} · reach {L} sp · specificity {round(100*r['specificity'])}% (chance {round(100*r['chance'])}%) · top two units {round(100*r['top2'])}%", fill=(210, 210, 210), font=F)
  im.save(f'sheet-{scheme}.png'); print('ok', scheme)

# C373 pictures: cells by role (core red, middle yellow, rim blue); white rings mark centres at commit. sheet.png: all six runs.
import json, glob, math
from PIL import Image, ImageDraw, ImageFont
RC = [(235, 70, 60), (250, 200, 60), (60, 150, 240)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
w = lambda d: d - round(d)
def panel(r, S=560):
  c = r['cells']; T = 2 * math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c)) / T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c)) / T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02
  im = Image.new('RGB', (S, S), (14, 14, 18)); d = ImageDraw.Draw(im); f = lambda X, Y: ((w(X-cx)+ext)/(2*ext)*S, (w(Y-cy)+ext)/(2*ext)*S); pr = S/(2*ext)*0.0035
  for p in c: X, Y = f(p[0], p[1]); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=RC[p[2]])
  for q in r['centresAtCommit']: X, Y = f(q[0], q[1]); d.ellipse([X-pr*2.2, Y-pr*2.2, X+pr*2.2, Y+pr*2.2], outline=(240, 240, 240), width=2)
  return im
runs = {f"{r['arm']}-s{r['seed']}": r for r in (json.load(open(f)) for f in sorted(glob.glob('part3/out/*.json')))}
order = ['control-s1', 'w1-s1', 'w3-s1', 'control-s2', 'w1-s2', 'w3-s2']; S = 560
im = Image.new('RGB', (3*S + 20, 2*(S + 40) + 40), (10, 10, 12)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C373 repeated modules · core red, middle yellow, rim blue · white rings: centres picked by lateral inhibition', fill=(230, 230, 230), font=F)
for k, n in enumerate(order):
  r = runs[n]; x0, y0 = (k % 3) * (S + 10), 40 + (k // 3) * (S + 40); im.paste(panel(r), (x0, y0 + 26))
  d.text((x0, y0 + 4), f"{n} · centres {r['centres']} · modules {r['modules']} · sorting {r['sorting']}", fill=(210, 210, 210), font=F)
im.save('part3/sheet.png'); print('ok')

# C375 pictures: one panel per tissue size (seed 1 top row, seed 2 bottom), all drawn at the same scale so unit sizes compare directly. Core red, middle yellow, rim blue.
import json, glob, math
from PIL import Image, ImageDraw, ImageFont
RC = [(235, 70, 60), (250, 200, 60), (60, 150, 240)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); w = lambda d: d - round(d)
runs = {f"{r['cap']}-s{r['seed']}": r for r in (json.load(open(f)) for f in glob.glob('out/*.json'))}
EXT = max(max(max(abs(w(p[0]-c[0])), abs(w(p[1]-c[1]))) for p in r['cells']) for r in runs.values() for c in [(sum(p[0] for p in r['cells'])/len(r['cells']), sum(p[1] for p in r['cells'])/len(r['cells']))]) + 0.02
def panel(r, S):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  im = Image.new('RGB', (S, S), (14, 14, 18)); d = ImageDraw.Draw(im); pr = S/(2*EXT)*0.0035
  for p in c: X, Y = (w(p[0]-cx)+EXT)/(2*EXT)*S, (w(p[1]-cy)+EXT)/(2*EXT)*S; d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=RC[p[2]])
  return im
S = 620; im = Image.new('RGB', (3*S + 20, 2*(S + 34) + 40), (10, 10, 12)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C375 · 400, 800 and 1,600 cells at the same scale · w 1 · core red, middle yellow, rim blue', fill=(230, 230, 230), font=F)
for k, n in enumerate([400, 800, 1600]):
  for s in (1, 2):
    r = runs[f'{n}-s{s}']; x0, y0 = k*(S + 10), 40 + (s-1)*(S + 34); im.paste(panel(r, S), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"{n} cells s{s} · modules {r['modulesAtCommit']} → {r['modules']} · core/module {r['corePerModule']}", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok', round(EXT, 3))

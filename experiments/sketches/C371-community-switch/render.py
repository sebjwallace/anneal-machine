# C368 pictures. Per run: left, cells by region; right, cells by sub-kind (normal colours) for switched cells, region dimmed for unswitched. sheet.png: all six runs.
import json, glob, math
from PIL import Image, ImageDraw, ImageFont
RC = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]  # regions
SC = [(240, 240, 240), (235, 70, 60), (60, 150, 240), (250, 200, 60)]  # sub-kinds
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
TEX = ['filled-cells', 'spots', 'rings', 'polar-grains']
w = lambda d: d - round(d)
def panel(r, mode, S=460):
  c = r['cells']; T = 2 * math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c)) / T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c)) / T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02
  im = Image.new('RGB', (S, S), (14, 14, 18)); d = ImageDraw.Draw(im); pr = S / (2*ext) * 0.0045
  for p in c:
    X, Y = (w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S
    off = p[3] < 0 or (len(p) > 5 and not p[5]); col = RC[p[2]] if mode == 'region' or off else SC[p[3]]
    if mode == 'sub' and off: col = tuple(int(v*0.35+25) for v in col)
    d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=col)
  return im
runs = {f"{r['arm']}{'-swap' if r.get('swap') else ''}-s{r['seed']}": r for r in (json.load(open(f)) for f in sorted(glob.glob('out/*.json')))}
order = ['w3-s1', 'w3-s2', 'w3-swap-s1', 'w3-swap-s2']
S = 460; im = Image.new('RGB', (4*S + 30, 2*(S + 50) + 50), (10, 10, 12)); d = ImageDraw.Draw(im)
d.text((10, 12), 'C371 community switch (part 2, threshold 0.6) · each pair (unswitched cells dimmed on the right): by region | by texture sub-kind · red filled-cells, green polar-grains; plain: blue spots (core), yellow rings · swap: blue rings (core), yellow spots (cap)', fill=(230, 230, 230), font=F)
for k, name in enumerate(order):
  r = runs[name]; x0, y0 = (k % 2) * (2*S + 30), 50 + (k // 2) * (S + 50)
  im.paste(panel(r, 'region'), (x0, y0 + 28)); im.paste(panel(r, 'sub'), (x0 + S, y0 + 28))
  so = ' '.join(str(v) for v in r['sorting']) if r['sorting'] else '—'
  d.text((x0, y0 + 4), f"{name} · integrity {r['integrity']} · switched {r['switched']} (border {r['borderSwitched']}) · sorting {so}", fill=(210, 210, 210), font=F)
im.save('sheet.png')
for name in ['w3-swap-s1', 'w3-s1']:
  r = runs[name]; big = Image.new('RGB', (1800, 940), (10, 10, 12)); dd = ImageDraw.Draw(big)
  big.paste(panel(r, 'region', 900), (0, 40)); big.paste(panel(r, 'sub', 900), (900, 40)); dd.text((10, 10), f"C371 {name} · left by region, right by texture sub-kind", fill=(230, 230, 230), font=F); big.save(f'large-{name}.png')
print('ok')
